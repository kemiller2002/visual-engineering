import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { migrate, needsMigration } from "./visual-review-migrate.mjs";
import {
  contrastRatio,
  coverage,
  decisionErrors,
  digestsOf,
  evidenceErrors,
  loadSchemas,
  requiredCells,
  reviewErrors,
  sha256OfFile,
  validateDecision,
  validateReview
} from "./visual-review.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const example = (name) => path.join(root, "examples", "visual-review", name);
const read = async (name) => JSON.parse(await readFile(example(name), "utf8"));
const rules = (errors) => errors.map((error) => error.rule);

const decision = await read("decision.approved.json");
const accepted = await read("review.accepted.json");
const wrongHierarchy = await read("review.wrong-hierarchy-high-contrast.json");
const lowContrastDark = await read("review.low-contrast-dark.json");
const schemas = await loadSchemas(root);
const validateSchema = (review) => validateReview({ schema: schemas.review, review, decision }).errors.filter((error) => error.rule === "PVD-SCHEMA");

const withVerdict = (review, dimension, result) => ({
  ...review,
  verdicts: { ...review.verdicts, [dimension]: { ...review.verdicts[dimension], result } }
});
const acceptedBy = (review) => ({
  ...review,
  disposition: { ...review.disposition, result: "accepted" }
});

test("contrast ratio matches the WCAG definition at its bounds and on known pairs", () => {
  assert.equal(contrastRatio("#000000", "#ffffff"), 21);
  assert.equal(contrastRatio("#777777", "#777777"), 1);
  assert.equal(contrastRatio("#0b5cad", "#171a18").toFixed(2), "2.63");
  assert.equal(contrastRatio("#b42318", "#171a18").toFixed(2), "2.67");
  assert.equal(
    contrastRatio("#161616", "#fafafa"),
    contrastRatio("#fafafa", "#161616"),
    "order of arguments does not matter"
  );
});

test("the committed examples are valid records", async () => {
  const decisionSha256 = await sha256OfFile(example("decision.approved.json"));
  assert.deepEqual(validateDecision({ schema: schemas.decision, decision }).errors, []);
  [accepted, wrongHierarchy, lowContrastDark].forEach((review) =>
    assert.deepEqual(
      validateReview({ schema: schemas.review, review, decision, decisionSha256 }).errors,
      []
    )
  );
});

test("the evidence matrix covers every axis for a critical surface", () => {
  const [surface] = accepted.surfaces;
  const cells = requiredCells(surface, ["light", "dark"]);
  [320, 390, 768, 1280].forEach((viewport) =>
    assert.ok(cells.some((cell) => cell.viewport === viewport), `${viewport}px`)
  );
  ["light", "dark"].forEach((mode) => {
    assert.ok(cells.some((cell) => cell.mode === mode && cell.focus), `${mode} focus`);
    ["empty", "error", "unknown", "success"].forEach((state) =>
      assert.ok(cells.some((cell) => cell.mode === mode && cell.state === state), `${mode} ${state}`)
    );
  });
  assert.ok(cells.some((cell) => cell.zoom === 200));
  ["forced-colors", "grayscale", "protan", "deutan", "tritan"].forEach((condition) =>
    assert.ok(cells.some((cell) => cell.condition === condition), condition)
  );
  assert.equal(
    requiredCells({ ...surface, colorCategoryStates: [] }, ["light"]).some(
      (cell) => cell.condition === "protan"
    ),
    false,
    "CVD screening is required only where color carries categorization"
  );
});

test("wrong but high contrast: every contrast pair passes and the record still cannot be accepted", () => {
  assert.ok(wrongHierarchy.contrast.every((pair) => pair.result === "PASS"));
  assert.equal(wrongHierarchy.verdicts.accessibilitySemantics.result, "PASS");
  assert.deepEqual(rules(reviewErrors(acceptedBy(wrongHierarchy), decision)), [
    "PVD-V06",
    "PVD-V08"
  ]);
  const claimed = acceptedBy(withVerdict(wrongHierarchy, "hierarchyCoherence", "PASS"));
  assert.ok(
    rules(reviewErrors(claimed, decision)).includes("PVD-V05"),
    "a hierarchy PASS contradicting the independent observation is refused"
  );
});

