// Validator for the Product Visual Decision and Rendered Acceptance standard
// (framework/standards/PRODUCT-VISUAL-DECISION.md). Every check is a pure
// function from records to a list of findings; nothing here renders a page or
// judges a design. Rule IDs (PVD-*) are defined by the standard.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { validateSchema } from "./layout-catalog.mjs";

export const STANDARD_VERSION = "0.1.0";

const finding = (rule, message) => ({ rule, message });

// --- WCAG 2.x contrast (deterministic; sRGB hex in, ratio out) -------------

const HEX = /^#[0-9a-fA-F]{6}$/;

const channels = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);

const linear = (value) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

export const relativeLuminance = (hex) =>
  channels(hex)
    .map(linear)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);

export const contrastRatio = (foreground, background) => {
  const [lighter, darker] = [foreground, background]
    .map(relativeLuminance)
    .sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

export const CONTRAST_THRESHOLDS = { text: 4.5, "large-text": 3, "non-text": 3 };

const RATIO_TOLERANCE = 0.05;

// --- Decision record (PVD-D*) ----------------------------------------------

const isBlank = (value) => typeof value !== "string" || value.trim() === "";

export const decisionErrors = (decision) => {
  const approval = decision.approval;
  const states = decision.semanticStates ?? [];
  const ranks = (decision.taskHierarchy ?? []).map((entry) => entry.rank);
  const needsContent = decision.status === "approved" || decision.status === "provisional";
  return [
    ...(decision.status === "approved" && !approval
      ? [finding("PVD-D02", "an approved decision must record its approval")]
      : []),
    ...(decision.status !== "approved" && approval
      ? [finding("PVD-D02", `a ${decision.status} decision must not carry an approval`)]
      : []),
    ...(approval && approval.kind === "policy" && isBlank(approval.policy)
      ? [finding("PVD-D03", "a policy approval must cite the owner-approved policy decision")]
      : []),
    ...(approval && approval.by?.kind === "agent" && approval.kind !== "policy"
      ? [finding("PVD-D03", "an agent cannot approve a visual decision; record it as provisional")]
      : []),
    ...(needsContent && (decision.taskHierarchy ?? []).length === 0
      ? [finding("PVD-D05", "the task hierarchy must rank at least one element")]
      : []),
    ...ranks
      .filter((rank, index) => ranks.indexOf(rank) !== index)
      .map((rank) => finding("PVD-D05", `task hierarchy rank ${rank} is assigned more than once`)),
    ...states
      .filter((state) => state.criticality !== "supporting")
      .filter((state) => (state.nonColorCues ?? []).length === 0)
      .map((state) =>
        finding("PVD-D06", `semantic state ${state.id} carries meaning by color alone`)
      ),
    ...(decision.exceptions ?? [])
      .filter((exception) => isBlank(exception.owner) || isBlank(exception.reviewTrigger))
      .map((exception) =>
        finding("PVD-D08", `exception ${exception.id} needs an owner and a review trigger`)
      ),
    ...(decision.status === "unknown" && (decision.unknowns ?? []).length === 0
      ? [finding("PVD-D09", "an unknown decision must state what is unknown")]
      : [])
  ];
};

// --- Evidence matrix (PVD-E*) ----------------------------------------------

export const REQUIRED_VIEWPORTS = [320, 390, 768, 1280];
export const SCREENING_CONDITIONS = ["grayscale", "protan", "deutan", "tritan"];

const cell = (surface, overrides) => ({
  surface: surface.id,
  state: "default",
  mode: null,
  viewport: null,
  zoom: 100,
  condition: "none",
  focus: false,
  ...overrides
});

// The minimum covering set for one critical surface. It is deliberately not
// the full cross product: each axis is exercised at least once per surface,
// and the axes that interact with color (mode, state, screening) are crossed.
export const requiredCells = (surface, modes) => {
  const [firstMode] = modes;
  return [
    ...modes.flatMap((mode) =>
      [390, 1280].map((viewport) => cell(surface, { mode, viewport, rule: "PVD-E02" }))
    ),
    ...[320, 768].map((viewport) => cell(surface, { mode: firstMode, viewport, rule: "PVD-E02" })),
    ...modes.flatMap((mode) =>
      (surface.states ?? [])
        .filter((state) => state !== "default")
        .map((state) => cell(surface, { mode, state, rule: "PVD-E03" }))
    ),
    ...modes.map((mode) => cell(surface, { mode, focus: true, rule: "PVD-E04" })),
    cell(surface, { mode: firstMode, viewport: 1280, zoom: 200, rule: "PVD-E05" }),
    cell(surface, { condition: "forced-colors", rule: "PVD-E06" }),
    ...(surface.colorCarriesCategory
      ? SCREENING_CONDITIONS.map((condition) => cell(surface, { condition, rule: "PVD-E07" }))
      : [])
  ];
};

const matchesCell = (required) => (capture) =>
  capture.surface === required.surface &&
  capture.state === required.state &&
  capture.condition === required.condition &&
  Boolean(capture.focus) === required.focus &&
  (capture.zoom ?? 100) === required.zoom &&
  (required.mode === null || capture.mode === required.mode) &&
  (required.viewport === null || capture.viewport === required.viewport);

const describeCell = (required) =>
  [
    required.surface,
    required.state,
    required.mode ?? "any mode",
    required.viewport === null ? "any viewport" : `${required.viewport}px`,
    required.zoom === 100 ? null : `${required.zoom}% zoom`,
    required.focus ? "focus" : null,
    required.condition === "none" ? null : required.condition
  ]
    .filter(Boolean)
    .join(" / ");

export const coverage = (review) => {
  const captures = review.captures ?? [];
  const required = (review.surfaces ?? [])
    .filter((surface) => surface.critical)
    .flatMap((surface) => requiredCells(surface, review.designSystem?.modes ?? []));
  const missing = required.filter((item) => !captures.some(matchesCell(item)));
  return {
    required: required.length,
    covered: required.length - missing.length,
    missing: missing.map((item) => ({ rule: item.rule, cell: describeCell(item) }))
  };
};

// --- Review record (PVD-R*, PVD-V*) ----------------------------------------

const contrastFindings = (review) =>
  (review.contrast ?? []).flatMap((pair) => {
    const validHex = HEX.test(pair.foreground) && HEX.test(pair.background);
    const computed = validHex ? contrastRatio(pair.foreground, pair.background) : null;
    const threshold = CONTRAST_THRESHOLDS[pair.kind];
    return [
      ...(validHex
        ? []
        : [finding("PVD-R04", `${pair.element}: computed colors must be opaque six-digit hex`)]),
      ...(computed !== null && Math.abs(computed - pair.ratio) > RATIO_TOLERANCE
        ? [
            finding(
              "PVD-R04",
              `${pair.element}: recorded ratio ${pair.ratio} does not match ${computed.toFixed(2)} computed from the recorded colors`
            )
          ]
        : []),
      ...(computed !== null && pair.result === "PASS" && computed < threshold
        ? [
            finding(
              "PVD-R05",
              `${pair.element}: ${computed.toFixed(2)}:1 is below the ${threshold}:1 ${pair.kind} threshold but is recorded as PASS`
            )
          ]
        : [])
    ];
  });

const captureFindings = (review) => {
  const ids = (review.captures ?? []).map((capture) => capture.id);
  const surfaceIds = (review.surfaces ?? []).map((surface) => surface.id);
  return [
    ...ids
      .filter((id, index) => ids.indexOf(id) !== index)
      .map((id) => finding("PVD-R03", `capture id ${id} is used more than once`)),
    ...(review.captures ?? [])
      .filter((capture) => !surfaceIds.includes(capture.surface))
      .map((capture) =>
        finding("PVD-R03", `capture ${capture.id} names undeclared surface ${capture.surface}`)
      ),
    ...[
      ...(review.contrast ?? []).map((pair) => [pair.capture, `contrast pair ${pair.element}`]),
      ...(review.observations ?? []).flatMap((observation, index) =>
        (observation.captures ?? []).map((id) => [id, `observation ${index + 1}`])
      )
    ]
      .filter(([id]) => !ids.includes(id))
      .map(([id, owner]) => finding("PVD-R03", `${owner} cites unknown capture ${id}`))
  ];
};

const verdictOf = (review, dimension) => review.verdicts?.[dimension]?.result;

const hierarchyObservations = (review) =>
  (review.observations ?? []).filter((observation) => observation.dimension === "hierarchy");

const verdictFindings = (review, matrix) => {
  const contrast = review.contrast ?? [];
  const failedContrast = contrast.filter(
    (pair) =>
      HEX.test(pair.foreground) &&
      HEX.test(pair.background) &&
      contrastRatio(pair.foreground, pair.background) < CONTRAST_THRESHOLDS[pair.kind]
  );
  const independentPasses = hierarchyObservations(review).filter(
    (observation) => observation.result === "PASS" && observation.reviewer?.independent === true
  );
  const token = review.tokenUsage ?? {};
  return [
    ...(verdictOf(review, "tokenValidity") === "PASS" &&
    (token.result !== "PASS" || token.unsupportedReferences > 0 || token.unapprovedLiterals > 0)
      ? [finding("PVD-V02", "token validity is PASS but the token check did not pass cleanly")]
      : []),
    ...(verdictOf(review, "accessibilitySemantics") === "PASS" && failedContrast.length > 0
      ? [
          finding(
            "PVD-V03",
            `accessibility is PASS with ${failedContrast.length} contrast pair(s) below threshold`
          )
        ]
      : []),
    ...(verdictOf(review, "accessibilitySemantics") === "PASS" && contrast.length === 0
      ? [finding("PVD-V03", "accessibility is PASS with no measured contrast pair")]
      : []),
    ...(verdictOf(review, "accessibilitySemantics") === "PASS" && matrix.missing.length > 0
      ? [
          finding(
            "PVD-V04",
            `accessibility is PASS with ${matrix.missing.length} required capture(s) missing; missing evidence is UNKNOWN`
          )
        ]
      : []),
    ...(verdictOf(review, "hierarchyCoherence") === "PASS" && independentPasses.length === 0
      ? [
          finding(
            "PVD-V05",
            "hierarchy is PASS without a passing observation from an independent reviewer"
          )
        ]
      : []),
    ...(verdictOf(review, "hierarchyCoherence") === "PASS" &&
    hierarchyObservations(review).some((observation) => observation.result === "FAIL")
      ? [finding("PVD-V05", "hierarchy is PASS while a hierarchy observation records FAIL")]
      : []),
    ...(verdictOf(review, "hierarchyCoherence") === "PASS" && matrix.missing.length > 0
      ? [
          finding(
            "PVD-V04",
            `hierarchy is PASS with ${matrix.missing.length} required capture(s) missing; missing evidence is UNKNOWN`
          )
        ]
      : [])
  ];
};

export const DIMENSIONS = ["tokenValidity", "accessibilitySemantics", "hierarchyCoherence"];

const dispositionFindings = (review) => {
  const accepted = review.disposition?.result === "accepted";
  const open = DIMENSIONS.filter(
    (dimension) => !["PASS", "EXCEPTION", "NOT_APPLICABLE"].includes(verdictOf(review, dimension))
  );
  const humanReviewed = hierarchyObservations(review).some(
    (observation) =>
      observation.result === "PASS" &&
      observation.reviewer?.kind === "human" &&
      observation.reviewer?.independent === true
  );
  const exceptionIds = (review.exceptions ?? []).map((exception) => exception.id);
  return !accepted
    ? []
    : [
        ...open.map((dimension) =>
          finding(
            "PVD-V06",
            `disposition is accepted while ${dimension} is ${verdictOf(review, dimension) ?? "absent"}`
          )
        ),
        ...(review.decision?.status !== "approved"
          ? [
              finding(
                "PVD-V07",
                `disposition is accepted against a ${review.decision?.status ?? "missing"} decision`
              )
            ]
          : []),
        ...(review.reviewKind !== "unchanged-decision" && !humanReviewed
          ? [
              finding(
                "PVD-V08",
                `a ${review.reviewKind} review needs a passing hierarchy observation from an independent human reviewer`
              )
            ]
          : []),
        ...(review.disposition?.by?.kind === "agent" && review.reviewKind !== "unchanged-decision"
          ? [finding("PVD-V08", "an agent cannot record acceptance of a new or changed decision")]
          : []),
        ...DIMENSIONS.filter((dimension) => verdictOf(review, dimension) === "EXCEPTION")
          .filter((dimension) => !exceptionIds.includes(review.verdicts[dimension].exception))
          .map((dimension) =>
            finding("PVD-V09", `${dimension} is EXCEPTION without a recorded exception`)
          )
      ];
};

export const reviewErrors = (review, decision, decisionSha256 = null) => {
  const matrix = coverage(review);
  return [
    ...(decisionSha256 && review.decision?.sha256 !== decisionSha256
      ? [finding("PVD-R02", "review cites a different decision file digest than the decision supplied")]
      : []),
    ...(decision && review.decision?.id !== decision.decisionId
      ? [finding("PVD-R02", `review cites ${review.decision?.id}, not ${decision.decisionId}`)]
      : []),
    ...(decision && review.decision?.status !== decision.status
      ? [finding("PVD-R02", "review records a different decision status than the decision")]
      : []),
    ...captureFindings(review),
    ...contrastFindings(review),
    ...verdictFindings(review, matrix),
    ...dispositionFindings(review)
  ];
};

// --- Whole-record validation ------------------------------------------------

const schemaFindings = (schema, record) =>
  validateSchema(schema, record).map((message) => finding("PVD-SCHEMA", message));

export const validateDecision = ({ schema, decision }) => {
  const structural = schemaFindings(schema, decision);
  const errors = structural.length > 0 ? structural : decisionErrors(decision);
  return { valid: errors.length === 0, errors };
};

export const validateReview = ({ schema, review, decision, decisionSha256 }) => {
  const structural = schemaFindings(schema, review);
  const errors =
    structural.length > 0 ? structural : reviewErrors(review, decision, decisionSha256);
  return {
    valid: errors.length === 0,
    errors,
    coverage: structural.length > 0 ? null : coverage(review)
  };
};

// --- Command line -----------------------------------------------------------

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));

