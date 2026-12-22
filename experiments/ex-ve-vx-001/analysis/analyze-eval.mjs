// Analysis for the pre-registered blind evaluation (RR-VE-VX-2026-0F01).
// Pure core (`analyze`) plus a thin CLI edge.
//
// Inputs
//   key:      { "<anonId>": { "brief": "...", "variant": "..." } }
//   arm1:     [{ evaluator, ratings:[{id, dims:{...}}], pairs:[{brief,left,right,stronger,more_distinctive}] }]
//   arm2:     [{ evaluator, ratings:[{id, label:"award"|"none", impact, originality, art_direction, craftsmanship, overall}] }]
//   features: { "<brief>/<variant>": { featureName: number } }   (optional)
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { bootstrap, bradleyTerry, circularTriads, fleissKappa, krippendorffAlpha, mean, spearman } from "./stats.mjs";

const groupBy = (xs, keyOf) => xs.reduce((groups, x) => ({ ...groups, [keyOf(x)]: [...(groups[keyOf(x)] ?? []), x] }), {});
const round = (x, digits = 3) => (Number.isFinite(x) ? Number(x.toFixed(digits)) : null);
const numeric = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

const resolvePairs = (key, arm1, field) =>
  arm1.flatMap(({ evaluator, pairs }) =>
    pairs
      .filter((p) => p[field] === p.left || p[field] === p.right)
      .map((p) => {
        const winnerId = p[field];
        const loserId = winnerId === p.left ? p.right : p.left;
        return { evaluator, brief: key[winnerId].brief, winner: key[winnerId].variant, loser: key[loserId].variant, side: winnerId === p.left ? "left" : "right" };
      }),
  );

const winShare = (judgments, a, b) => {
  const relevant = judgments.filter((j) => (j.winner === a && j.loser === b) || (j.winner === b && j.loser === a));
  return { n: relevant.length, wins: relevant.filter((j) => j.winner === a).length, share: relevant.length ? relevant.filter((j) => j.winner === a).length / relevant.length : NaN };
};

const directional = (judgments, comparisons) => {
  const briefs = [...new Set(judgments.map((j) => j.brief))].sort();
  const perBrief = Object.fromEntries(
    briefs.map((brief) => {
      const inBrief = judgments.filter((j) => j.brief === brief);
      const tallies = comparisons.map(([a, b]) => winShare(inBrief, a, b));
      const n = tallies.reduce((t, x) => t + x.n, 0);
      const wins = tallies.reduce((t, x) => t + x.wins, 0);
      return [brief, { n, wins, share: round(n ? wins / n : NaN) }];
    }),
  );
  const n = Object.values(perBrief).reduce((t, x) => t + x.n, 0);
  const wins = Object.values(perBrief).reduce((t, x) => t + x.wins, 0);
  const pooled = n ? wins / n : NaN;
  const majorityEveryBrief = Object.values(perBrief).every((b) => b.n > 0 && b.share > 0.5);
  const verdict = !n ? "not-evaluated" : pooled >= 0.75 && majorityEveryBrief ? "supported" : pooled <= 0.5 ? "contradicted" : "mixed";
  return { pooled: { n, wins, share: round(pooled) }, perBrief, verdict };
};

const ratingRows = (key, arm1) =>
  arm1.flatMap(({ evaluator, ratings }) =>
    ratings.flatMap(({ id, dims }) => Object.entries(dims).map(([dimension, value]) => ({ evaluator, id, ...key[id], dimension, value: numeric(value) }))),
  );

const meanRating = (rows, brief, variant, dimensions) =>
  mean(rows.filter((r) => r.brief === brief && r.variant === variant && dimensions.includes(r.dimension) && r.value !== null).map((r) => r.value));