test("low contrast dark theme: a claimed accessibility PASS is refused", () => {
  const claimed = withVerdict(lowContrastDark, "accessibilitySemantics", "PASS");
  assert.ok(rules(reviewErrors(claimed, decision)).includes("PVD-V03"));
  const relabelled = {
    ...lowContrastDark,
    contrast: lowContrastDark.contrast.map((pair) => ({ ...pair, result: "PASS" }))
  };
  assert.ok(
    rules(reviewErrors(relabelled, decision)).includes("PVD-R05"),
    "relabelling a failing pair as PASS is refused"
  );
  const tokenClaim = withVerdict(lowContrastDark, "tokenValidity", "PASS");
  assert.ok(rules(reviewErrors(tokenClaim, decision)).includes("PVD-V02"));
});

test("missing evidence is UNKNOWN, never PASS", () => {
  const partial = { ...accepted, captures: accepted.captures.filter((c) => c.mode !== "dark") };
  const matrix = coverage(partial);
  assert.ok(matrix.missing.length > 0);
  const found = rules(reviewErrors(partial, decision));
  assert.ok(found.includes("PVD-V04"));
  const honest = {
    ...withVerdict(
      withVerdict(partial, "accessibilitySemantics", "UNKNOWN"),
      "hierarchyCoherence",
      "UNKNOWN"
    ),
    contrast: partial.contrast.filter((pair) =>
      partial.captures.some((capture) => capture.id === pair.capture)
    ),
    observations: [],
    disposition: { ...partial.disposition, result: "unknown" }
  };
  assert.deepEqual(reviewErrors(honest, decision), []);
});

test("a recorded ratio must equal the ratio of the recorded colors", () => {
  const forged = {
    ...accepted,
    contrast: accepted.contrast.map((pair, index) => (index === 0 ? { ...pair, ratio: 4.6 } : pair))
  };
  assert.ok(rules(reviewErrors(forged, decision)).includes("PVD-R04"));
});

test("acceptance needs an approved decision and an independent human reviewer", () => {
  const provisional = { ...accepted, decision: { ...accepted.decision, status: "provisional" } };
  assert.ok(rules(reviewErrors(provisional)).includes("PVD-V07"));

  const selfReviewed = {
    ...accepted,
    observations: accepted.observations.map((observation) => ({
      ...observation,
      reviewer: { kind: "agent", id: "implementing-agent", independent: false }
    }))
  };
  const selfRules = rules(reviewErrors(selfReviewed, decision));
  assert.ok(selfRules.includes("PVD-V05"));
  assert.ok(selfRules.includes("PVD-V08"));

  const agentAccepts = {
    ...accepted,
    disposition: { ...accepted.disposition, by: { kind: "agent", id: "implementing-agent" } }
  };
  assert.ok(rules(reviewErrors(agentAccepts, decision)).includes("PVD-V08"));

  const regression = {
    ...accepted,
    reviewKind: "unchanged-decision",
    observations: accepted.observations.map((observation) => ({
      ...observation,
      reviewer: { kind: "agent", id: "independent-evaluator", independent: true }
    })),
    disposition: { ...accepted.disposition, by: { kind: "agent", id: "independent-evaluator" } }
  };
  assert.deepEqual(
    reviewErrors(regression, decision),
    [],
    "an unchanged approved decision may be re-accepted by an independent evaluator"
  );
});

test("a review must cite the decision it was judged against", async () => {
  const other = { ...decision, decisionId: "DF-EXAMPLE-2026-0002" };
  assert.ok(rules(reviewErrors(accepted, other)).includes("PVD-R02"));
  assert.ok(rules(reviewErrors(accepted, decision, "0".repeat(64))).includes("PVD-R02"));
});

test("captures, contrast pairs, and observations must resolve", () => {
  const dangling = {
    ...accepted,
    contrast: accepted.contrast.map((pair, index) =>
      index === 0 ? { ...pair, capture: "c99" } : pair
    )
  };
  assert.ok(rules(reviewErrors(dangling, decision)).includes("PVD-R03"));
});

