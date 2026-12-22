import assert from "node:assert/strict";
import { test } from "node:test";
import { analyze } from "../analyze-eval.mjs";

const variants = ["v1-baseline", "v2-refined", "v3-concept-a", "v4-concept-b", "v5-ablation-signature", "v5-ablation-typography"];
const briefs = ["a", "b", "c"];
const key = Object.fromEntries(briefs.flatMap((brief) => variants.map((variant, i) => [`${brief}${i}`, { brief, variant }])));
const idOf = (brief, variant) => `${brief}${variants.indexOf(variant)}`;
const order = (variant) => ({ "v1-baseline": 0, "v2-refined": 1, "v5-ablation-typography": 2, "v5-ablation-signature": 3, "v4-concept-b": 4, "v3-concept-a": 5 })[variant];

// A perfectly consistent synthetic evaluator following `order`.
const evaluator = (name, flip) => ({
  evaluator: name,
  ratings: Object.entries(key).map(([id, { variant }]) => ({
    id,
    dims: { impact: order(variant) === 3 ? 2 : Math.min(5, order(variant)), distinctiveness: order(variant) === 3 ? 2 : Math.min(5, order(variant)), craftsmanship: 3, typography: 3, interaction: "NA" },
  })),
  pairs: briefs.flatMap((brief) =>
    variants.flatMap((x, i) =>
      variants.slice(i + 1).map((y) => {
        const [left, right] = flip ? [idOf(brief, y), idOf(brief, x)] : [idOf(brief, x), idOf(brief, y)];
        const stronger = order(x) > order(y) ? idOf(brief, x) : idOf(brief, y);
        return { brief, left, right, stronger, more_distinctive: stronger };
      }),
    ),
  ),
});

const arm2 = [
  { evaluator: "l1", ratings: Object.keys(key).map((id, i) => ({ id, label: i % 2 ? "award" : "none", impact: 3, originality: 3, art_direction: 3, craftsmanship: 3, overall: i % 2 ? 4 : 3 })) },
  { evaluator: "l2", ratings: Object.keys(key).map((id, i) => ({ id, label: i % 2 ? "none" : "award", impact: 3, originality: 3, art_direction: 3, craftsmanship: 3, overall: i % 2 ? 3 : 4 })) },
];

const result = analyze({
  key,
  arm1: [evaluator("e1", false), evaluator("e2", true)],
  arm2,
  features: Object.fromEntries(briefs.flatMap((brief) => variants.map((variant) => [`${brief}/${variant}`, { aligned: order(variant), noise: (order(variant) * 7) % 5 }]))),
  ablations: Object.fromEntries(briefs.map((b) => [b, { signature: "v5-ablation-signature", second: "v5-ablation-typography" }])),
});

test("consistent evaluators support the directional hypotheses", () => {
  assert.equal(result.hypotheses.F001.verdict, "supported");
  assert.equal(result.hypotheses.F002.verdict, "supported");
  assert.equal(result.hypotheses.F003.verdict, "supported");
  assert.equal(result.hypotheses.F005.verdict, "supported");
  assert.equal(result.hypotheses.F001.pooled.n, 6);
});

test("F004 detects a larger expressive drop than craft drop", () => {
  assert.equal(result.hypotheses.F004.verdict, "supported");
});

test("label effect of +1 overall is recovered", () => {
  assert.equal(result.hypotheses.F007.measures.overall.meanDifference, 1);
  assert.equal(result.hypotheses.F007.verdict, "supported");
  assert.equal(result.hypotheses.F007.measures.impact.meanDifference, 0);
});

test("a feature aligned with the ordering contradicts F008; agreement is perfect; no position bias", () => {
  assert.deepEqual(result.hypotheses.F008.featuresReproducingOrdering, ["aligned"]);
  assert.equal(result.hypotheses.F008.verdict, "contradicted");
  assert.equal(result.agreement.pairs.unanimousShare, 1);
  assert.equal(result.agreement.leftChoiceShare, 0.5);
  assert.ok(Object.values(result.agreement.circularTriads.e1).every((n) => n === 0));
  const bt = result.bradleyTerry.a;
  assert.ok(bt["v3-concept-a"].strength > bt["v2-refined"].strength && bt["v2-refined"].strength > bt["v1-baseline"].strength);
});
