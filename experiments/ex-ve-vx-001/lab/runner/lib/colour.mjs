// Pure WCAG 2.x colour maths. Colours are [r, g, b, a] with r,g,b in 0..255 and a in 0..1.

const clamp = (lo, hi) => (x) => Math.min(hi, Math.max(lo, x));
const clamp255 = clamp(0, 255);
const clamp01 = clamp(0, 1);

const hexPairs = (hex) =>
  hex.length <= 4
    ? [...hex].map((c) => parseInt(c + c, 16))
    : (hex.match(/../g) ?? []).map((p) => parseInt(p, 16));

const parseHex = (text) => {
  const hex = text.slice(1);
  if (![3, 4, 6, 8].includes(hex.length) || /[^0-9a-f]/i.test(hex)) return null;
  const [r, g, b, a = 255] = hexPairs(hex);
  return [r, g, b, a / 255];
};

const parseChannel = (token) =>
  token.endsWith('%') ? (parseFloat(token) / 100) * 255 : parseFloat(token);

const parseAlpha = (token) =>
  token === undefined ? 1 : token.endsWith('%') ? parseFloat(token) / 100 : parseFloat(token);

const parseRgbFunction = (text) => {
  const inner = text.slice(text.indexOf('(') + 1, text.lastIndexOf(')'));
  const tokens = inner.split(/[\s,/]+/).filter(Boolean);
  if (tokens.length < 3) return null;
  const [r, g, b] = tokens.slice(0, 3).map(parseChannel).map(clamp255);
  const a = clamp01(parseAlpha(tokens[3]));
  return [r, g, b, a].some(Number.isNaN) ? null : [r, g, b, a];
};

const parseSrgbFunction = (text) => {
  const inner = text.slice(text.indexOf('(') + 1, text.lastIndexOf(')'));
  const tokens = inner.split(/[\s,/]+/).filter(Boolean);
  if (tokens[0] !== 'srgb' || tokens.length < 4) return null;
  const [r, g, b] = tokens.slice(1, 4).map((t) => clamp255(parseFloat(t) * 255));
  return [r, g, b, clamp01(parseAlpha(tokens[4]))];
};

/** Parses the colour syntaxes Chromium serialises for sRGB computed values. Returns null when unknown. */
export const parseCssColour = (input) => {
  const text = String(input ?? '').trim().toLowerCase();
  if (text === 'transparent') return [0, 0, 0, 0];
  if (text === 'black') return [0, 0, 0, 1];
  if (text === 'white') return [255, 255, 255, 1];
  if (text.startsWith('#')) return parseHex(text);
  if (/^rgba?\(/.test(text)) return parseRgbFunction(text);
  if (/^color\(/.test(text)) return parseSrgbFunction(text);
  return null;
};

const linear = (channel) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** WCAG 2.x relative luminance of an opaque sRGB colour. */
export const relativeLuminance = ([r, g, b]) =>
  0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

/** Source-over compositing of fg over bg (both may be translucent). */
export const composite = (fg, bg) => {
  const fa = fg[3] ?? 1;
  const ba = bg[3] ?? 1;
  const a = fa + ba * (1 - fa);
  if (a === 0) return [0, 0, 0, 0];
  const mix = (i) => (fg[i] * fa + bg[i] * ba * (1 - fa)) / a;
  return [mix(0), mix(1), mix(2), a];
};

/** Composites a stack of layers listed nearest-first onto an opaque canvas colour. */
export const flattenLayers = (layersNearestFirst, canvas = [255, 255, 255, 1]) =>
  [...layersNearestFirst].reverse().reduce((under, layer) => composite(layer, under), canvas);

export const contrastOfLuminances = (l1, l2) =>
  (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

/** Contrast of a (possibly translucent) foreground drawn on an opaque background. */
export const contrastRatio = (fg, bg) =>
  contrastOfLuminances(relativeLuminance(composite(fg, bg)), relativeLuminance(bg));

/** WCAG large text: >= 24 CSS px, or >= 18.66 CSS px when bold (weight >= 700). */
export const isLargeText = (fontSizePx, fontWeight) =>
  fontSizePx >= 24 || (fontSizePx >= 18.66 && Number(fontWeight) >= 700);

export const requiredContrast = (fontSizePx, fontWeight) =>
  isLargeText(fontSizePx, fontWeight) ? 3 : 4.5;

/** Worst contrast of fg against a set of candidate opaque background colours. */
export const worstContrast = (fg, backgrounds) =>
  backgrounds.reduce((worst, bg) => Math.min(worst, contrastRatio(fg, bg)), Infinity);

export const round2 = (x) => Math.round(x * 100) / 100;
