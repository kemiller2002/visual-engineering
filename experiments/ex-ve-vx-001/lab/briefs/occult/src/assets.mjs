// Shared original asset set for the "occult" brief (The Hollow Almanac).
// Pure functions returning inline SVG strings. No external resources.

const SEG = 360 / 13; // thirteen months
const GAP = 180; // the missing month faces west in asset coordinates
const rad = (deg) => (deg * Math.PI) / 180;
const pt = (r, deg) => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))];
const f = (n) => Number(n.toFixed(2));
const range = (n) => Array.from({ length: n }, (_, i) => i);

// Deterministic pseudo-random sequence (pure): returns n values in [0,1).
export const noise = (seed, n) =>
  range(n).reduce(
    (acc) => {
      const s = (acc.s * 1664525 + 1013904223) % 4294967296;
      return { s, out: [...acc.out, s / 4294967296] };
    },
    { s: seed, out: [] }
  ).out;

// --- Five artefact sigils (64 x 64, stroke = currentColor) -----------------
const frame =
  '<path class="sg-frame" d="M41.8 3.6 A30 30 0 1 1 22.2 3.6"/><circle class="sg-dot" cx="32" cy="2" r="1.4"/>';

const sigilBodies = [
  // I  The Salt Lantern: a flame held over a line of salt
  '<path d="M32 15 C41 26 41 37 32 42 C23 37 23 26 32 15Z"/><circle cx="32" cy="33" r="2.2" class="sg-fill"/><path d="M20 47H44M24 52H40M17 30h-4M51 30h-4"/>',
  // II The Cartographer's Tooth: a tooth with a street cut into it
  '<path d="M21 21Q32 14 43 21L39 47Q35.5 38 32 47Q28.5 38 25 47Z"/><path d="M27 26H37M32 26V35M32 30h4"/>',
  // III The Bell Without a Tongue: bell, with a dashed absence beneath
  '<path d="M21 40Q21 20 32 18Q43 20 43 40Z"/><path d="M17 40H47M32 18V13"/><circle cx="32" cy="47" r="3" stroke-dasharray="1.6 2"/>',
  // IV The Borrowed Constellation: seven joined stars
  '<path d="M16 41L24 30L33 34L40 22L48 27L45 40L36 46"/><g class="sg-fill"><circle cx="16" cy="41" r="1.9"/><circle cx="24" cy="30" r="1.9"/><circle cx="33" cy="34" r="1.9"/><circle cx="40" cy="22" r="1.9"/><circle cx="48" cy="27" r="1.9"/><circle cx="45" cy="40" r="1.9"/><circle cx="36" cy="46" r="1.9"/></g>',
  // V  The Thirteenth Month: a blank page holding a thin moon
  '<path d="M21 14H37L43 20V50H21Z"/><path d="M37 14V20H43"/><path d="M35 27A7.5 7.5 0 1 0 35 41A6 6 0 1 1 35 27Z"/>',
];

export const sigil = (i) =>
  `<svg class="sigil" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${frame}${sigilBodies[i]}</svg>`;

// --- Order mark: thirteen ticks, one absent, around a thin moon -----------
export const orderMark = () => {
  const ticks = range(13)
    .filter((k) => k !== 0)
    .map((k) => {
      const a = -90 + k * SEG;
      const [x1, y1] = pt(11, a);
      const [x2, y2] = pt(14.5, a);
      return `M${f(16 + x1)} ${f(16 + y1)}L${f(16 + x2)} ${f(16 + y2)}`;
    })
    .join("");
  return `<svg class="mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="${ticks}"/><path d="M18.5 10.5A6 6 0 1 0 18.5 21.5A4.8 4.8 0 1 1 18.5 10.5Z"/><circle cx="16" cy="2.2" r="1" class="mk-dot"/></svg>`;
};