test("decisions: no agent approval, no color-only critical state, owned exceptions", () => {
  const agentApproved = {
    ...decision,
    approval: { ...decision.approval, by: { kind: "agent", id: "implementing-agent" } }
  };
  assert.deepEqual(rules(decisionErrors(agentApproved)), ["PVD-D03"]);

  const { approval, ...unapproved } = decision;
  assert.deepEqual(rules(decisionErrors(unapproved)), ["PVD-D02"]);
  assert.deepEqual(decisionErrors({ ...unapproved, status: "provisional" }), []);
  assert.deepEqual(rules(decisionErrors({ ...decision, status: "provisional" })), ["PVD-D02"]);

  const policy = { ...decision, approval: { ...decision.approval, kind: "policy" } };
  assert.deepEqual(rules(decisionErrors(policy)), ["PVD-D03"]);
  assert.deepEqual(
    decisionErrors({
      ...decision,
      approval: {
        ...decision.approval,
        kind: "policy",
        by: { kind: "automation", id: "construction-planner" },
        policy: "DF-EXAMPLE-2026-0000"
      }
    }),
    []
  );

  const colorOnly = {
    ...decision,
    semanticStates: decision.semanticStates.map((state) =>
      state.id === "overdue" ? { ...state, nonColorCues: [] } : state
    )
  };
  assert.deepEqual(rules(decisionErrors(colorOnly)), ["PVD-D06"]);

  const unowned = {
    ...decision,
    exceptions: [
      { id: "X1", rule: "PVD-D07", scope: "chart", reason: "legacy", owner: "", reviewTrigger: "" }
    ]
  };
  assert.deepEqual(rules(decisionErrors(unowned)), ["PVD-D08"]);

  const unknown = { ...unapproved, status: "unknown", taskHierarchy: [], unknowns: [] };
  assert.deepEqual(rules(decisionErrors(unknown)), ["PVD-D09"]);
});

test("structurally invalid records fail on schema before semantic rules", () => {
  const { revision, ...withoutRevision } = accepted;
  const result = validateReview({ schema: schemas.review, review: withoutRevision, decision });
  assert.equal(result.valid, false);
  assert.deepEqual([...new Set(rules(result.errors))], ["PVD-SCHEMA"]);
  assert.equal(result.coverage, null);
});

// --- 0.2.0: rules added after the Signal pilot (JR-VE-2026-8379) ------------

const withToken = (review, tokenUsage) => ({ ...review, tokenUsage: { ...review.tokenUsage, ...tokenUsage } });
const sourced = (colorSources) => ({ ...decision, designSystem: { ...decision.designSystem, colorSources } });
const themed = sourced([
  ...decision.designSystem.colorSources,
  { id: "brand-theme", kind: "theme-package", package: "@example/theme", version: "1.1.0", variablePrefix: "--brand-" }
]);

test("F1: every declared color source must be checked before token validity can pass", () => {
  assert.ok(
    rules(reviewErrors(accepted, themed)).includes("PVD-V02"),
    "a theme package the token check never looked at blocks PASS"
  );
  const checked = withToken(accepted, {
    sources: [...accepted.tokenUsage.sources, { source: "brand-theme", tool: "theme audit", references: 46, unresolved: 0 }]
  });
  assert.deepEqual(reviewErrors(checked, themed), []);
  const unresolved = withToken(checked, {
    sources: checked.tokenUsage.sources.map((entry) => ({ ...entry, unresolved: entry.source === "brand-theme" ? 2 : 0 }))
  });
  assert.ok(rules(reviewErrors(unresolved, themed)).includes("PVD-V02"));
  assert.ok(rules(reviewErrors(withToken(accepted, { unclassifiedReferences: 3 }), decision)).includes("PVD-V02"));
  assert.ok(rules(reviewErrors(checked, decision)).includes("PVD-V02"), "an undeclared source is not evidence");
  assert.deepEqual(
    reviewErrors(withVerdict({ ...accepted, disposition: { ...accepted.disposition, result: "provisional" } }, "tokenValidity", "UNKNOWN"), themed),
    [],
    "UNKNOWN is always an honest answer"
  );
});

test("F1: a decision declares its color sources, and packages are pinned", () => {
  assert.ok(rules(decisionErrors(sourced([]))).includes("PVD-D07"));
  assert.ok(
    rules(decisionErrors(sourced([{ id: "theme", kind: "theme-package", variablePrefix: "--brand-" }]))).includes("PVD-D07")
  );
  assert.deepEqual(decisionErrors(sourced([{ id: "app", kind: "application", variablePrefix: "--ledger-" }])), []);
  const twice = sourced([...decision.designSystem.colorSources, ...decision.designSystem.colorSources]);
  assert.ok(rules(decisionErrors(twice)).includes("PVD-D07"));
});