export const analyze = ({ key, arm1, arm2 = [], features = {}, ablations = {}, seed = 20261219 }) => {
  const stronger = resolvePairs(key, arm1, "stronger");
  const distinctive = resolvePairs(key, arm1, "more_distinctive");
  const rows = ratingRows(key, arm1);
  const briefs = [...new Set(Object.values(key).map((k) => k.brief))].sort();
  const evaluators = arm1.map((e) => e.evaluator);
  const signatureOf = (brief) => ablations[brief]?.signature ?? "v5-ablation-signature";
  const secondOf = (brief) => ablations[brief]?.second;

  const btPerBrief = Object.fromEntries(
    briefs.map((brief) => {
      const inBrief = stronger.filter((j) => j.brief === brief);
      const point = bradleyTerry(inBrief);
      const variants = Object.keys(point);
      const intervals = Object.fromEntries(
        variants.map((v) => {
          const b = bootstrap(inBrief, (sample) => bradleyTerry(sample)[v] ?? NaN, { iterations: 400, seed });
          return [v, { strength: round(point[v]), low: round(b.low), high: round(b.high) }];
        }),
      );
      return [brief, intervals];
    }),
  );

  const dimensions = [...new Set(rows.map((r) => r.dimension))].sort();
  const stimulusIds = Object.keys(key).sort();
  const alpha = Object.fromEntries(
    dimensions.map((dimension) => {
      const units = stimulusIds.map((id) => evaluators.map((e) => rows.find((r) => r.evaluator === e && r.id === id && r.dimension === dimension)?.value ?? null));
      return [dimension, round(krippendorffAlpha(units, "ordinal"))];
    }),
  );

  const pairKey = (j) => `${j.brief}|${[j.winner, j.loser].sort().join("|")}`;
  const byPair = groupBy(stronger, pairKey);
  const complete = Object.values(byPair).filter((js) => js.length === evaluators.length);
  const unanimous = complete.filter((js) => new Set(js.map((j) => j.winner)).size === 1).length;
  const kappaTable = complete.map((js) => {
    const first = [js[0].winner, js[0].loser].sort()[0];
    const votes = js.filter((j) => j.winner === first).length;
    return [votes, js.length - votes];
  });

  const triads = Object.fromEntries(
    arm1.map(({ evaluator }) => [
      evaluator,
      Object.fromEntries(
        briefs.map((brief) => {
          const mine = stronger.filter((j) => j.evaluator === evaluator && j.brief === brief);
          const variants = [...new Set(mine.flatMap((j) => [j.winner, j.loser]))];
          return [brief, circularTriads(variants, (a, b) => mine.some((j) => j.winner === a && j.loser === b))];
        }),
      ),
    ]),
  );

  const f004 = Object.fromEntries(
    briefs.map((brief) => {
      const drop = (dims) => meanRating(rows, brief, "v3-concept-a", dims) - meanRating(rows, brief, signatureOf(brief), dims);
      const expressive = drop(["impact", "distinctiveness"]);
      const craft = drop(["craftsmanship", "typography"]);
      return [brief, { dropImpactDistinctiveness: round(expressive), dropCraftTypography: round(craft), predicted: expressive > craft }];
    }),
  );

  const meanRatings = Object.fromEntries(
    briefs.map((brief) => [
      brief,
      Object.fromEntries(
        [...new Set(Object.values(key).filter((k) => k.brief === brief).map((k) => k.variant))].sort().map((variant) => [
          variant,
          Object.fromEntries(dimensions.map((d) => [d, round(meanRating(rows, brief, variant, [d]), 2)])),
        ]),
      ),
    ]),
  );

  const labelRows = arm2.flatMap(({ evaluator, ratings }) => ratings.map((r) => ({ evaluator, ...r })));
  const labelMeasures = ["impact", "originality", "art_direction", "craftsmanship", "overall"];
  const paired = (measure) =>
    stimulusIds
      .map((id) => {
        const of = (label) => labelRows.filter((r) => r.id === id && r.label === label).map((r) => numeric(r[measure])).filter((v) => v !== null);
        return of("award").length && of("none").length ? mean(of("award")) - mean(of("none")) : null;
      })
      .filter((d) => d !== null);
  const f007 = Object.fromEntries(
    labelMeasures.map((measure) => {
      const differences = paired(measure);
      const b = differences.length ? bootstrap(differences, mean, { iterations: 4000, seed }) : { estimate: NaN, low: NaN, high: NaN };
      return [measure, { stimuli: differences.length, meanDifference: round(b.estimate), low: round(b.low), high: round(b.high) }];
    }),
  );
  const overall = f007.overall;
  const f007Verdict = !overall.stimuli ? "not-evaluated" : overall.low > 0 ? "supported" : overall.high < 0 ? "contradicted" : "mixed";

  const featureNames = [...new Set(Object.values(features).flatMap((f) => Object.keys(f)))].sort();
  const f008 = Object.fromEntries(
    featureNames.map((name) => [
      name,
      Object.fromEntries(
        briefs.map((brief) => {
          const variants = Object.keys(btPerBrief[brief]).filter((v) => numeric(features[`${brief}/${v}`]?.[name]) !== null);
          return [brief, round(spearman(variants.map((v) => features[`${brief}/${v}`][name]), variants.map((v) => btPerBrief[brief][v].strength)))];
        }),
      ),
    ]),
  );
  const reproducing = featureNames.filter((name) => {
    const rhos = Object.values(f008[name]);
    return rhos.every((r) => r !== null && Math.abs(r) >= 0.8) && new Set(rhos.map(Math.sign)).size === 1;
  });

  const secondComparisons = briefs.filter((b) => secondOf(b)).map((b) => ({ brief: b, second: secondOf(b) }));
  const f005Judgments = stronger.map((j) => {
    const second = secondOf(j.brief);
    return { ...j, winner: j.winner === second ? "second-ablation" : j.winner, loser: j.loser === second ? "second-ablation" : j.loser };
  });
  const f003Judgments = stronger.map((j) => {
    const signature = signatureOf(j.brief);
    return { ...j, winner: j.winner === signature ? "signature-ablation" : j.winner, loser: j.loser === signature ? "signature-ablation" : j.loser };
  });

  return {
    evaluators: { arm1: evaluators, arm2: arm2.map((e) => e.evaluator) },
    counts: { stimuli: stimulusIds.length, strongerJudgments: stronger.length, distinctiveJudgments: distinctive.length, ratingCells: rows.filter((r) => r.value !== null).length, naCells: rows.filter((r) => r.value === null).length },
    hypotheses: {
      F001: directional(stronger, [["v2-refined", "v1-baseline"]]),
      F002: { ...directional(stronger, [["v3-concept-a", "v2-refined"], ["v4-concept-b", "v2-refined"]]), v3: directional(stronger, [["v3-concept-a", "v2-refined"]]), v4: directional(stronger, [["v4-concept-b", "v2-refined"]]) },
      F003: directional(f003Judgments, [["v3-concept-a", "signature-ablation"]]),
      F004: { perBrief: f004, verdict: Object.values(f004).every((b) => b.predicted) ? "supported" : Object.values(f004).some((b) => b.predicted) ? "mixed" : "contradicted" },
      F005: { ...directional(f005Judgments, [["v3-concept-a", "second-ablation"]]), secondAblations: secondComparisons },
      F007: { measures: f007, verdict: f007Verdict },
      F008: { spearmanByFeature: f008, featuresReproducingOrdering: reproducing, verdict: !featureNames.length ? "not-evaluated" : reproducing.length === 0 ? "supported" : "contradicted" },
    },
    exploratory: {
      conceptVsBaseline: directional(stronger, [["v3-concept-a", "v1-baseline"], ["v4-concept-b", "v1-baseline"]]),
      conceptAVsConceptB: directional(stronger, [["v3-concept-a", "v4-concept-b"]]),
      distinctivenessConceptVsRefined: directional(distinctive, [["v3-concept-a", "v2-refined"], ["v4-concept-b", "v2-refined"]]),
    },
    bradleyTerry: btPerBrief,
    meanRatings,
    agreement: {
      krippendorffAlphaOrdinal: alpha,
      pairs: { complete: complete.length, unanimous, unanimousShare: round(complete.length ? unanimous / complete.length : NaN), fleissKappa: round(kappaTable.length ? fleissKappa(kappaTable) : NaN) },
      leftChoiceShare: round(stronger.length ? stronger.filter((j) => j.side === "left").length / stronger.length : NaN),
      circularTriads: triads,
    },
  };
};

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const readDir = (dir) => readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => readJson(path.join(dir, f)));
const argument = (name, fallback) => {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 ? process.argv[index + 1] : fallback;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const result = analyze({
    key: readJson(argument("key")),
    arm1: readDir(argument("arm1")),
    arm2: argument("arm2") ? readDir(argument("arm2")) : [],
    features: argument("features") ? readJson(argument("features")) : {},
    ablations: argument("ablations") ? readJson(argument("ablations")) : {},
  });
  const output = JSON.stringify(result, null, 2);
  argument("out") ? writeFileSync(argument("out"), `${output}\n`) : process.stdout.write(`${output}\n`);
}