// --- The calendar wheel: thirteen divisions, the thirteenth left open -----
const glyphs = [
  "M0 -8V8M-5 -3H5",
  "M-6 6L0 -7L6 6",
  "M-5 -2a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M0 3V9",
  "M-6 -6H6M0 -6V8",
  "M-6 1A6 6 0 0 1 6 1M0 1V8",
  "M-5 -7V7M5 -7V7M-5 0H5",
  "M-6 6L6 -6M-6 -6l4 4",
  "M0 -8L6 0L0 8L-6 0Z",
  "M-6 -3Q0 -10 6 -3M-6 5Q0 -2 6 5",
  "M-6 7V-2A6 6 0 0 1 6 -2V7",
  "M0 -8V3M-5 -2L0 3L5 -2M-3 7H3",
  "M-6 0H6M0 -6V6M-4 6H4",
];

const openArc = (r) => {
  const [x1, y1] = pt(r, GAP + SEG / 2);
  const [x2, y2] = pt(r, GAP - SEG / 2 + 360);
  return `M${f(x1)} ${f(y1)}A${r} ${r} 0 1 1 ${f(x2)} ${f(y2)}`;
};
const gapArc = (r) => {
  const [x1, y1] = pt(r, GAP - SEG / 2);
  const [x2, y2] = pt(r, GAP + SEG / 2);
  return `M${f(x1)} ${f(y1)}A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}`;
};
const radial = (r1, r2, a) => {
  const [x1, y1] = pt(r1, a);
  const [x2, y2] = pt(r2, a);
  return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
};