test("F2: screening is required on each state where color carries a category", () => {
  const [surface] = accepted.surfaces;
  const cells = requiredCells({ ...surface, colorCategoryStates: ["error"] }, ["light"]);
  const screened = cells.filter((cell) => cell.rule === "PVD-E07");
  assert.equal(screened.length, 4);
  assert.ok(screened.every((cell) => cell.state === "error"));
  const moved = { ...accepted, surfaces: [{ ...surface, colorCategoryStates: ["error"] }] };
  assert.equal(coverage(moved).missing.length, 4, "screening the default state does not cover the error state");
  assert.ok(rules(reviewErrors(moved, decision)).includes("PVD-V04"));
  const undeclared = { ...accepted, surfaces: [{ ...surface, colorCategoryStates: ["archived"] }] };
  assert.ok(rules(reviewErrors(undeclared, decision)).includes("PVD-E01"));
  const noDefault = { ...accepted, surfaces: [{ ...surface, states: surface.states.filter((state) => state !== "default") }] };
  assert.ok(rules(reviewErrors(noDefault, decision)).includes("PVD-E01"));
});

test("F3: screenshot digests are checked against the files", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "pvd-evidence-"));
  const [first, second, ...rest] = accepted.captures;
  await mkdir(path.dirname(path.join(root, first.screenshot.path)), { recursive: true });
  await writeFile(path.join(root, first.screenshot.path), "one");
  await writeFile(path.join(root, second.screenshot.path), "two");
  const digest = async (capture) => sha256OfFile(path.join(root, capture.screenshot.path));
  const honest = {
    ...accepted,
    captures: [
      { ...first, screenshot: { ...first.screenshot, sha256: await digest(first) } },
      { ...second, screenshot: { ...second.screenshot, sha256: "0".repeat(64) } },
      ...rest.slice(0, 1)
    ]
  };
  const digests = await digestsOf(root, honest);
  const errors = evidenceErrors(honest, digests);
  assert.deepEqual(rules(errors), ["PVD-E08", "PVD-E08"]);
  assert.match(errors[0].message, /does not match/);
  assert.match(errors[1].message, /was not found/);
  const outside = { captures: [{ id: "x", screenshot: { path: "../../etc/hostname", sha256: "0".repeat(64) } }] };
  assert.equal((await digestsOf(root, outside))["../../etc/hostname"], null, "paths outside the root are never read");
  const unverified = validateReview({ schema: schemas.review, review: accepted, decision });
  assert.equal(unverified.evidence, "not-verified");
  const verified = validateReview({ schema: schemas.review, review: accepted, decision, digests: {} });
  assert.equal(verified.valid, false, "the synthetic examples cite screenshots that do not exist");
});

test("F3: the command line verifies evidence unless told not to", async () => {
  const run = (...args) =>
    promisify(execFile)("node", [path.join(root, "scripts/visual-review.mjs"), "--decision", example("decision.approved.json"), "--review", example("review.accepted.json"), ...args])
      .then(() => 0, (error) => error.code);
  assert.equal(await run(), 3);
  assert.equal(await run("--skip-evidence"), 0);
});

test("F4, F7, F8: accessibility passes only for a stated, measured scope", () => {
  const noRing = { ...accepted, contrast: accepted.contrast.filter((pair) => pair.capture !== "c16") };
  assert.ok(rules(reviewErrors(noRing, decision)).includes("PVD-V03"), "a focus capture needs a measured indicator");
  const unsourced = { ...accepted, contrast: accepted.contrast.map(({ source, ...pair }) => pair) };
  assert.ok(rules(reviewErrors(unsourced, decision)).includes("PVD-R04"));
  const mislabelled = { ...accepted, contrast: accepted.contrast.map((pair) => (pair.part === "focus-indicator" ? { ...pair, kind: "text" } : pair)) };
  assert.ok(rules(reviewErrors(mislabelled, decision)).includes("PVD-R04"));
  const overclaimed = { ...accepted, contrastScope: { ...accepted.contrastScope, measured: [...accepted.contrastScope.measured, "icon"], notMeasured: [] } };
  assert.ok(rules(reviewErrors(overclaimed, decision)).includes("PVD-R09"));
  const underclaimed = { ...accepted, contrastScope: { measured: ["text"], notMeasured: [] } };
  const underRules = rules(reviewErrors(underclaimed, decision));
  assert.ok(underRules.includes("PVD-R09") && underRules.includes("PVD-V03"));
  const skipped = { ...accepted, unmeasuredElements: [{ capture: "c02", element: "h1", part: "text", reason: "under an opacity that could not be composed" }] };
  assert.ok(rules(reviewErrors(skipped, decision)).includes("PVD-V03"));
});

