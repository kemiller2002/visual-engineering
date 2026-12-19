// Integration tests: every gate must pass the good fixture and fail its bad fixture.
// Launches headless Chromium (pre-installed Playwright); takes a few minutes.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectVariant, describeVariant, discoverVariants, loadChromium, perfRun } from '../lib/collect.mjs';
import { evaluateGates, GATES } from '../lib/gates.mjs';

const fixturesLab = join(dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');
const NAMES = ['good', 'bad-contract', 'bad-content', 'bad-semantics', 'bad-contrast', 'bad-keyboard', 'bad-reflow', 'bad-text200', 'bad-reduced-motion', 'bad-performance', 'bad-motion-safety'];
const PERF = new Set(['good', 'bad-performance']);

const state = { browser: null, gates: {}, facts: {} };
const gateOf = (name, gate) => state.gates[name].find((g) => g.gate === gate);
const failedChecks = (name, gate) => gateOf(name, gate).details.filter((d) => d.status === 'fail').map((d) => d.check);

/** Runs tasks with bounded concurrency, preserving order. */
const pooled = async (items, limit, task) => {
  const results = new Array(items.length);
  const worker = async (cursor) => {
    for (let i = cursor.next(); i !== null; i = cursor.next()) results[i] = await task(items[i]);
  };
  const cursor = (() => { let n = 0; return { next: () => (n < items.length ? n++ : null) }; })();
  await Promise.all(Array.from({ length: limit }, () => worker(cursor)));
  return results;
};

before(async () => {
  const { chromium } = await loadChromium();
  state.browser = await chromium.launch({ headless: true });
  // Everything except performance runs three at a time; performance runs alone afterwards
  // so that timing budgets are not measured under self-inflicted load.
  const collected = await pooled(NAMES, 3, (name) => collectVariant(state.browser, describeVariant(fixturesLab, 'fixture', name), { perfRuns: 0 }));
  for (const [i, name] of NAMES.entries()) {
    const perfRuns = PERF.has(name) ? [await perfRun(state.browser, describeVariant(fixturesLab, 'fixture', name)), await perfRun(state.browser, describeVariant(fixturesLab, 'fixture', name))] : [];
    state.facts[name] = { ...collected[i].facts, perfRuns };
    state.gates[name] = evaluateGates(state.facts[name]);
    state.captures = state.captures ?? collected[0].captures;
  }
}, { timeout: 900_000 });

after(async () => { await state.browser?.close(); });

test('discovery finds every fixture', async () => {
  const found = (await discoverVariants(fixturesLab)).map((v) => v.variant).sort();
  assert.deepEqual(found, [...NAMES].sort());
});

test('good fixture passes all ten gates', () => {
  const statuses = Object.fromEntries(state.gates.good.map((g) => [g.gate, g.status]));
  assert.deepEqual(statuses, Object.fromEntries(GATES.map(([name]) => [name, 'pass'])));
});

test('good fixture yields the eight captures with the contracted dimensions', () => {
  const names = Object.keys(state.captures).sort();
  assert.deepEqual(names, ['desktop-fold.png', 'desktop-full.jpg', 'mobile-fold.png', 'mobile-full.jpg', 'reduced-motion-fold.png', 'reduced-motion-full.jpg', 'text-200-fold.png', 'text-200-full.jpg']);
  assert.equal(state.captures['desktop-fold.png'].readUInt32BE(16), 1440);
  assert.equal(state.captures['desktop-fold.png'].readUInt32BE(20), 900);
  assert.equal(state.captures['mobile-fold.png'].readUInt32BE(16), 390);
  assert.equal(state.captures['mobile-fold.png'].readUInt32BE(20), 844);
});

const expectFail = (fixture, gate, expectedChecks) => test(`${gate} gate fails ${fixture} (and passes good)`, () => {
  assert.equal(gateOf('good', gate).status, 'pass');
  assert.equal(gateOf(fixture, gate).status, 'fail');
  const failed = failedChecks(fixture, gate);
  expectedChecks.forEach((c) => assert.ok(failed.includes(c), `expected check "${c}" to fail; failed checks: ${failed.join(', ')}`));
});

expectFail('bad-contract', 'contract', ['zero-network-requests', 'single-file-no-external-references', 'no-evaluation-leak']);
expectFail('bad-content', 'content-parity', ['all-content-strings-present', 'required-anchor-ids', 'primary-cta-single-family-same-label', 'in-page-links-resolve']);
expectFail('bad-semantics', 'semantics', ['exactly-one-h1', 'heading-order-no-skipped-levels', 'lang-attribute', 'graphics-named-or-hidden', 'controls-have-accessible-names-dom', 'controls-and-images-have-names-ax-tree']);
expectFail('bad-contrast', 'contrast', ['text-contrast-desktop', 'text-contrast-mobile']);
expectFail('bad-keyboard', 'keyboard', ['all-interactive-elements-reachable', 'focus-indicator-visible', 'skip-link-is-first-stop']);
expectFail('bad-reflow', 'reflow-390', ['no-horizontal-document-overflow', 'no-text-clipped-by-overflow']);
expectFail('bad-text200', 'text-200', ['root-font-200@1440:no-clipped-text', 'root-font-200@1440:no-overlapping-text']);
expectFail('bad-reduced-motion', 'reduced-motion', ['no-long-running-animation-under-reduced-motion', 'rendering-is-static-under-reduced-motion', 'content-visible-after-scroll-under-reduced-motion', 'js-disabled:content-visible']);
expectFail('bad-performance', 'performance', ['dom-node-count', 'cumulative-layout-shift', 'long-tasks-during-scroll']);
expectFail('bad-motion-safety', 'motion-safety', ['no-flashing-above-3-per-second', 'no-autoplay-motion-beyond-5s-without-pause']);

test('network requests are blocked and recorded, not silently allowed', () => {
  const requests = state.facts['bad-contract'].requests;
  assert.ok(requests.some((r) => r.url.includes('fonts.example.invalid') && r.resourceType === 'stylesheet'));
  assert.ok(requests.some((r) => r.url.includes('images.example.invalid') && r.resourceType === 'image'));
  assert.equal(state.facts.good.requests.length, 0);
});

test('contrast offenders carry selector, ratio and method; gradient case is pixel-sampled', () => {
  const offenders = gateOf('bad-contrast', 'contrast').details.find((d) => d.check === 'text-contrast-desktop').items;
  const computed = offenders.find((o) => o.selector.includes('method-copy'));
  assert.equal(computed.method, 'computed');
  assert.ok(Math.abs(computed.ratio - 2.81) < 0.05, `#9a9a9a on #fff should be about 2.81, got ${computed.ratio}`);
  const sampled = offenders.find((o) => o.selector.includes('wash'));
  assert.match(sampled.method, /pixel-sampled/);
  assert.ok(sampled.ratio < 4.5);
});

test('bad fixtures do not trip unrelated gates (gate independence)', () => {
  // Intrinsic couplings: the reduced-motion gate repeats content presence with JS disabled; the semantics
  // gate also requires a working skip link; a 900 px wide block overflows the 720 px zoom-equivalent layout too.
  const allowedExtra = { 'bad-content': ['reduced-motion'], 'bad-keyboard': ['semantics'], 'bad-reflow': ['text-200'] };
  NAMES.filter((n) => n !== 'good').forEach((name) => {
    const own = { 'bad-text200': 'text-200', 'bad-reflow': 'reflow-390' }[name] ?? name.replace('bad-', '').replace('content', 'content-parity');
    const failed = state.gates[name].filter((g) => g.status === 'fail').map((g) => g.gate);
    const unexpected = failed.filter((g) => g !== own && !(allowedExtra[name] ?? []).includes(g));
    assert.deepEqual(unexpected, [], `${name} unexpectedly failed: ${unexpected.join(', ')}`);
  });
});