// options.beam: the light that leaves through the missing month (v3 treatment)
export const wheel = ({ beam = false, label = "" } = {}) => {
  const months = range(12).map((k) => k + 1);
  const dividers = range(13)
    .map((k) => radial(100, k === 0 || k === 12 ? 186 : 150, GAP + SEG / 2 + k * SEG))
    .join("");
  const ticks = months
    .flatMap((k) =>
      range(28).map((d) => {
        const a = GAP - SEG / 2 + k * SEG + ((d + 0.5) * SEG) / 28;
        return radial(160, d % 7 === 6 ? 176 : 169, a);
      })
    )
    .join("");
  const glyphRing = months
    .map((k) => {
      const a = GAP + k * SEG;
      const [x, y] = pt(125, a);
      return `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a + 90)})" d="${glyphs[k - 1]}"/>`;
    })
    .join("");
  const rnd = noise(13, 120);
  const stars = range(40)
    .map((i) => {
      const [x, y] = pt(66 + rnd[i * 3] * 28, rnd[i * 3 + 1] * 360);
      return `<circle class="wh-star" cx="${f(x)}" cy="${f(y)}" r="${f(0.5 + rnd[i * 3 + 2] * 1.1)}"/>`;
    })
    .join("");
  const seven = [[-30, 14], [-17, -6], [-2, 2], [10, -20], [25, -11], [20, 12], [4, 24]];
  const constellation =
    `<path d="M${seven.map((p) => p.join(" ")).join("L")}"/>` +
    seven.map(([x, y]) => `<circle class="wh-fill" cx="${x}" cy="${y}" r="2.4"/>`).join("");
  const [bx1, by1] = pt(100, GAP - SEG / 2);
  const [bx2, by2] = pt(100, GAP + SEG / 2);
  const [bx3, by3] = pt(1700, GAP + SEG / 2);
  const [bx4, by4] = pt(1700, GAP - SEG / 2);
  const beamSvg = beam
    ? `<defs><linearGradient id="wh-beam" gradientUnits="userSpaceOnUse" x1="-90" y1="0" x2="-1300" y2="0"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".55"/><stop offset=".12" stop-color="var(--lamp)" stop-opacity=".26"/><stop offset=".45" stop-color="var(--lamp)" stop-opacity=".11"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></linearGradient><radialGradient id="wh-glow"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".55"/><stop offset=".6" stop-color="var(--lamp)" stop-opacity=".12"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></radialGradient></defs><filter id="wh-soft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/></filter><g class="wh-light" stroke="none"><path filter="url(#wh-soft)" fill="url(#wh-beam)" d="M${f(bx1)} ${f(by1)}L${f(bx4)} ${f(by4)}L${f(bx3)} ${f(by3)}L${f(bx2)} ${f(by2)}Z"/><circle r="105" fill="url(#wh-glow)"/></g>`
    : "";
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="wheel" viewBox="-200 -200 400 400" ${a11y} focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${beamSvg}<g class="wh-rings"><path d="${openArc(186)}${openArc(150)}${openArc(100)}"/><path class="wh-ghost" stroke-dasharray="1 5" d="${gapArc(186)}${gapArc(150)}${gapArc(100)}"/><path d="${dividers}"/><path class="wh-ticks" d="${ticks}"/><g class="wh-glyphs" stroke-width="1.3">${glyphRing}</g></g><g class="wh-sky"><circle r="95" stroke="none"/>${stars}</g><g class="wh-core"><circle r="60"/><circle r="54" stroke-dasharray="1 4"/><g class="wh-seven" stroke-width="1.1">${constellation}</g></g></svg>`;
};

// --- Thirteen marks, one missing: a counting rule used as a divider -------
export const count = (gapAt) =>
  `<svg class="count" viewBox="0 0 260 16" width="260" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">${range(13)
    .map((k) => (k === gapAt ? `<circle class="ct-gap" cx="${10 + k * 20}" cy="8" r="2.2"/>` : `<path d="M${10 + k * 20} 2V14"/>`))
    .join("")}</svg>`;

// --- The same calendar drawn as a ledger tally (v4 treatment): 13 rows of
// 28 nights; twelve rows inked, the thirteenth empty except five ringed
// nights that link to the five artefacts. -----------------------------------
const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii"];
export const tally = (items) => {
  const jit = noise(28, 12 * 28 * 2);
  const rows = range(12)
    .map((r) => {
      const y = 18 + r * 23;
      const marks = range(28)
        .map((d) => {
          const x = 52 + d * 19.5 + Math.floor(d / 7) * 3;
          const j = (jit[(r * 28 + d) * 2] - 0.5) * 2.4;
          const h = 7 + jit[(r * 28 + d) * 2 + 1] * 1.8;
          return d % 7 === 6
            ? `M${f(x - 6 * 19.5 - 5)} ${f(y + 6.5)}L${f(x - 19.5 + 5)} ${f(y - 6.5)}`
            : `M${f(x + j)} ${f(y - h)}L${f(x - j * 0.4)} ${f(y + h)}`;
        })
        .join("");
      return `<text x="6" y="${y + 3.5}" class="tl-num">${roman[r]}</text><path d="${marks}"/>`;
    })
    .join("");
  const y13 = 18 + 12 * 23 + 28;
  const nights = [2, 8, 13, 19, 25];
  const rings = items
    .map((it, i) => {
      const x = 52 + nights[i] * 19.5 + Math.floor(nights[i] / 7) * 3;
      return `<a class="tl-ring" href="#${it.id}" aria-label="${it.label}: ${it.title}"><circle cx="${f(x)}" cy="${y13}" r="22" class="tl-hit"/><circle cx="${f(x)}" cy="${y13}" r="15.5" class="tl-ink"/><text x="${f(x)}" y="${y13 + 4.5}" text-anchor="middle" class="tl-rn" aria-hidden="true">${["I", "II", "III", "IV", "V"][i]}</text></a>`;
    })
    .join("");
  return `<svg class="tally" viewBox="0 0 612 ${y13 + 30}" role="group" aria-label="The almanac as a tally: twelve months of twenty-eight nights, and an empty thirteenth row holding five ringed nights, one for each artefact" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round">${rows}<text x="6" y="${y13 + 3.5}" class="tl-num tl-red">${roman[12]}</text><path class="tl-base" stroke-dasharray="1 5.5" d="M52 ${y13}H606"/>${rings}</svg>`;
};

// --- Grain (feTurbulence) as a fixed, non-interactive overlay --------------
export const grain = (id, freq, alpha) =>
  `<svg class="grain" aria-hidden="true" focusable="false"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="13"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${alpha} 0 0 0 0"/></filter><rect width="100%" height="100%" filter="url(#${id})"/></svg>`;
