// Original generative "photographs" for the photography brief (EX-VE-VX-001).
// Pure functions only: (uid, options) -> inline SVG string. No external assets.
// Every image is drawn on a 1200x800 canvas; HORIZON gives the y of its horizon.

const hash = (seed, i) => {
  const a = Math.imul(((seed * 2654435761) ^ (i * 0x9e3779b1)) >>> 0, 0x85ebca6b);
  const b = Math.imul(a ^ (a >>> 13), 0xc2b2ae35);
  return ((b ^ (b >>> 16)) >>> 0) / 4294967296;
};
const range = (n) => Array.from({ length: n }, (_, i) => i);
const lerp = (a, b, t) => a + (b - a) * t;
const n1 = (v) => v.toFixed(1);
const smooth = (t) => t * t * (3 - 2 * t);
const noise1 = (seed, x, soft) => {
  const i = Math.floor(x);
  const f = x - i;
  return lerp(hash(seed, i), hash(seed, i + 1), soft ? smooth(f) : f);
};
const fbm = (seed, x, octaves, soft) =>
  range(octaves).reduce((sum, o) => sum + noise1(seed + o * 17, x * 2 ** o, soft) / 2 ** o, 0) / (2 - 2 ** (1 - octaves));

// ridgeY: height function shared by silhouettes and things standing on them.
const ridgeY = ({ seed, base, amp, freq = 4, octaves = 5, soft = false, env = () => 1 }) => (x) =>
  base - amp * env(x / 1200) * fbm(seed, (x / 1200) * freq, octaves, soft);
const ridgePath = (spec, { x0 = 0, x1 = 1200, step = 8, floor = 800 } = {}) => {
  const y = ridgeY(spec);
  const pts = range(Math.floor((x1 - x0) / step) + 1).map((i) => x0 + i * step);
  return `M${x0},${floor} ` + pts.map((x) => `L${n1(x)},${n1(y(x))}`).join(' ') + ` L${x1},${floor} Z`;
};

const grain = (u, seed, strength = 0.3) => ({
  defs: `<filter id="${u}gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.7 0 0 0 -0.62"/></filter><filter id="${u}gl" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${seed + 7}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 1.7 0 0 -0.62"/></filter>`,
  body: `<rect width="1200" height="800" filter="url(#${u}gr)" opacity="${strength}"/><rect width="1200" height="800" filter="url(#${u}gl)" opacity="${n1(strength * 6) / 10}"/>`,
});
const vignette = (u, strength = 0.4) => ({
  defs: `<radialGradient id="${u}vg" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="${strength}"/></radialGradient>`,
  body: `<rect width="1200" height="800" fill="url(#${u}vg)"/>`,
});
// fog: low-frequency turbulence tinted with rgb (0..1), masked to a vertical band.
const fog = (u, k, { seed, rgb, y0, y1, gain = 1.9, bias = -0.6, freq = '0.0026 0.011', opacity = 1 }) => ({
  defs: `<filter id="${u}f${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}"/><feColorMatrix values="0 0 0 0 ${rgb[0]}  0 0 0 0 ${rgb[1]}  0 0 0 0 ${rgb[2]}  ${gain} 0 0 0 ${bias}"/></filter><linearGradient id="${u}fm${k}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${u}fk${k}"><rect y="${y0}" width="1200" height="${y1 - y0}" fill="url(#${u}fm${k})"/></mask>`,
  body: `<g mask="url(#${u}fk${k})" opacity="${opacity}"><rect width="1200" height="800" filter="url(#${u}f${k})"/></g>`,
});
const lin = (id, y0, y1, stops) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const rad = (id, cx, cy, r, stops) =>
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;