export const sha256OfFile = async (file) =>
  createHash("sha256").update(await readFile(file)).digest("hex");

const contractPath = (root, name) => path.join(root, "framework", "contracts", name);

export const loadSchemas = async (root) => ({
  decision: await readJson(contractPath(root, "visual-decision.schema.json")),
  review: await readJson(contractPath(root, "visual-review.schema.json"))
});

const option = (args, name) => {
  const index = args.indexOf(name);
  return index === -1 ? null : args[index + 1];
};

const report = (label, result) =>
  [
    `${label}: ${result.valid ? "valid" : "invalid"}`,
    ...result.errors.map((error) => `  ${error.rule} ${error.message}`),
    ...(result.coverage
      ? [
          `  evidence matrix: ${result.coverage.covered}/${result.coverage.required} required captures`,
          ...result.coverage.missing.map((item) => `    missing ${item.rule} ${item.cell}`)
        ]
      : [])
  ].join("\n");

const main = async (args) => {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
  const decisionFile = option(args, "--decision");
  const reviewFile = option(args, "--review");
  if (!decisionFile && !reviewFile) {
    console.error("usage: visual-review.mjs [--decision FILE] [--review FILE] [--json]");
    return 2;
  }
  const schemas = await loadSchemas(root);
  const decision = decisionFile ? await readJson(decisionFile) : null;
  const results = {
    ...(decision ? { decision: validateDecision({ schema: schemas.decision, decision }) } : {}),
    ...(reviewFile
      ? {
          review: validateReview({
            schema: schemas.review,
            review: await readJson(reviewFile),
            decision,
            decisionSha256: decisionFile ? await sha256OfFile(decisionFile) : null
          })
        }
      : {})
  };
  console.log(
    args.includes("--json")
      ? JSON.stringify(results, null, 2)
      : Object.entries(results)
          .map(([label, result]) => report(label, result))
          .join("\n")
  );
  return Object.values(results).every((result) => result.valid) ? 0 : 3;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
