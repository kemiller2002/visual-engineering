import test from 'node:test';
import assert from 'node:assert/strict';
import { normaliseText, matchTier, interpretContent, imageDimensions, shuffle, hashSeed, median, percentile } from '../lib/util.mjs';
import { classifyNode, measureNodeContrast, textOverlaps, undersizedTargets, headingSkips, findLeaks, flashRate, offendingReducedAnimations, styleChanged, unseenStrings, evaluateGates } from '../lib/gates.mjs';
import { foldSweep } from '../lib/collect.mjs';
import { parseArgs } from '../run-lab.mjs';

const node = (over = {}) => ({
  index: 0, text: 'Sample', fullText: 'Sample', selector: 'p', fontSize: 16, fontWeight: 400, fg: [119, 119, 119, 1], effOpacity: 1, sweepOpacity: 1,
  notRendered: false, closedDetails: false, srOnly: false, offscreen: false, visibilityHidden: false, clipped: null, ariaHidden: false, gradientText: false,
  bg: { layers: [[255, 255, 255, 1]], resolved: true, reason: 'opaque' }, pixels: { p5: [255, 255, 255], p95: [255, 255, 255] },
  rects: [{ x: 0, y: 0, w: 100, h: 20 }], ...over,
});

test('text matching tiers', () => {
  assert.equal(matchTier('  The  quick\n brown fox ', 'The quick brown'), 'exact');
  assert.equal(matchTier("Custodians' rule", 'Custodians’ rule'), 'typography-folded');
  assert.equal(matchTier('Tide<b>water</b>'.replace(/<\/?b>/g, ' '), 'Tidewater'), 'whitespace-insensitive');
  assert.equal(matchTier('something else', 'Tidewater'), null);
  assert.equal(normaliseText('a\u00a0b'), 'a b');
});

test('interpretContent uses texts[], anchor_id keys and cta.label', () => {
  const c = interpretContent({ brief: 'x', nav: [{ label: 'A', anchor_id: 'a' }], cta: { label: 'Go', anchor_id: 'go' }, texts: ['A', 'Go', 'A'], items: [{ id: 'i1', title: 'T' }] });
  assert.deepEqual(c.texts, ['A', 'Go']);
  assert.deepEqual(c.anchors, ['a', 'go']);
  assert.deepEqual(c.itemIds, ['i1']);
  assert.equal(c.ctaLabel, 'Go');
  const fallback = interpretContent({ brief: 'x', nav: [{ label: 'A', anchor_id: 'a' }], copy: { lede: 'Hello' } });
  assert.deepEqual(fallback.texts, ['A', 'Hello']);
});

test('image header parsing', () => {
  const png = Buffer.concat([Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex'), Buffer.from('000005a000000384', 'hex'), Buffer.alloc(8)]);
  assert.deepEqual(imageDimensions(png), { format: 'png', width: 1440, height: 900 });
  const jpeg = Buffer.from('ffd8ffe000104a46494600010100000100010000ffc000110803840186030111000211010311010000', 'hex');
  assert.deepEqual(imageDimensions(jpeg), { format: 'jpeg', width: 390, height: 900 });
  assert.equal(imageDimensions(Buffer.from('hello')), null);
});

test('seeded shuffle is deterministic and a permutation', () => {
  const items = [1, 2, 3, 4, 5, 6, 7];
  const [a] = shuffle(items, hashSeed('s'));
  const [b] = shuffle(items, hashSeed('s'));
  const [c] = shuffle(items, hashSeed('t'));
  assert.deepEqual(a, b);
  assert.deepEqual([...a].sort(), items);
  assert.notDeepEqual(a, c);
  assert.deepEqual(items, [1, 2, 3, 4, 5, 6, 7]);
});

test('median and percentile', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([1, 2, 3, 4]), 2.5);
  assert.equal(median([]), null);
  assert.equal(percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 95), 10);
});