const saltRoads = (u) => {
  const g = grain(u, 3, 0.2);
  const v = vignette(u, 0.3);
  const sheen = fog(u, 's', { seed: 11, rgb: [1, 0.97, 0.93], y0: 400, y1: 900, freq: '0.0014 0.07', gain: 2.0, bias: -0.9 });
  const haze = fog(u, 'h', { seed: 5, rgb: [0.93, 0.89, 0.86], y0: 300, y1: 470, gain: 1.6, bias: -0.35, opacity: 0.8 });
  const posts = range(13).map((k) => {
    const z = 1 + k * 0.62;
    const y = 400 + 392 / z;
    const x = 634 - ((y - 401) / 399) * 262 - 14 / z + (hash(31, k) - 0.5) * 6 / z;
    const ph = (128 + hash(32, k) * 40) / z;
    const pw = Math.max(1.2, 10 / z);
    const lean = (hash(33, k) - 0.5) * 5;
    const o = n1(lerp(0.95, 0.45, k / 12) * 10) / 10;
    return `<g transform="rotate(${n1(lean)} ${n1(x)} ${n1(y)})"><rect x="${n1(x - pw / 2)}" y="${n1(y - ph)}" width="${n1(pw)}" height="${n1(ph)}" fill="#272b30" opacity="${o}"/><rect x="${n1(x - pw / 2)}" y="${n1(y)}" width="${n1(pw)}" height="${n1(ph * 0.75)}" fill="#272b30" opacity="${n1(o * 2.2) / 10}"/></g>`;
  }).join('');
  return {
    defs: lin(`${u}sky`, 0, 400, [[0, '#b4bac2'], [0.62, '#d6d0ce'], [1, '#ecdccf']]) +
      lin(`${u}flat`, 400, 800, [[0, '#dccfc4'], [0.35, '#b9b9b8'], [1, '#77848a']]) +
      lin(`${u}road`, 400, 800, [[0, '#8d8f8f', 0.1], [0.4, '#6d7578', 0.42], [1, '#4f585d', 0.62]]) +
      rad(`${u}sun`, 835, 318, 430, [[0, '#fff3e2', 0.95], [0.12, '#ffeeda', 0.6], [1, '#ffeeda', 0]]) +
      g.defs + v.defs + sheen.defs + haze.defs,
    body: `<rect width="1200" height="400" fill="url(#${u}sky)"/><rect width="1200" height="800" fill="url(#${u}sun)"/>` +
      `<rect y="400" width="1200" height="400" fill="url(#${u}flat)"/>` +
            `<path d="${ridgePath({ seed: 41, base: 401, amp: 13, freq: 9, soft: true, env: (t) => Math.max(0, 1 - Math.abs(t - 0.19) * 7) }, { x0: 40, x1: 420, floor: 401 })}" fill="#8a8f96" opacity=".85"/>` +
      `<path d="${ridgePath({ seed: 43, base: 401, amp: 7, freq: 9, soft: true, env: (t) => Math.max(0, 1 - Math.abs(t - 0.9) * 8) }, { x0: 930, x1: 1200, floor: 401 })}" fill="#9a9da2" opacity=".7"/>` +
      `<polygon points="634,401 648,401 810,800 372,800" fill="url(#${u}road)"/>` +
      sheen.body + posts + haze.body + v.body + g.body,
  };
};

const longDusk = (u) => {
  const g = grain(u, 9, 0.24);
  const v = vignette(u, 0.45);
  const valley = (c, d) => (t) => 0.16 + 0.84 * Math.min(1, Math.abs(t - c) * d);
  const far = ridgePath({ seed: 71, base: 522, amp: 250, freq: 5, octaves: 6, env: valley(0.58, 2.6) }, { floor: 522, step: 6 });
  const near = ridgePath({ seed: 77, base: 522, amp: 330, freq: 3.2, octaves: 6, env: valley(0.5, 2.4) }, { floor: 522, step: 6 });
  const stars = range(70).map((i) => `<circle cx="${n1(hash(81, i) * 1200)}" cy="${n1(hash(82, i) ** 1.6 * 300)}" r="${n1(0.5 + hash(83, i) * 1.1)}" fill="#fff" opacity="${n1(2 + hash(84, i) * 6) / 10}"/>`).join('');
  return {
    defs: lin(`${u}sky`, 0, 520, [[0, '#060b1f'], [0.42, '#11224d'], [0.68, '#3a3d6e'], [0.86, '#b45c3d'], [1, '#f5bb70']]) +
      lin(`${u}wat`, 520, 800, [[0, '#f0ad66'], [0.07, '#a25d48'], [0.3, '#2c3160'], [1, '#080e26']]) +
      rad(`${u}glow`, 650, 520, 420, [[0, '#ffd08a', 0.8], [1, '#ffd08a', 0]]) +
      `<clipPath id="${u}wc"><rect y="520" width="1200" height="280"/></clipPath>` +
      `<filter id="${u}rp" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.11" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.4 0.6"/></filter>` +
      g.defs + v.defs,
    body: `<rect width="1200" height="520" fill="url(#${u}sky)"/><rect width="1200" height="520" fill="url(#${u}glow)"/>${stars}` +
      `<path d="${far}" fill="#232c58"/><path d="${near}" fill="#080c1a"/>` +
      `<rect y="520" width="1200" height="280" fill="url(#${u}wat)"/>` +
      `<g clip-path="url(#${u}wc)"><g filter="url(#${u}rp)"><g transform="translate(0,1042) scale(1,-1)"><path d="${far}" fill="#232c58" opacity=".7"/><path d="${near}" fill="#080c1a" opacity=".88"/></g></g></g>` +
      `<rect y="519" width="1200" height="2.5" fill="#ffe2b0" opacity=".55"/>` + v.body + g.body,
  };
};

