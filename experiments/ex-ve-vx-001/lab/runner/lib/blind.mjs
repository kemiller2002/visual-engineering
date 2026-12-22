// Pure planning for blind evaluation sets: anonymous IDs and randomised within-brief pairs.
import { hashSeed, nextRandom, shuffle } from './util.mjs';

const hex4 = (value) => Math.floor(value * 0x10000).toString(16).toUpperCase().padStart(4, '0');

/** Draws ids until one is unused; returns [id, nextState]. Deterministic for a given state. */
const freshId = (taken, state, prefix) => {
  const [value, next] = nextRandom(state);
  const id = `${prefix}-${hex4(value)}`;
  return taken.has(id) ? freshId(taken, next, prefix) : [id, next];
};

const byName = (a, b) => `${a.brief}/${a.variant}`.localeCompare(`${b.brief}/${b.variant}`);

const unorderedPairs = (items) => items.flatMap((a, i) => items.slice(i + 1).map((b) => [a, b]));

/**
 * plan = { seed, assignments: [{ brief, variant, id }], pairs: [{ pair, brief, left, right }] }
 * `assignments` is the secret key; `pairs` only ever contains anonymous ids.
 */
export const planBlindSet = ({ seed, variants, prefix = 'S' }) => {
  const sorted = [...variants].sort(byName);
  const [assignments, afterIds] = sorted.reduce(([acc, state], v) => {
    const [id, next] = freshId(new Set(acc.map((a) => a.id)), state, prefix);
    return [[...acc, { brief: v.brief, variant: v.variant, id }], next];
  }, [[], hashSeed(seed)]);
  const briefs = [...new Set(sorted.map((v) => v.brief))];
  const raw = briefs.flatMap((brief) =>
    unorderedPairs(assignments.filter((a) => a.brief === brief)).map(([a, b]) => ({ brief, a: a.id, b: b.id })));
  const [oriented, afterSides] = raw.reduce(([acc, state], pair) => {
    const [value, next] = nextRandom(state);
    return [[...acc, value < 0.5 ? { brief: pair.brief, left: pair.a, right: pair.b } : { brief: pair.brief, left: pair.b, right: pair.a }], next];
  }, [[], afterIds]);
  const [ordered] = shuffle(oriented, afterSides);
  return {
    seed: String(seed),
    assignments,
    pairs: ordered.map((p, i) => ({ pair: `P-${String(i + 1).padStart(3, '0')}`, ...p })),
  };
};

/** Files copied per variant (source capture name -> evaluator file name). */
export const BLIND_FILES = Object.freeze(['desktop-fold.png', 'desktop-full.jpg', 'mobile-fold.png']);
