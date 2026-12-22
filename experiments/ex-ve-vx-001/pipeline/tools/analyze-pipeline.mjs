// Pipeline outcome analysis (RR-VE-VX-2026-0504). Pure functions; I/O only in main().
// Usage: node analyze-pipeline.mjs --key <key.json> --evals <dir> --out <file>
//   key:   { key: [{ id, variant }] }  variant like "B-r1-final" | "C-r2-round0"
//   evals: evaluation-*.json as written by prompts/blind-evaluator.md
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { mean, krippendorffAlpha } from "../../analysis/stats.mjs";

const round = (x, d = 3) => (Number.isFinite(x) ? Math.round(x * 10 ** d) / 10 ** d : null);
const numeric = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const groupBy = (xs, f) => xs.reduce((acc, x) => ({ ...acc, [f(x)]: [...(acc[f(x)] ?? []), x] }), {});

export const parseVariant = (variant) => {
  const [, condition, replicate, stage] = /^([ABC])-(r\d+)-(final|round0)$/.exec(variant) ?? [];
  return { condition, replicate, stage, lineage: `${condition}-${replicate}` };
};

export const resolveJudgments = (keyById, evaluations) =>
  evaluations.flatMap((e) =>
    e.pairs.map((p) => {
      const left = keyById[p.left];
      const right = keyById[p.right];
      const pick = (side) => (side === "left" ? left : side === "right" ? right : null);
      return { evaluator: e.evaluator_id, left, right, stronger: pick(p.stronger), distinctive: pick(p.more_distinctive), similarity: numeric(p.similarity) };
    }),
  );

const share = (wins, n) => ({ n, wins, share: n === 0 ? null : round(wins / n) });

// Contrast between two conditions among final stimuli: share of judgments choosing `x`.
export const contrast = (judgments, x, y, field = "stronger") => {
  const relevant = judgments.filter(
    (j) => j.left.stage === "final" && j.right.stage === "final" && [j.left.condition, j.right.condition].sort().join() === [x, y].sort().join() && x !== y,
  );
  const wins = relevant.filter((j) => j[field]?.condition === x).length;
  const perEvaluator = Object.fromEntries(
    Object.entries(groupBy(relevant, (j) => j.evaluator)).map(([ev, js]) => [ev, share(js.filter((j) => j[field]?.condition === x).length, js.length)]),
  );
  return { ...share(wins, relevant.length), perEvaluator };
};

// Lineage pairs: final vs round-0 of the same replicate. Share choosing the final.
export const refinementEffect = (judgments, condition, field = "stronger") => {
  const relevant = judgments.filter((j) => j.left.lineage === j.right.lineage && j.left.stage !== j.right.stage && j.left.condition === condition);
  return share(relevant.filter((j) => j[field]?.stage === "final").length, relevant.length);
};

// Mean similarity (0-4) between the two replicates of a condition (finals only) and across conditions.
export const similarityTable = (judgments) => {
  const finals = judgments.filter((j) => j.left.stage === "final" && j.right.stage === "final" && j.similarity !== null);
  const label = (j) => [j.left.condition, j.right.condition].sort().join("-");
  return Object.fromEntries(Object.entries(groupBy(finals, label)).map(([k, js]) => [k, { n: js.length, mean: round(mean(js.map((j) => j.similarity)), 2) }]));
};

export const meanRatings = (keyById, evaluations) => {
  const rows = evaluations.flatMap((e) =>
    e.stimuli.flatMap((s) => Object.entries(s.ratings).map(([dimension, value]) => ({ evaluator: e.evaluator_id, variant: keyById[s.id].variant, dimension, value: numeric(value) }))),
  );
  const byVariant = groupBy(rows.filter((r) => r.value !== null), (r) => r.variant);
  const table = Object.fromEntries(
    Object.entries(byVariant).map(([variant, rs]) => [variant, Object.fromEntries(Object.entries(groupBy(rs, (r) => r.dimension)).map(([d, xs]) => [d, round(mean(xs.map((x) => x.value)), 2)]))]),
  );
  const dimensions = [...new Set(rows.map((r) => r.dimension))];
  const variants = [...new Set(rows.map((r) => r.variant))];
  const evaluators = [...new Set(rows.map((r) => r.evaluator))];
  const alpha = Object.fromEntries(
    dimensions.map((d) => {
      const data = evaluators.map((ev) => variants.map((v) => rows.find((r) => r.evaluator === ev && r.variant === v && r.dimension === d)?.value ?? null));
      return [d, data.flat().some((v) => v !== null) ? round(krippendorffAlpha(data, "ordinal")) : null];
    }),
  );
  return { table, alpha };
};

export const defaultsAndDefects = (keyById, evaluations) =>
  Object.fromEntries(
    Object.entries(groupBy(evaluations.flatMap((e) => e.stimuli.map((s) => ({ variant: keyById[s.id].variant, defaults: (s.defaults_tripped ?? []).length, defects: (s.visible_defects ?? []).length }))), (r) => r.variant)).map(
      ([variant, rs]) => [variant, { meanDefaultsTripped: round(mean(rs.map((r) => r.defaults)), 2), meanVisibleDefects: round(mean(rs.map((r) => r.defects)), 2) }],
    ),
  );

export const analyze = ({ key, evaluations }) => {
  const keyById = Object.fromEntries(key.key.map((k) => [k.id, { variant: k.variant, ...parseVariant(k.variant) }]));
  const judgments = resolveJudgments(keyById, evaluations);
  const pairsOf = [["B", "A"], ["C", "A"], ["B", "C"]];
  return {
    evaluators: evaluations.map((e) => ({ id: e.evaluator_id, model: e.model ?? "unknown", unblinding: e.unblinding ?? [] })),
    judgments: judgments.length,
    stronger: Object.fromEntries(pairsOf.map(([x, y]) => [`${x}_over_${y}`, contrast(judgments, x, y, "stronger")])),
    moreDistinctive: Object.fromEntries(pairsOf.map(([x, y]) => [`${x}_over_${y}`, contrast(judgments, x, y, "distinctive")])),
    refinement: { B: refinementEffect(judgments, "B"), C: refinementEffect(judgments, "C") },
    similarity: similarityTable(judgments),
    ratings: meanRatings(keyById, evaluations),
    defaultsAndDefects: defaultsAndDefects(keyById, evaluations),
  };
};

const arg = (argv, name) => argv[argv.indexOf(`--${name}`) + 1];

const main = async (argv) => {
  const key = JSON.parse(await readFile(arg(argv, "key"), "utf8"));
  const dir = arg(argv, "evals");
  const files = (await readdir(dir)).filter((f) => /^evaluation-.*\.json$/.test(f)).sort();
  const evaluations = await Promise.all(files.map(async (f) => JSON.parse(await readFile(join(dir, f), "utf8"))));
  const result = analyze({ key, evaluations });
  await writeFile(arg(argv, "out"), `${JSON.stringify(result, null, 1)}\n`);
  process.stdout.write(`${JSON.stringify({ evaluators: result.evaluators.length, judgments: result.judgments })}\n`);
};

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv.slice(2));
