// Pure statistical helpers for EX-VE-VX-001. No dependencies, no mutation.

export const sum = (xs) => xs.reduce((a, b) => a + b, 0);
export const mean = (xs) => (xs.length === 0 ? NaN : sum(xs) / xs.length);
export const range = (n) => Array.from({ length: n }, (_, i) => i);

// Deterministic PRNG (mulberry32) returned as a pure state transition.
export const nextRandom = (state) => {
  const s = (state + 0x6d2b79f5) | 0;
  const a = Math.imul(s ^ (s >>> 15), 1 | s);
  const b = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a;
  return [((b ^ (b >>> 14)) >>> 0) / 4294967296, s];
};

export const randoms = (seed, n) =>
  range(n).reduce(
    ({ state, values }) => {
      const [value, next] = nextRandom(state);
      return { state: next, values: [...values, value] };
    },
    { state: seed | 0, values: [] },
  ).values;

export const quantile = (xs, q) => {
  const sorted = [...xs].sort((a, b) => a - b);
  const position = (sorted.length - 1) * q;
  const low = Math.floor(position);
  const high = Math.ceil(position);
  return sorted[low] + (sorted[high] - sorted[low]) * (position - low);
};

export const resample = (xs, seed) => randoms(seed, xs.length).map((r) => xs[Math.floor(r * xs.length)]);

// Percentile bootstrap of a statistic over a list of units.
export const bootstrap = (units, statistic, { iterations = 2000, seed = 1 } = {}) => {
  const estimates = range(iterations)
    .map((i) => statistic(resample(units, seed + i * 7919)))
    .filter((v) => Number.isFinite(v));
  return { estimate: statistic(units), low: quantile(estimates, 0.025), high: quantile(estimates, 0.975), iterations: estimates.length };
};

// Bradley-Terry strengths by the MM algorithm (Hunter 2004).
// comparisons: [{ winner, loser }]. A small symmetric prior (one half win
// each way against a virtual opponent) keeps strengths finite when an item
// wins or loses every comparison; the prior is reported by the caller.
export const bradleyTerry = (comparisons, { iterations = 500, prior = 0.5 } = {}) => {
  const items = [...new Set(comparisons.flatMap(({ winner, loser }) => [winner, loser]))].sort();
  const wins = Object.fromEntries(items.map((i) => [i, prior + comparisons.filter((c) => c.winner === i).length]));
  const met = (a, b) => comparisons.filter((c) => (c.winner === a && c.loser === b) || (c.winner === b && c.loser === a)).length;
  const pairCounts = Object.fromEntries(items.map((a) => [a, Object.fromEntries(items.map((b) => [b, a === b ? 0 : met(a, b)]))]));
  const step = (p) => {
    const raw = Object.fromEntries(
      items.map((i) => {
        const denominator = sum(items.filter((j) => j !== i).map((j) => pairCounts[i][j] / (p[i] + p[j]))) + (2 * prior) / (p[i] + 1);
        return [i, wins[i] / denominator];
      }),
    );
    const geometricMean = Math.exp(mean(items.map((i) => Math.log(raw[i]))));
    return Object.fromEntries(items.map((i) => [i, raw[i] / geometricMean]));
  };
  const strengths = range(iterations).reduce(step, Object.fromEntries(items.map((i) => [i, 1])));
  return Object.fromEntries(items.map((i) => [i, Math.log(strengths[i])]));
};

// Krippendorff's alpha. data: array of units, each an array of ratings
// (null/undefined/"NA" = missing). metric: "ordinal" | "nominal" | "interval".
export const krippendorffAlpha = (data, metric = "ordinal") => {
  const units = data.map((u) => u.filter((v) => typeof v === "number" && Number.isFinite(v))).filter((u) => u.length >= 2);
  const values = [...new Set(units.flat())].sort((a, b) => a - b);
  if (values.length < 2) return NaN;
  const index = Object.fromEntries(values.map((v, i) => [v, i]));
  const k = values.length;
  const coincidence = units.reduce(
    (matrix, unit) =>
      matrix.map((row, c) =>
        row.map((cell, d) => {
          const nc = unit.filter((v) => index[v] === c).length;
          const nd = unit.filter((v) => index[v] === d).length;
          const pairs = c === d ? nc * (nc - 1) : nc * nd;
          return cell + pairs / (unit.length - 1);
        }),
      ),
    range(k).map(() => range(k).map(() => 0)),
  );
  const totals = coincidence.map((row) => sum(row));
  const n = sum(totals);
  const delta = (c, d) => {
    if (c === d) return 0;
    if (metric === "nominal") return 1;
    if (metric === "interval") return (values[c] - values[d]) ** 2;
    const [lo, hi] = c < d ? [c, d] : [d, c];
    const between = sum(range(hi - lo + 1).map((i) => totals[lo + i])) - (totals[lo] + totals[hi]) / 2;
    return between ** 2;
  };
  const observed = sum(range(k).flatMap((c) => range(k).map((d) => coincidence[c][d] * delta(c, d))));
  const expected = sum(range(k).flatMap((c) => range(k).map((d) => totals[c] * totals[d] * delta(c, d)))) / (n - 1);
  return expected === 0 ? NaN : 1 - observed / expected;
};

// Fleiss' kappa. table: per subject, counts per category (equal raters).
export const fleissKappa = (table) => {
  const raters = sum(table[0]);
  const subjects = table.length;
  const categoryShare = range(table[0].length).map((j) => sum(table.map((row) => row[j])) / (subjects * raters));
  const perSubject = table.map((row) => (sum(row.map((c) => c * c)) - raters) / (raters * (raters - 1)));
  const observed = mean(perSubject);
  const expected = sum(categoryShare.map((p) => p * p));
  return expected === 1 ? NaN : (observed - expected) / (1 - expected);
};

const rank = (xs) => {
  const order = xs.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  return order.reduce((ranks, [value], position) => {
    const tied = order.map(([v], p) => [v, p]).filter(([v]) => v === value).map(([, p]) => p + 1);
    return ranks.map((r, i) => (i === order[position][1] ? mean(tied) : r));
  }, xs.map(() => 0));
};

export const pearson = (xs, ys) => {
  const mx = mean(xs);
  const my = mean(ys);
  const cov = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const sx = Math.sqrt(sum(xs.map((x) => (x - mx) ** 2)));
  const sy = Math.sqrt(sum(ys.map((y) => (y - my) ** 2)));
  return sx === 0 || sy === 0 ? NaN : cov / (sx * sy);
};

export const spearman = (xs, ys) => pearson(rank(xs), rank(ys));

// Cliff's delta: P(x > y) - P(x < y).
export const cliffsDelta = (xs, ys) =>
  xs.length === 0 || ys.length === 0 ? NaN : sum(xs.flatMap((x) => ys.map((y) => Math.sign(x - y)))) / (xs.length * ys.length);

// Circular triads among a single judge's complete pairwise choices.
export const circularTriads = (items, beats) =>
  items.flatMap((a, i) => items.slice(i + 1).flatMap((b, j) => items.slice(i + j + 2).map((c) => [a, b, c])))
    .filter(([a, b, c]) => (beats(a, b) && beats(b, c) && beats(c, a)) || (beats(b, a) && beats(c, b) && beats(a, c))).length;