const ferrymen = (u) => {
  const g = grain(u, 21, 0.34);
  const v = vignette(u, 0.42);
  const f1 = fog(u, 'a', { seed: 14, rgb: [0.84, 0.86, 0.82], y0: 300, y1: 560, gain: 2.0, bias: -0.45 });
  const f2 = fog(u, 'b', { seed: 27, rgb: [0.8, 0.83, 0.79], y0: 560, y1: 860, gain: 2.0, bias: -0.75, freq: '0.002 0.02' });
  const rails = range(9).map((i) => `<rect x="${392 + i * 29}" y="538" width="2" height="18"/>`).join('');
  const man = (x, hgt) => `<rect x="${x - 6}" y="${556 - hgt}" width="12" height="${hgt}" rx="4"/><circle cx="${x}" cy="${556 - hgt - 6}" r="5.5"/>`;
  const boat = `<g fill="#202522"><polygon points="378,556 862,556 846,592 396,592"/><polygon points="378,556 326,534 330,530 386,550"/><polygon points="862,556 914,534 910,530 854,550"/><rect x="636" y="498" width="88" height="58"/><polygon points="628,498 732,498 726,490 634,490"/><rect x="619" y="286" width="2.4" height="270"/><rect x="390" y="537" width="236" height="2.2"/>${rails}${man(468, 36)}${man(548, 33)}<polygon points="556,556 559,556 588,470 586,469"/></g>`;
  return {
    defs: lin(`${u}sky`, 0, 440, [[0, '#bcc1b7'], [1, '#a2a99f']]) + lin(`${u}wat`, 440, 800, [[0, '#99a198'], [1, '#56615a']]) +
      rad(`${u}lamp`, 671, 522, 150, [[0, '#ffe0a8', 0.9], [0.25, '#ffd08a', 0.45], [1, '#ffd08a', 0]]) +
      `<filter id="${u}bl"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="${u}rp" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.14" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="2 1"/></filter>` +
      g.defs + v.defs + f1.defs + f2.defs,
    body: `<rect width="1200" height="440" fill="url(#${u}sky)"/><rect y="440" width="1200" height="360" fill="url(#${u}wat)"/>` +
      `<path d="${ridgePath({ seed: 55, base: 441, amp: 46, freq: 26, octaves: 4, soft: true }, { floor: 446, step: 5 })}" fill="#7a857c" opacity=".75" filter="url(#${u}bl)"/>` +
      `<path d="M0,250 Q600,330 1200,235" fill="none" stroke="#353b36" stroke-width="1.6" opacity=".7"/>` + f1.body +
      `<g filter="url(#${u}rp)" opacity=".42"><g transform="translate(0,1184) scale(1,-1)">${boat}</g><ellipse cx="671" cy="664" rx="15" ry="64" fill="#ffd9a0"/></g>` +
      boat + `<rect x="650" y="511" width="42" height="22" fill="#ffd9a0"/><rect x="670" y="511" width="2" height="22" fill="#202522"/><rect width="1200" height="800" fill="url(#${u}lamp)"/>` +
      f2.body + v.body + g.body,
  };
};

