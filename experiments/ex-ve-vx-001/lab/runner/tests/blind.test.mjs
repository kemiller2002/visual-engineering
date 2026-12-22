import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { planBlindSet, BLIND_FILES } from '../lib/blind.mjs';
import { makeBlindSet, isInside } from '../make-blind-set.mjs';

const variants = ['photography', 'occult', 'enterprise'].flatMap((brief) =>
  ['v1-baseline', 'v2-refined', 'v3-concept-a', 'v4-concept-b', 'v5-ablation-motion', 'v5-ablation-type'].map((variant) => ({ brief, variant })));

test('plan is deterministic for a seed and independent of input order', () => {
  const a = planBlindSet({ seed: 'alpha', variants });
  const b = planBlindSet({ seed: 'alpha', variants: [...variants].reverse() });
  assert.deepEqual(a, b);
});

test('different seeds give different ids and order', () => {
  const a = planBlindSet({ seed: 'alpha', variants });
  const c = planBlindSet({ seed: 'beta', variants });
  assert.notDeepEqual(a.assignments.map((x) => x.id), c.assignments.map((x) => x.id));
  assert.notDeepEqual(a.pairs, c.pairs);
});

test('ids are unique, anonymous and well-formed', () => {
  const plan = planBlindSet({ seed: 7, variants });
  const ids = plan.assignments.map((a) => a.id);
  assert.equal(new Set(ids).size, variants.length);
  assert.ok(ids.every((id) => /^S-[0-9A-F]{4}$/.test(id)));
});

test('pairs: all within-brief pairs once, never across briefs, sides randomised', () => {
  const plan = planBlindSet({ seed: 'alpha', variants });
  assert.equal(plan.pairs.length, 3 * 15);
  const briefOf = Object.fromEntries(plan.assignments.map((a) => [a.id, a.brief]));
  assert.ok(plan.pairs.every((p) => briefOf[p.left] === p.brief && briefOf[p.right] === p.brief && p.left !== p.right));
  assert.equal(new Set(plan.pairs.map((p) => [p.left, p.right].sort().join('|'))).size, 45);
  const sorted = [...plan.assignments].sort((x, y) => `${x.brief}/${x.variant}`.localeCompare(`${y.brief}/${y.variant}`)).map((a) => a.id);
  const firstListedOnLeft = plan.pairs.filter((p) => sorted.indexOf(p.left) < sorted.indexOf(p.right)).length;
  assert.ok(firstListedOnLeft > 5 && firstListedOnLeft < 40, `left/right not randomised: ${firstListedOnLeft}/45`);
  assert.notDeepEqual(plan.pairs.map((p) => p.brief), [...plan.pairs.map((p) => p.brief)].sort(), 'pair order interleaves briefs');
  assert.ok(!JSON.stringify(plan.pairs).match(/baseline|refined|concept|ablation/));
});

const listFiles = async (dir) => (await readdir(dir, { withFileTypes: true, recursive: true })).filter((e) => e.isFile()).map((e) => join(e.parentPath ?? e.path, e.name));

test('packaged evaluator directory does not contain the key or any variant name', async () => {
  const root = await mkdtemp(join(tmpdir(), 'blind-test-'));
  try {
    const captures = join(root, 'captures');
    const small = variants.filter((v) => v.brief !== 'enterprise');
    await Promise.all(small.map(async (v) => {
      await mkdir(join(captures, v.brief, v.variant), { recursive: true });
      await Promise.all(BLIND_FILES.map((f) => writeFile(join(captures, v.brief, v.variant, f), `fake image bytes ${f}`)));
    }));
    await mkdir(join(captures, 'occult', 'v9-incomplete'), { recursive: true });
    await writeFile(join(captures, 'occult', 'v9-incomplete', 'desktop-fold.png'), 'only one file');
    const out = join(root, 'evaluator');
    const key = join(root, 'secret', 'key.json');
    const { plan } = await makeBlindSet({ seed: 'alpha', out, key, captures });
    assert.equal(plan.assignments.length, small.length, 'incomplete capture sets are excluded');

    const files = await listFiles(out);
    assert.equal(files.length, small.length * BLIND_FILES.length + 2);
    assert.ok(!files.some((f) => f.endsWith('key.json')));
    const names = [...new Set(small.map((v) => v.variant))];
    const haystack = `${files.join('\n')}\n${(await Promise.all(files.map((f) => readFile(f, 'latin1')))).join('\n')}`;
    names.forEach((name) => assert.ok(!haystack.includes(name), `evaluator directory leaks "${name}"`));
    ['baseline', 'refined', 'concept', 'ablation', 'level'].forEach((term) => assert.ok(!haystack.toLowerCase().includes(term), `evaluator directory leaks "${term}"`));

    const keyJson = JSON.parse(await readFile(key, 'utf8'));
    assert.deepEqual(keyJson.key, plan.assignments);
    const pairs = JSON.parse(await readFile(join(out, 'pairs.json'), 'utf8'));
    assert.equal(pairs.pairs.length, 2 * 15);

    const again = await makeBlindSet({ seed: 'alpha', out: join(root, 'evaluator-2'), key: join(root, 'secret', 'key-2.json'), captures });
    assert.deepEqual(again.plan, plan);
    assert.equal(await readFile(join(root, 'evaluator-2', 'pairs.json'), 'utf8'), await readFile(join(out, 'pairs.json'), 'utf8'));

    await assert.rejects(makeBlindSet({ seed: 'alpha', out, key: join(out, 'key.json'), captures }), /must not be inside/);
    await assert.rejects(makeBlindSet({ seed: 'alpha', out, key: join(out, 'nested', 'deep', 'key.json'), captures }), /must not be inside/);
    await assert.rejects(makeBlindSet({ seed: 'alpha', out: join(captures, 'blind'), key, captures }), /separate from the captures/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('isInside', () => {
  assert.equal(isInside('/a/b/c.json', '/a/b'), true);
  assert.equal(isInside('/a/b', '/a/b'), true);
  assert.equal(isInside('/a/bc/key.json', '/a/b'), false);
  assert.equal(isInside('/a/key.json', '/a/b'), false);
});
