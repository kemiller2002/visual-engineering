// Analysis for the follow-up (RR-VE-VX-2026-0F03). Pure functions; I/O only in main().
// Usage: node analyze-followup.mjs --key <key.json> --sets <dir> --evals <dir> --out <file>
//   evals/<evaluator>.json: { evaluator, ratings:[{id, dims:{..}} | {id, overall}], pairs:[{pair,left,right,choice:"left"|"right"}], notes }
//   Stimulus codes: v1, v2, v2d (duplicate of v2), C, Cd (duplicate of C), M.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { mean, quantile } from "../../analysis/stats.mjs";

const round = (x, d = 3) => (Number.isFinite(x) ? Math.round(x * 10 ** d) / 10 ** d : null);
const numeric = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const groupBy = (xs, f) => xs.reduce((acc, x) => ({ ...acc, [f(x)]: [...(acc[f(x)] ?? []), x] }), {});
export const base = (code) => code.replace(/d$/, "");
export const armOf = (evaluator) => evaluator[0];
const share = (wins, n) => ({ n, wins, share: n === 0 ? null : round(wins / n) });

// One row per pair judgment, with codes resolved through that evaluator's own key.
export const resolveJudgments = (key, orders, evaluations) =>
  evaluations.flatMap((e) => {
    const k = key[e.evaluator];
    const position = Object.fromEntries(orders[e.evaluator].rating_order.map((r, i) => [r.id, i]));
    return e.pairs
      .filter((p) => p.choice === "left" || p.choice === "right")
      .map((p) => {
        const left = k[p.left];
        const right = k[p.right];
        const chosenId = p.choice === "left" ? p.left : p.right;
        const firstRated = position[p.left] < position[p.right] ? p.left : p.right;
        return { evaluator: e.evaluator, arm: armOf(e.evaluator), brief: left.brief, left: left.code, right: right.code, chosen: k[chosenId].code, choseLeft: p.choice === "left", choseFirstRated: chosenId === firstRated, identical: base(left.code) === base(right.code) };
      });
  });

// Share of judgments choosing base code x over base code y, pooled and per brief.
export const contrast = (judgments, arm, x, y) => {
  const relevant = judgments.filter((j) => j.arm === arm && !j.identical && [base(j.left), base(j.right)].sort().join() === [x, y].sort().join());
  const wins = (js) => js.filter((j) => base(j.chosen) === x).length;
  const perBrief = Object.fromEntries(Object.entries(groupBy(relevant, (j) => j.brief)).map(([b, js]) => [b, share(wins(js), js.length)]));
  const pooled = share(wins(relevant), relevant.length);
  const majorityEverywhere = Object.values(perBrief).length > 0 && Object.values(perBrief).every((s) => s.share > 0.5);
  const verdict = pooled.share === null ? "not-evaluated" : pooled.share >= 0.75 && majorityEverywhere ? "supported" : pooled.share <= 0.5 ? "contradicted" : "mixed";
  return { pooled, perBrief, verdict };
};

export const identicalPairs = (judgments, arm) => {
  const js = judgments.filter((j) => j.arm === arm && j.identical);
  return { n: js.length, leftShare: round(mean(js.map((j) => (j.choseLeft ? 1 : 0)))), firstRatedShare: round(mean(js.map((j) => (j.choseFirstRated ? 1 : 0)))) };
};

// Same physical comparison shown under different ids: does one evaluator answer consistently?
export const consistency = (judgments, arm) => {
  const groups = Object.values(groupBy(judgments.filter((j) => j.arm === arm && !j.identical), (j) => [j.evaluator, j.brief, ...[base(j.left), base(j.right)].sort()].join("|"))).filter((g) => g.length > 1);
  const consistent = groups.filter((g) => new Set(g.map((j) => base(j.chosen))).size === 1).length;
  return { ...share(consistent, groups.length), judgmentsPerGroup: round(mean(groups.map((g) => g.length)), 2) };
};