const burnScar = (u) => {
  const g = grain(u, 33, 0.27);
  const v = vignette(u, 0.5);
  const haze = fog(u, 'h', { seed: 19, rgb: [0.9, 0.76, 0.52], y0: 330, y1: 700, gain: 2.0, bias: -0.5, opacity: 0.75 });
  const trunk = (seed, i, { w0, w1, yBase, fill, stubs }) => {
    const x = hash(seed, i) * 1240 - 20;
    const w = lerp(w0, w1, hash(seed + 1, i));
    const yb = yBase(hash(seed + 2, i));
    const lean = (hash(seed + 3, i) - 0.5) * 5;
    const stub = range(stubs).map((s) => {
      const sy = 60 + hash(seed + 5, i * 9 + s) * (yb - 220);
      const dir = hash(seed + 6, i * 9 + s) > 0.5 ? 1 : -1;
      const len = w * (1.2 + hash(seed + 7, i * 9 + s) * 2.6);
      return `<polygon points="${n1(x)},${n1(sy)} ${n1(x + dir * len)},${n1(sy - len * 0.55)} ${n1(x)},${n1(sy + w * 0.35)}"/>`;
    }).join('');
    return `<g fill="${fill}" transform="rotate(${n1(lean)} ${n1(x)} ${n1(yb)})"><polygon points="${n1(x - w * 0.36)},-30 ${n1(x + w * 0.36)},-30 ${n1(x + w / 2)},${n1(yb)} ${n1(x - w / 2)},${n1(yb)}"/>${stub}</g>`;
  };
  const far = range(34).map((i) => trunk(100, i, { w0: 3, w1: 8, yBase: () => 604, fill: '#a98a58', stubs: 0 })).join('');
  const mid = range(17).map((i) => trunk(200, i, { w0: 9, w1: 19, yBase: (r) => 606 + r * 26, fill: '#4b3a27', stubs: 2 })).join('');
  const near = range(7).map((i) => trunk(307, i, { w0: 28, w1: 62, yBase: (r) => 650 + r * 150, fill: '#120e0b', stubs: 3 })).join('');
  return {
    defs: lin(`${u}sky`, 0, 600, [[0, '#c39558'], [0.5, '#e3c28c'], [1, '#d6ab70']]) + lin(`${u}gnd`, 590, 800, [[0, '#3a2c20'], [0.3, '#231b15'], [1, '#0f0c0a']]) +
      rad(`${u}sun`, 792, 212, 330, [[0, '#fff3d4', 0.9], [0.14, '#ffe9bb', 0.55], [1, '#ffe2a8', 0]]) +
      `<filter id="${u}bl"><feGaussianBlur stdDeviation="1.6"/></filter>` +
      `<filter id="${u}ash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="4" seed="6"/><feColorMatrix values="0 0 0 0 0.78  0 0 0 0 0.62  0 0 0 0 0.42  2.4 0 0 0 -1.25"/></filter><clipPath id="${u}gc"><rect y="596" width="1200" height="204"/></clipPath>` +
      g.defs + v.defs + haze.defs,
    body: `<rect width="1200" height="600" fill="url(#${u}sky)"/><rect width="1200" height="800" fill="url(#${u}sun)"/><circle cx="792" cy="212" r="38" fill="#fff6dc" opacity=".9"/>` +
      `<g filter="url(#${u}bl)" opacity=".62">${far}</g><rect width="1200" height="620" fill="#dbb67c" opacity=".3"/>` +
      `<path d="${ridgePath({ seed: 61, base: 606, amp: 16, freq: 6, soft: true })}" fill="url(#${u}gnd)"/>${mid}` + haze.body +
      `<g clip-path="url(#${u}gc)"><rect width="1200" height="800" filter="url(#${u}ash)" opacity=".5"/></g>` +
      `<polygon points="130,724 610,688 612,700 132,742" fill="#0f0b09"/>` + near + v.body + g.body,
  };
};