test("F5: zoom names its method, and device-pixel-ratio zoom must be exact", () => {
  const zoomed = (fields) => ({
    ...accepted,
    captures: accepted.captures.map(({ zoomMethod, ...capture }) => (capture.zoom === 200 ? { ...capture, ...fields } : { ...capture, ...(zoomMethod ? { zoomMethod } : {}) }))
  });
  assert.ok(rules(reviewErrors(zoomed({}), decision)).includes("PVD-E05"));
  assert.deepEqual(reviewErrors(zoomed({ zoomMethod: "device-pixel-ratio", layoutViewport: 640, devicePixelRatio: 2 }), decision), []);
  assert.ok(
    rules(reviewErrors(zoomed({ zoomMethod: "device-pixel-ratio", layoutViewport: 640, devicePixelRatio: 1 }), decision)).includes("PVD-E05"),
    "a narrower viewport at ratio 1 is reflow, not zoom"
  );
  assert.ok(rules(reviewErrors(zoomed({ zoomMethod: "device-pixel-ratio" }), decision)).includes("PVD-E05"));
});

test("F6: ranks are unique within a surface, not across the decision", () => {
  const [first] = decision.taskHierarchy;
  const elsewhere = { ...decision, taskHierarchy: [...decision.taskHierarchy, { ...first, surface: "invoice-detail" }] };
  assert.deepEqual(decisionErrors(elsewhere), []);
  const clash = { ...decision, taskHierarchy: [...decision.taskHierarchy, { ...first }] };
  assert.ok(rules(decisionErrors(clash)).includes("PVD-D05"));
});

test("F10: a surface may name its own states", () => {
  const [surface] = accepted.surfaces;
  const named = { ...accepted, surfaces: [{ ...surface, states: [...surface.states, "read-only"] }] };
  assert.deepEqual(validateSchema(named), []);
  assert.ok(coverage(named).missing.some((item) => item.cell.includes("read-only")));
  const shouted = { ...accepted, surfaces: [{ ...surface, states: ["default", "Read Only"] }] };
  assert.notDeepEqual(validateSchema(shouted), []);
});

test("0.1 records are named as such and migrate without invented evidence", () => {
  const old = { ...accepted, format: "ve.visual-review/0.1", standardVersion: "0.1.0" };
  assert.deepEqual(rules(validateReview({ schema: schemas.review, review: old, decision }).errors), ["PVD-VERSION"]);
  const { colorCategoryStates, ...oldSurface } = accepted.surfaces[0];
  const legacy = {
    ...old,
    surfaces: [{ ...oldSurface, colorCarriesCategory: true }],
    contrast: accepted.contrast.map(({ part, source, ...pair }) => pair),
    captures: accepted.captures.map(({ zoomMethod, ...capture }) => capture)
  };
  ["contrastScope", "unmeasuredElements"].forEach((key) => delete legacy[key]);
  assert.ok(needsMigration(legacy));
  const { record, remaining } = migrate(legacy);
  assert.equal(record.format, "ve.visual-review/0.2");
  assert.deepEqual(record.surfaces[0].colorCategoryStates, ["default"]);
  assert.equal("colorCarriesCategory" in record.surfaces[0], false);
  assert.ok(record.contrast.every((pair) => pair.part));
  assert.equal("contrastScope" in record, false, "the migration does not claim a scope nobody stated");
  assert.ok(remaining.some((item) => item.includes("zoomMethod")));
  assert.ok(remaining.some((item) => item.includes("contrastScope")));
  assert.equal(validateReview({ schema: schemas.review, review: record, decision }).valid, false);
  const migratedDecision = migrate({ ...decision, format: "ve.visual-decision/0.1", standardVersion: "0.1.0", designSystem: (({ colorSources, ...rest }) => rest)(decision.designSystem) });
  assert.equal(migratedDecision.record.format, "ve.visual-decision/0.2");
  assert.equal(validateDecision({ schema: schemas.decision, decision: migratedDecision.record }).valid, false);
  assert.deepEqual(migrate(accepted), { record: accepted, remaining: [] });
});