const ratingRows = (key, evaluations) =>
  evaluations.flatMap((e) =>
    e.ratings.flatMap((r) => {
      const meta = key[e.evaluator][r.id];
      const dims = r.dims ?? { overall: r.overall };
      return Object.entries(dims).map(([dimension, value]) => ({ evaluator: e.evaluator, arm: armOf(e.evaluator), ...meta, dimension, value: numeric(value) }));
    }),
  );

// Absolute rating difference between a stimulus and its byte-identical duplicate.
export const duplicateNoise = (rows, arm) => {
  const mine = rows.filter((r) => r.arm === arm && r.value !== null);
  const diffs = mine
    .filter((r) => r.code.endsWith("d"))
    .flatMap((dup) => {
      const original = mine.find((r) => r.evaluator === dup.evaluator && r.brief === dup.brief && r.code === base(dup.code) && r.dimension === dup.dimension);
      return original ? [{ dimension: dup.dimension, diff: Math.abs(dup.value - original.value) }] : [];
    });
  const summarise = (ds) => ({ n: ds.length, meanAbs: round(mean(ds), 2), p90: round(quantile(ds, 0.9), 2), max: ds.length ? Math.max(...ds) : null, shareZero: round(mean(ds.map((d) => (d === 0 ? 1 : 0)))) });
  return { all: summarise(diffs.map((d) => d.diff)), byDimension: Object.fromEntries(Object.entries(groupBy(diffs, (d) => d.dimension)).map(([dim, ds]) => [dim, summarise(ds.map((d) => d.diff))])) };
};

export const meanRatings = (rows, arm) => {
  const mine = rows.filter((r) => r.arm === arm && r.value !== null);
  return Object.fromEntries(
    Object.entries(groupBy(mine, (r) => `${r.brief}/${base(r.code)}`)).map(([k, rs]) => [k, Object.fromEntries(Object.entries(groupBy(rs, (r) => r.dimension)).map(([d, xs]) => [d, round(mean(xs.map((x) => x.value)), 2)]))]),
  );
};

export const analyze = ({ key, orders, evaluations }) => {
  const judgments = resolveJudgments(key, orders, evaluations);
  const rows = ratingRows(key, evaluations);
  const arms = [...new Set(evaluations.map((e) => armOf(e.evaluator)))].sort();
  const contrasts = [["C", "M"], ["M", "v2"], ["C", "v2"], ["M", "v1"], ["v2", "v1"], ["C", "v1"]];
  return {
    evaluators: evaluations.map((e) => e.evaluator),
    judgments: judgments.length,
    byArm: Object.fromEntries(
      arms.map((arm) => [
        arm,
        {
          contrasts: Object.fromEntries(contrasts.map(([x, y]) => [`${x}_over_${y}`, contrast(judgments, arm, x, y)])),
          identicalPairs: identicalPairs(judgments, arm),
          consistency: consistency(judgments, arm),
          duplicateNoise: duplicateNoise(rows, arm),
          meanRatings: meanRatings(rows, arm),
        },
      ]),
    ),
    hypotheses: {
      F009: contrast(judgments, "R", "C", "M"),
      F010: contrast(judgments, "R", "M", "v2"),
      F011: contrast(judgments, "N", "C", "v2"),
      F012: contrast(judgments, "N", "C", "M"),
    },
  };
};

const arg = (argv, name) => argv[argv.indexOf(`--${name}`) + 1];

const main = async (argv) => {
  const { key } = JSON.parse(await readFile(arg(argv, "key"), "utf8"));
  const dir = arg(argv, "evals");
  const files = (await readdir(dir)).filter((f) => /^[RN]\d\.json$/.test(f)).sort();
  const evaluations = await Promise.all(files.map(async (f) => JSON.parse(await readFile(join(dir, f), "utf8"))));
  const orders = Object.fromEntries(await Promise.all(evaluations.map(async (e) => [e.evaluator, JSON.parse(await readFile(join(arg(argv, "sets"), e.evaluator, "order.json"), "utf8"))])));
  const result = analyze({ key, orders, evaluations });
  await writeFile(arg(argv, "out"), `${JSON.stringify(result, null, 1)}\n`);
  process.stdout.write(`${JSON.stringify({ evaluators: result.evaluators, judgments: result.judgments })}\n`);
};

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv.slice(2));