const quietMachinery = (u) => {
  const g = grain(u, 45, 0.24);
  const v = vignette(u, 0.3);
  const mist = fog(u, 'm', { seed: 23, rgb: [0.9, 0.89, 0.9], y0: 400, y1: 640, gain: 2.1, bias: -0.4 });
  const mist2 = fog(u, 'n', { seed: 29, rgb: [0.86, 0.86, 0.88], y0: 560, y1: 760, gain: 2.0, bias: -0.7, freq: '0.002 0.016' });
  const farSpec = { seed: 91, base: 562, amp: 74, freq: 2.2, octaves: 3, soft: true };
  const midSpec = { seed: 93, base: 668, amp: 96, freq: 1.7, octaves: 3, soft: true };
  const nearSpec = { seed: 97, base: 790, amp: 110, freq: 1.3, octaves: 4, soft: true };
  const farY = ridgeY(farSpec);
  const midY = ridgeY(midSpec);
  const turbine = (x, s, a0, i) => {
    const yb = farY(x) + 2;
    const yt = yb - 190 * s;
    const blade = (a) => `<polygon transform="rotate(${n1(a)} ${x} ${n1(yt)})" points="${x - 2.4 * s},${n1(yt)} ${x + 2.4 * s},${n1(yt)} ${x + 0.5 * s},${n1(yt - 78 * s)} ${x - 0.5 * s},${n1(yt - 78 * s)}"/>`;
    return `<g fill="#5a5f6e" opacity="${n1(lerp(3.2, 8.5, s)) / 10}"><polygon points="${x - 2.6 * s},${n1(yb)} ${x + 2.6 * s},${n1(yb)} ${x + 1.3 * s},${n1(yt)} ${x - 1.3 * s},${n1(yt)}"/><circle cx="${x}" cy="${n1(yt)}" r="${n1(3.4 * s)}"/>${[0, 120, 240].map((d) => blade(a0 + d + i * 0)).join('')}</g>`;
  };
  const turbines = [[150, 0.5, 14], [330, 0.72, 52], [520, 0.44, 80], [735, 0.95, 31], [948, 0.6, 100], [1108, 0.4, 66]].map(([x, s, a], i) => turbine(x, s, a, i)).join('');
  const poles = [250, 520, 790, 1060].map((x) => `<rect x="${x}" y="${n1(midY(x) - 46)}" width="2.2" height="48"/><rect x="${x - 9}" y="${n1(midY(x) - 42)}" width="20" height="1.8"/>`).join('');
  const wires = [250, 520, 790].map((x) => `<path d="M${x - 8},${n1(midY(x) - 41)} Q${x + 135},${n1((midY(x) + midY(x + 270)) / 2 - 22)} ${x + 262},${n1(midY(x + 270) - 41)}" fill="none" stroke="#3c3e4a" stroke-width="1"/>`).join('');
  const hx = 905;
  const hy = midY(hx) + 3;
  return {
    defs: lin(`${u}sky`, 0, 560, [[0, '#b3b9c6'], [0.7, '#d4d4d9'], [1, '#e7e3e1']]) + lin(`${u}near`, 680, 800, [[0, '#514a52'], [1, '#262329']]) +
      rad(`${u}sun`, 420, 150, 380, [[0, '#f6f2ee', 0.7], [1, '#f6f2ee', 0]]) +
      `<filter id="${u}hth" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.09" numOctaves="3" seed="12"/><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.3  0 0 0 0 0.24  2.6 0 0 0 -1.3"/></filter><clipPath id="${u}nc"><path d="${ridgePath(nearSpec)}"/></clipPath>` +
      g.defs + v.defs + mist.defs + mist2.defs,
    body: `<rect width="1200" height="800" fill="url(#${u}sky)"/><rect width="1200" height="800" fill="url(#${u}sun)"/>` +
      `<path d="${ridgePath(farSpec)}" fill="#a3a7b4"/>${turbines}` + mist.body +
      `<path d="${ridgePath(midSpec)}" fill="#747889"/><g fill="#3c3e4a" opacity=".8">${poles}</g><g opacity=".6">${wires}</g>` +
      `<g fill="#34353f"><rect x="${hx}" y="${n1(hy - 22)}" width="44" height="22"/><polygon points="${hx - 4},${n1(hy - 22)} ${hx + 22},${n1(hy - 36)} ${hx + 48},${n1(hy - 22)}"/></g>` + mist2.body +
      `<path d="${ridgePath(nearSpec)}" fill="url(#${u}near)"/><g clip-path="url(#${u}nc)"><rect width="1200" height="800" filter="url(#${u}hth)" opacity=".55"/></g>` + v.body + g.body,
  };
};

