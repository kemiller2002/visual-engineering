// Pure helpers: text normalisation, content.json interpretation, seeded randomness, image headers.
import { createHash } from 'node:crypto';

export const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

/** Tier 1: Unicode NFC + collapsed whitespace (nbsp counts as whitespace). */
export const normaliseText = (text) =>
  String(text ?? '').normalize('NFC').replace(/[\s\u00a0\u2009\u200a\u202f]+/g, ' ').trim();

/** Tier 2: also folds typographic quotes, dashes and ellipses to ASCII. */
export const foldTypography = (text) =>
  normaliseText(text)
    .replace(/[\u2018\u2019\u201a\u2032]/g, "'")
    .replace(/[\u201c\u201d\u201e\u2033]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\u2026/g, '...');

/** Tier 3: whitespace-insensitive (adjacent inline elements without separating whitespace). */
export const squash = (text) => foldTypography(text).replace(/ /g, '');

/** Returns 'exact' | 'typography-folded' | 'whitespace-insensitive' | null. */
export const matchTier = (haystack, needle) =>
  normaliseText(haystack).includes(normaliseText(needle))
    ? 'exact'
    : foldTypography(haystack).includes(foldTypography(needle))
      ? 'typography-folded'
      : squash(haystack).includes(squash(needle))
        ? 'whitespace-insensitive'
        : null;

const STRUCTURAL_KEY = /^(brief|id|ids|anchor|anchors|anchor_id|anchor_ids|href|slug|key|type|kind|notes?|comment|_.*|\$schema)$/i;

const stringLeaves = (value, key = '') =>
  typeof value === 'string'
    ? STRUCTURAL_KEY.test(key) ? [] : [value]
    : Array.isArray(value)
      ? value.flatMap((v) => stringLeaves(v, key))
      : value && typeof value === 'object'
        ? Object.entries(value).flatMap(([k, v]) => stringLeaves(v, k))
        : [];

const leavesUnderKey = (value, pattern, key = '') =>
  typeof value === 'string'
    ? pattern.test(key) ? [value] : []
    : Array.isArray(value)
      ? value.flatMap((v) => leavesUnderKey(v, pattern, key))
      : value && typeof value === 'object'
        ? Object.entries(value).flatMap(([k, v]) => leavesUnderKey(v, pattern, pattern.test(key) ? key : k))
        : [];

const unique = (xs) => [...new Set(xs)];

/**
 * Interprets a brief's content.json.
 * texts: `texts[]` when present (the canonical list), otherwise every non-structural string leaf.
 * anchors: every string under an `anchor_id` / `anchor_ids` / `anchors` key (required in-page ids).
 * itemIds: strings under `id` keys (reported, not required: the lab contract only requires nav/CTA anchors).
 */
export const interpretContent = (content) => ({
  texts: unique(
    (Array.isArray(content?.texts) && content.texts.every((t) => typeof t === 'string')
      ? content.texts
      : stringLeaves(content)
    ).map(normaliseText).filter(Boolean)),
  anchors: unique(leavesUnderKey(content, /^(anchor|anchors|anchor_id|anchor_ids)$/i)),
  itemIds: unique(leavesUnderKey(content, /^id$/i)),
  ctaLabel: typeof content?.cta === 'string' ? content.cta : content?.cta?.label ?? null,
  ctaAnchor: content?.cta?.anchor_id ?? null,
});

/** mulberry32 seeded PRNG; seed strings are hashed to 32 bits first (FNV-1a). */
export const hashSeed = (seed) =>
  [...String(seed)].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** Returns [value in [0,1), nextState]; a pure step function. */
export const nextRandom = (state) => {
  const s = (state + 0x6d2b79f5) >>> 0;
  const a = Math.imul(s ^ (s >>> 15), 1 | s);
  const b = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a;
  return [((b ^ (b >>> 14)) >>> 0) / 4294967296, s];
};

/** Deterministic stream of n uniform values from a state: returns [values, nextState]. */
export const randomValues = (state, n) =>
  Array.from({ length: n }).reduce(
    ([values, s]) => {
      const [v, next] = nextRandom(s);
      return [[...values, v], next];
    },
    [[], state]);

/** Fisher-Yates driven by pre-drawn uniforms; pure. Returns [shuffled, nextState]. */
export const shuffle = (items, state) => {
  const [values, next] = randomValues(state, items.length);
  const shuffled = values.reduceRight((acc, v, i) => {
    const j = Math.floor(v * (i + 1));
    const copy = [...acc];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    return copy;
  }, [...items]);
  return [shuffled, next];
};

/** Width/height from a PNG or JPEG header without decoding. */
export const imageDimensions = (buffer) => {
  if (buffer.length > 24 && buffer.readUInt32BE(0) === 0x89504e47)
    return { format: 'png', width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  if (buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    const scan = (offset) => {
      if (offset + 9 >= buffer.length || buffer[offset] !== 0xff) return null;
      const marker = buffer[offset + 1];
      const isSof = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      return isSof
        ? { format: 'jpeg', width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) }
        : scan(offset + 2 + buffer.readUInt16BE(offset + 2));
    };
    return scan(2);
  }
  return null;
};

export const median = (xs) => {
  const sorted = [...xs].filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  return sorted.length === 0
    ? null
    : sorted.length % 2
      ? sorted[(sorted.length - 1) / 2]
      : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
};

export const percentile = (xs, p) => {
  const sorted = [...xs].filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  return sorted.length === 0 ? null : sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
};
