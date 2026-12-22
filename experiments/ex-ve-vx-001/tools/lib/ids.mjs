// Pure helpers: site identity, family split, robots.txt evaluation, box-union area.
import { createHash } from 'node:crypto';

export const sha256Hex = (input) => createHash('sha256').update(input).digest('hex');

// v0.1 approximation of "registrable host": lowercased hostname with one leading "www." removed.
// (No public-suffix list is used; documented deviation from the schema wording.)
export const normalisedHost = (url) => new URL(url).hostname.toLowerCase().replace(/^www\./, '');

export const siteKey = (url) => {
  const u = new URL(url);
  const path = u.pathname.replace(/\/+$/, '');
  return `${normalisedHost(url)}${path}`.toLowerCase();
};

export const siteId = (url) => `VXS-${sha256Hex(siteKey(url)).slice(0, 6).toUpperCase()}`;

// Seeded 70/30 split by family: first 8 hex of SHA-256(seed + ":" + family) scaled to [0,1).
export const splitFraction = (seed, family) =>
  parseInt(sha256Hex(`${seed}:${family.toLowerCase()}`).slice(0, 8), 16) / 0x100000000;

export const assignSplit = (seed, family, discoveryShare = 0.7) =>
  splitFraction(seed, family) < discoveryShare ? 'discovery' : 'holdout';

// Seeded ordering key used for neutral sampling from a frame.
export const seededOrderKey = (seed, id) => sha256Hex(`${seed}:${id}`);

// ---- robots.txt (subset of RFC 9309: user-agent groups, allow/disallow, * and $) ----
const stripComment = (line) => line.replace(/#.*$/, '').trim();

export const parseRobots = (text) => {
  const lines = text.split(/\r?\n/).map(stripComment).filter((l) => l.length > 0);
  const step = (state, line) => {
    const idx = line.indexOf(':');
    if (idx < 0) return state;
    const field = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (field === 'user-agent') {
      const startsNew = state.lastWasRule || state.groups.length === 0;
      const groups = startsNew
        ? [...state.groups, { agents: [value.toLowerCase()], rules: [] }]
        : [...state.groups.slice(0, -1), { ...state.groups.at(-1), agents: [...state.groups.at(-1).agents, value.toLowerCase()] }];
      return { groups, lastWasRule: false };
    }
    if ((field === 'allow' || field === 'disallow') && state.groups.length > 0) {
      const last = state.groups.at(-1);
      const groups = [...state.groups.slice(0, -1), { ...last, rules: [...last.rules, { type: field, pattern: value }] }];
      return { groups, lastWasRule: true };
    }
    return { ...state, lastWasRule: state.lastWasRule };
  };
  return lines.reduce(step, { groups: [], lastWasRule: false }).groups;
};

const patternToRegExp = (pattern) => {
  const anchored = pattern.endsWith('$');
  const body = (anchored ? pattern.slice(0, -1) : pattern)
    .split('*')
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${body}${anchored ? '$' : ''}`);
};

// Returns { allowed, rule } for the path under the most specific matching group
// (exact agent token match, otherwise "*"). Longest pattern wins; allow wins ties.
export const robotsAllows = (groups, agentToken, path) => {
  const token = agentToken.toLowerCase();
  const specific = groups.filter((g) => g.agents.some((a) => a !== '*' && token.includes(a)));
  const chosen = specific.length > 0 ? specific : groups.filter((g) => g.agents.includes('*'));
  const matches = chosen
    .flatMap((g) => g.rules)
    .filter((r) => r.pattern.length > 0 && patternToRegExp(r.pattern).test(path))
    .map((r) => ({ ...r, len: r.pattern.length }));
  if (matches.length === 0) return { allowed: true, rule: null };
  const best = matches.reduce((a, b) => (b.len > a.len || (b.len === a.len && b.type === 'allow') ? b : a));
  return { allowed: best.type === 'allow', rule: `${best.type}: ${best.pattern}` };
};

// ---- union area of axis-aligned boxes on a coarse grid (pure) ----
// boxes: [{x,y,w,h}] in CSS px; region: {width,height}; cell: grid cell size in px.
// Returns share of region cells whose centre lies in [x, x+w) x [y, y+h) of at least one box.
export const boxUnionShare = (boxes, region, cell = 4) => {
  const cols = Math.ceil(region.width / cell);
  const rows = Math.ceil(region.height / cell);
  if (cols <= 0 || rows <= 0) return null;
  const covered = boxes.reduce((grid, b) => {
    const c0 = Math.max(0, Math.ceil((b.x - cell / 2) / cell));
    const c1 = Math.min(cols - 1, Math.ceil((b.x + b.w - cell / 2) / cell) - 1);
    const r0 = Math.max(0, Math.ceil((b.y - cell / 2) / cell));
    const r1 = Math.min(rows - 1, Math.ceil((b.y + b.h - cell / 2) / cell) - 1);
    for (let r = r0; r <= r1; r += 1) grid.fill(1, r * cols + c0, r * cols + c1 + 1); // local buffer only
    return grid;
  }, new Uint8Array(cols * rows));
  const n = covered.reduce((s, v) => s + v, 0);
  return n / (cols * rows);
};