const snowFences = (u) => {
  const g = grain(u, 57, 0.16);
  const v = vignette(u, 0.16);
  const wind = fog(u, 'w', { seed: 37, rgb: [0.62, 0.7, 0.8], y0: 290, y1: 900, gain: 2.2, bias: -0.95, freq: '0.0022 0.045' });
  const fence = (seed, { x0, y0, x1, y1, h0, h1, w0, w1, n, pow }) => {
    const at = (i) => {
      const t = (i / (n - 1)) ** pow;
      return { t, x: lerp(x0, x1, t), y: lerp(y0, y1, t), h: lerp(h0, h1, t), w: lerp(w0, w1, t) };
    };
    const slats = range(n).filter((i) => hash(seed, i) > 0.09).map((i) => {
      const p = at(i);
      const lean = (hash(seed + 1, i) - 0.5) * 9;
      return `<rect x="${n1(p.x - p.w / 2)}" y="${n1(p.y - p.h)}" width="${n1(p.w)}" height="${n1(p.h)}" transform="rotate(${n1(lean)} ${n1(p.x)} ${n1(p.y)})"/>`;
    }).join('');
    const a = at(0);
    const b = at(n - 1);
    const rail = (k) => `<polygon points="${n1(a.x)},${n1(a.y - a.h * k)} ${n1(b.x)},${n1(b.y - b.h * k)} ${n1(b.x)},${n1(b.y - b.h * k + Math.max(0.8, b.h * 0.07))} ${n1(a.x)},${n1(a.y - a.h * k + a.h * 0.07)}"/>`;
    const shadow = `<polygon points="${n1(a.x)},${n1(a.y)} ${n1(b.x)},${n1(b.y)} ${n1(b.x + b.h * 2.5)},${n1(b.y + b.h * 0.9)} ${n1(a.x + a.h * 3.2)},${n1(a.y + a.h * 1.0)}"/>`;
    return { slats: slats + rail(0.78) + rail(0.3), shadow };
  };
  const fa = fence(410, { x0: 40, y0: 362, x1: 1190, y1: 326, h0: 17, h1: 11, w0: 2, w1: 1.3, n: 70, pow: 1 });
  const fb = fence(420, { x0: -60, y0: 760, x1: 905, y1: 372, h0: 150, h1: 13, w0: 9, w1: 1.2, n: 46, pow: 0.55 });
  return {
    defs: lin(`${u}sky`, 0, 300, [[0, '#c5cfd9'], [1, '#eceff1']]) + lin(`${u}snow`, 300, 800, [[0, '#f1f3f4'], [0.5, '#e4eaef'], [1, '#c3cfdb']]) +
      rad(`${u}sun`, 300, 120, 420, [[0, '#ffffff', 0.85], [1, '#ffffff', 0]]) +
      `<filter id="${u}bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>` + g.defs + v.defs + wind.defs,
    body: `<rect width="1200" height="300" fill="url(#${u}sky)"/><rect width="1200" height="300" fill="url(#${u}sun)"/>` +
      `<path d="${ridgePath({ seed: 83, base: 302, amp: 44, freq: 2.4, octaves: 4, soft: true }, { floor: 302 })}" fill="#cfd8e1"/>` +
      `<rect y="300" width="1200" height="500" fill="url(#${u}snow)"/>` + wind.body +
      `<g fill="#8fa4ba" opacity=".5" filter="url(#${u}bl)">${fa.shadow}${fb.shadow}</g>` +
      `<g fill="#3a4047" opacity=".72">${fa.slats}</g><g fill="#2b3036">${fb.slats}</g>` + v.body + g.body,
  };
};

export const PHOTOS = Object.freeze({
  'salt-roads': { draw: saltRoads, horizon: 400, alt: 'Photograph: a wet causeway marked by a line of leaning posts runs to a flat, pale horizon.' },
  'the-long-dusk': { draw: longDusk, horizon: 520, alt: 'Photograph: black mountains above still water, an amber band of light held on the ridge under a deep blue sky.' },
  'ferrymen': { draw: ferrymen, horizon: 440, alt: 'Photograph: a flat cable ferry in river fog, two crew on deck and one lit wheelhouse window.' },
  'burn-scar': { draw: burnScar, horizon: 600, alt: 'Photograph: burnt, branchless pine trunks standing in ochre haze over black ground.' },
  'quiet-machinery': { draw: quietMachinery, horizon: 560, alt: 'Photograph: wind turbines fading into mist beyond a moorland ridge crossed by a power line.' },
  'snow-fences': { draw: snowFences, horizon: 300, alt: 'Photograph: two lines of slatted drift fence crossing a white plateau under a white sky.' },
});

// photo(key, uid, {crop:[x,y,w,h], decorative}) -> svg string. uid keeps ids unique per page.
export const photo = (key, uid, { crop = [0, 0, 1200, 800], decorative = false, fit = 'slice' } = {}) => {
  const p = PHOTOS[key];
  const u = `${uid}-`;
  const { defs, body } = p.draw(u);
  const a11y = decorative ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${p.alt}"`;
  return `<svg class="photo" xmlns="http://www.w3.org/2000/svg" viewBox="${crop.join(' ')}" preserveAspectRatio="xMidYMid ${fit}" ${a11y}><defs>${defs}</defs>${body}</svg>`;
};
// fraction (0..1) of the horizon inside a crop
export const horizonIn = (key, crop = [0, 0, 1200, 800]) => (PHOTOS[key].horizon - crop[1]) / crop[3];