test('classifyNode', () => {
  assert.equal(classifyNode(node()), 'visible');
  assert.equal(classifyNode(node({ effOpacity: 0, sweepOpacity: 0 })), 'invisible-opacity');
  assert.equal(classifyNode(node({ effOpacity: 0, sweepOpacity: 1 })), 'visible');
  assert.equal(classifyNode(node({ notRendered: true })), 'not-rendered');
  assert.equal(classifyNode(node({ srOnly: true })), 'sr-only');
  assert.equal(classifyNode(node({ clipped: { full: true } })), 'fully-clipped');
  assert.equal(classifyNode(node({ fg: [0, 0, 0, 0] })), 'transparent-colour');
  assert.equal(classifyNode(node({ fg: [0, 0, 0, 0], gradientText: true })), 'visible');
});

test('measureNodeContrast: computed, pixel-sampled, skipped and not-evaluated paths', () => {
  const computed = measureNodeContrast(node());
  assert.equal(computed.method, 'computed');
  assert.equal(computed.ratio, 4.48);
  assert.equal(computed.outcome, 'fail');
  assert.equal(measureNodeContrast(node({ fontSize: 24 })).outcome, 'pass');
  const sampled = measureNodeContrast(node({ bg: { layers: [], resolved: false, reason: 'background-image on div' }, pixels: { p5: [0, 0, 0], p95: [138, 138, 138] } }));
  assert.equal(sampled.method, 'pixel-sampled');
  assert.equal(sampled.outcome, 'fail');
  assert.ok(sampled.ratio < 2);
  const disagree = measureNodeContrast(node({ fg: [0, 0, 0, 1], pixels: { p5: [20, 20, 20], p95: [30, 30, 30] } }));
  assert.match(disagree.method, /disagreed/);
  assert.equal(disagree.outcome, 'fail');
  assert.equal(measureNodeContrast(node({ ariaHidden: true })).outcome, 'skipped');
  assert.equal(measureNodeContrast(node({ gradientText: true })).outcome, 'not-evaluated');
  assert.equal(measureNodeContrast(node({ bg: { layers: [], resolved: false, reason: 'x' }, pixels: null })).outcome, 'not-evaluated');
  const faded = measureNodeContrast(node({ fg: [0, 0, 0, 1], effOpacity: 0.5, sweepOpacity: 0.5, bg: { layers: [], resolved: false, reason: 'opacity<1' } }));
  assert.equal(faded.method, 'pixel-sampled');
  assert.ok(Math.abs(faded.ratio - 3.98) < 0.03);
});

test('textOverlaps flags overlapping line boxes of different nodes only', () => {
  const a = node({ index: 1, selector: 'p.a', rects: [{ x: 0, y: 0, w: 200, h: 20 }] });
  const b = node({ index: 2, selector: 'p.b', rects: [{ x: 50, y: 4, w: 200, h: 20 }] });
  const c = node({ index: 3, selector: 'p.c', rects: [{ x: 0, y: 19, w: 200, h: 20 }] });
  assert.equal(textOverlaps([a, b]).length, 1);
  assert.equal(textOverlaps([a, c]).length, 0, 'adjacent lines touching by 1 px are not an overlap');
  assert.equal(textOverlaps([node({ rects: [{ x: 0, y: 0, w: 200, h: 20 }, { x: 0, y: 2, w: 200, h: 20 }] })]).length, 0);
});

test('undersizedTargets applies inline and spacing exceptions', () => {
  const t = (over) => ({ selector: 'a', name: 'x', x: 0, y: 0, w: 40, h: 40, inlineInText: false, offscreen: false, ...over });
  assert.equal(undersizedTargets([t({})]).violations.length, 0);
  assert.equal(undersizedTargets([t({ w: 16, h: 16 })]).violations.length, 0, 'isolated small target meets the spacing exception');
  assert.equal(undersizedTargets([t({ w: 16, h: 16 }), t({ x: 18, w: 16, h: 16 })]).violations.length, 2);
  assert.equal(undersizedTargets([t({ w: 16, h: 16, inlineInText: true }), t({ x: 18, w: 16, h: 16, inlineInText: true })]).violations.length, 0);
});

test('headingSkips', () => {
  const h = (level) => ({ level, text: `h${level}` });
  assert.equal(headingSkips([h(1), h(2), h(3), h(2), h(3)]).length, 0);
  assert.equal(headingSkips([h(1), h(3)]).length, 1);
  assert.equal(headingSkips([h(2), h(5), h(1), h(4)]).length, 2);
});

