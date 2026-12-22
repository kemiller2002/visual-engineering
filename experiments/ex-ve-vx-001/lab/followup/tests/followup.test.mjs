import { test } from "node:test";
import assert from "node:assert/strict";
import { planAll } from "../build-eval-sets.mjs";
import { analyze, base } from "../analyze-followup.mjs";

const briefs = { a: { v1: "x", v2: "x", v2d: "x", C: "x", Cd: "x", M: "x" }, b: { v1: "x", v2: "x", v2d: "x", C: "x", Cd: "x", M: "x" } };

test("plans are deterministic, differ per evaluator, and cover all within-brief pairs", () => {
  const p1 = planAll(["R1", "R2"], briefs, 7);
  const p2 = planAll(["R1", "R2"], briefs, 7);
  assert.deepEqual(p1, p2);
  assert.equal(p1.R1.pairs.length, 30);
  assert.equal(new Set(p1.R1.assignments.map((s) => s.id)).size, 12);
  assert.notDeepEqual(p1.R1.assignments.map((s) => s.id), p1.R2.assignments.map((s) => s.id));
  assert.notDeepEqual(p1.R1.pairs.map((p) => p.pair + p.left), p1.R2.pairs.map((p) => p.pair + p.left));
});

test("base strips the duplicate marker only", () => {
  assert.deepEqual(["v2d", "Cd", "C", "M", "v1"].map(base), ["v2", "C", "C", "M", "v1"]);
});

// A synthetic evaluator that always prefers by a fixed order and breaks identical ties to the left.
const rank = { C: 3, M: 2, v2: 1, v1: 0 };
const synthetic = (evaluator, plan, rate) => {
  const code = Object.fromEntries(plan.assignments.map((s) => [s.id, s.code]));
  return {
    evaluator,
    ratings: plan.assignments.map((s) => rate(s)),
    pairs: plan.pairs.map((p) => {
      const l = rank[base(code[p.left])];
      const r = rank[base(code[p.right])];
      return { pair: p.pair, left: p.left, right: p.right, choice: l >= r ? "left" : "right" };
    }),
  };
};

test("analysis recovers a known ordering, the tie-break bias and zero duplicate noise", () => {
  const plans = planAll(["R1", "N1"], briefs, 11);
  const key = Object.fromEntries(Object.entries(plans).map(([e, p]) => [e, Object.fromEntries(p.assignments.map((s) => [s.id, { brief: s.brief, code: s.code }]))]));
  const orders = Object.fromEntries(Object.entries(plans).map(([e, p]) => [e, { rating_order: p.ratingOrder.map((id) => ({ id })), pairs: p.pairs }]));
  const evaluations = [
    synthetic("R1", plans.R1, (s) => ({ id: s.id, dims: { impact: rank[base(s.code)] } })),
    synthetic("N1", plans.N1, (s) => ({ id: s.id, overall: rank[base(s.code)] * 2 })),
  ];
  const result = analyze({ key, orders, evaluations });
  assert.equal(result.hypotheses.F009.pooled.share, 1);
  assert.equal(result.hypotheses.F009.verdict, "supported");
  assert.equal(result.hypotheses.F010.verdict, "supported");
  assert.equal(result.hypotheses.F011.pooled.share, 1);
  assert.equal(result.byArm.R.contrasts.v2_over_v1.pooled.n, 4); // v2 and v2d against v1, two briefs
  assert.equal(result.byArm.R.identicalPairs.n, 4);
  assert.equal(result.byArm.R.identicalPairs.leftShare, 1);
  assert.equal(result.byArm.R.consistency.share, 1);
  assert.equal(result.byArm.R.duplicateNoise.all.meanAbs, 0);
  assert.equal(result.byArm.N.duplicateNoise.all.shareZero, 1);
  assert.equal(result.byArm.R.meanRatings["a/C"].impact, 3);
});
