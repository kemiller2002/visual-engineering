import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  contrastRatio,
  coverage,
  decisionErrors,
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
    requiredCells({ ...surface, colorCarriesCategory: false }, ["light"]).some(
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