test('findLeaks ignores terms that are part of the fixed content', () => {
  assert.deepEqual(findLeaks('Welcome. Concept-led design, v3', { level: 'concept-led', variant: 'v3-concept-a' }, 'v3-concept-a', []), ['concept-led', 'v3']);
  assert.deepEqual(findLeaks('An ambitious plan', {}, 'v4-concept-b', ['An ambitious plan']), []);
  assert.deepEqual(findLeaks('Nothing to see', { level: 'ambitious' }, 'v4-concept-b', []), []);
  assert.deepEqual(findLeaks('invariant quantities', {}, 'v1-baseline', []), [], 'substring of a longer word is not a leak');
});

test('flashRate heuristic', () => {
  const a = (over) => ({ iterations: 'infinite', durationMs: 200, direction: 'normal', properties: ['opacity'], opacityRange: 1, ...over });
  assert.equal(flashRate(a({})), 5);
  assert.equal(flashRate(a({ direction: 'alternate' })), 2.5);
  assert.equal(flashRate(a({ iterations: 2 })), 0);
  assert.equal(flashRate(a({ properties: ['transform'], opacityRange: null })), 0);
  assert.equal(flashRate(a({ opacityRange: 0.05 })), 0);
  assert.equal(flashRate(a({ durationMs: 2000 })), 0.5);
});

test('offendingReducedAnimations', () => {
  const a = (over) => ({ playState: 'running', scrollDriven: false, targetHidden: false, iterations: 1, durationMs: 150, properties: ['opacity'], selector: 'x', name: 'n', kind: 'CSSAnimation', ...over });
  assert.equal(offendingReducedAnimations([a({})]).length, 0);
  assert.equal(offendingReducedAnimations([a({ iterations: 'infinite' })]).length, 1);
  assert.equal(offendingReducedAnimations([a({ durationMs: 800 })]).length, 1);
  assert.equal(offendingReducedAnimations([a({ durationMs: 300, properties: ['transform'] })]).length, 1);
  assert.equal(offendingReducedAnimations([a({ durationMs: 300, properties: ['opacity', 'color'] })]).length, 0);
  assert.equal(offendingReducedAnimations([a({ iterations: 'infinite', scrollDriven: true })]).length, 0);
  assert.equal(offendingReducedAnimations([a({ iterations: 'infinite', playState: 'finished' })]).length, 0);
});

test('styleChanged lists differing indicator properties', () => {
  assert.deepEqual(styleChanged({ outlineStyle: 'solid', color: 'a' }, { outlineStyle: 'none', color: 'a' }), ['outlineStyle']);
  assert.deepEqual(styleChanged({ outlineStyle: 'none' }, { outlineStyle: 'none' }), []);
});

test('unseenStrings separates hidden from assistive-only strings', () => {
  const state = {
    nodes: [node({ fullText: 'Visible words' }), node({ fullText: 'Faded words', effOpacity: 0, sweepOpacity: 0 }), node({ fullText: 'Skip to content', offscreen: true })],
    attrText: ['Email address'],
  };
  const result = unseenStrings(['Visible words', 'Faded words', 'Skip to content', 'Email address'], state);
  assert.deepEqual(result.hidden, ['Faded words']);
  assert.deepEqual(result.assistiveOnly, ['Skip to content', 'Email address']);
});

test('foldSweep keeps the maximum opacity seen in view', () => {
  assert.deepEqual(foldSweep([[null, 0.2], [0, 1], [null, 0.5]]), [{ max: 0, seen: true }, { max: 1, seen: true }]);
  assert.deepEqual(foldSweep([[null], [null]]), [{ max: 0, seen: false }]);
});

test('a gate that throws is reported not-evaluated, never pass', () => {
  const gates = evaluateGates({});
  assert.equal(gates.length, 10);
  assert.ok(gates.every((g) => g.status === 'not-evaluated'));
  assert.ok(gates.every((g) => ['gate', 'status', 'measured', 'threshold', 'details', 'method', 'limits'].every((k) => k in g)));
});

test('parseArgs', () => {
  assert.deepEqual(parseArgs(['--brief', 'a', '--brief', 'b', '--no-captures', '--perf-runs', '2']).options, { brief: ['a', 'b'], 'no-captures': true, 'perf-runs': '2' });
  assert.ok(parseArgs(['--nope']).error);
  assert.ok(parseArgs(['--lab']).error);
});
