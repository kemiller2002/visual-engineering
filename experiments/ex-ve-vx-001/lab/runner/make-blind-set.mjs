#!/usr/bin/env node
// Packages captures for blind evaluation: anonymous directories for evaluators, the key elsewhere.
import { copyFile, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { planBlindSet, BLIND_FILES } from './lib/blind.mjs';

const here = dirname(fileURLToPath(import.meta.url));

const USAGE = `Usage: node experiments/ex-ve-vx-001/lab/runner/make-blind-set.mjs --seed <seed> --out <evaluator-dir> --key <key-file> [options]

  --seed <seed>       required; any string. Same seed + same variant set => same ids, pairs and sides.
  --out <dir>         required; evaluator directory (recreated). Contains only <ID>/ image folders, pairs.json, README.txt.
  --key <file>        required; where the ID -> variant key is written. Must NOT be inside --out.
  --captures <dir>    capture root (default: <lab>/captures)
  --brief <name>      restrict to a brief (repeatable)
  --help
`;

const parse = (argv) => {
  const step = (acc, i) => {
    if (i >= argv.length) return acc;
    if (argv[i] === '--help') return step({ ...acc, help: true }, i + 1);
    const key = argv[i].replace(/^--/, '');
    if (!['seed', 'out', 'key', 'captures', 'brief'].includes(key) || i + 1 >= argv.length) return { ...acc, error: `Unknown or incomplete option: ${argv[i]}` };
    return step({ ...acc, [key]: key === 'brief' ? [...(acc.brief ?? []), argv[i + 1]] : argv[i + 1] }, i + 2);
  };
  return step({}, 0);
};

export const isInside = (child, parent) => {
  const rel = relative(resolve(parent), resolve(child));
  return rel === '' || (!rel.startsWith('..') && !rel.startsWith(sep) && !/^[A-Za-z]:/.test(rel));
};

const dirs = async (path) => (await readdir(path, { withFileTypes: true }).catch(() => []))
  .filter((e) => e.isDirectory()).map((e) => e.name).sort();

const exists = (path) => stat(path).then(() => true).catch(() => false);

/** Variants that have every required capture. */
export const discoverCaptured = async (capturesDir, briefFilter) => {
  const briefs = (await dirs(capturesDir)).filter((b) => !briefFilter || briefFilter.includes(b));
  const nested = await Promise.all(briefs.map(async (brief) => {
    const variants = await dirs(join(capturesDir, brief));
    const complete = await Promise.all(variants.map(async (variant) =>
      (await Promise.all(BLIND_FILES.map((f) => exists(join(capturesDir, brief, variant, f))))).every(Boolean) ? { brief, variant } : null));
    return complete.filter(Boolean);
  }));
  return nested.flat();
};

/** Builds the evaluator directory and the separate key. Returns the plan. */
export const makeBlindSet = async ({ seed, out, key, captures, brief }) => {
  const outDir = resolve(out);
  const keyPath = resolve(key);
  const capturesDir = resolve(captures);
  if (isInside(keyPath, outDir)) throw new Error('Refusing: the key file must not be inside the evaluator directory.');
  if (isInside(outDir, capturesDir) || isInside(capturesDir, outDir)) throw new Error('Refusing: the evaluator directory must be separate from the captures directory (capture paths name the variants).');
  const variants = await discoverCaptured(capturesDir, brief);
  if (variants.length === 0) throw new Error(`No complete capture sets (${BLIND_FILES.join(', ')}) under ${capturesDir}.`);
  const plan = planBlindSet({ seed, variants });
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await Promise.all(plan.assignments.map(async (a) => {
    await mkdir(join(outDir, a.id), { recursive: true });
    await Promise.all(BLIND_FILES.map((f) => copyFile(join(capturesDir, a.brief, a.variant, f), join(outDir, a.id, f))));
  }));
  const briefs = [...new Set(plan.assignments.map((a) => a.brief))];
  await writeFile(join(outDir, 'pairs.json'), `${JSON.stringify({
    schemaVersion: 1, experiment: 'EX-VE-VX-001', seed: plan.seed,
    files: BLIND_FILES,
    stimuli: briefs.map((b) => ({ brief: b, ids: plan.assignments.filter((a) => a.brief === b).map((a) => a.id).sort() })),
    pairs: plan.pairs,
  }, null, 2)}\n`);
  await writeFile(join(outDir, 'README.txt'), [
    'Blind evaluation set, EX-VE-VX-001.',
    'Each folder is one stimulus under a random anonymous id. pairs.json lists every within-brief pair,',
    'in randomised order with randomised left/right position. Present pairs in the listed order and sides.',
    'The id-to-stimulus key is held separately and must not be consulted before judgements are recorded.',
    '',
  ].join('\n'));
  await mkdir(dirname(keyPath), { recursive: true });
  await writeFile(keyPath, `${JSON.stringify({
    schemaVersion: 1, experiment: 'EX-VE-VX-001', seed: plan.seed,
    warning: 'SECRET UNTIL JUDGEMENTS ARE RECORDED. Do not place in, or share with, the evaluator directory or evaluator context.',
    key: plan.assignments,
  }, null, 2)}\n`);
  return { plan, outDir, keyPath };
};

const main = async () => {
  const args = parse(process.argv.slice(2));
  if (args.help) { process.stdout.write(USAGE); return 0; }
  if (args.error || !args.seed || !args.out || !args.key) { process.stderr.write(`${args.error ?? 'Missing --seed, --out or --key.'}\n\n${USAGE}`); return 2; }
  const { plan, outDir, keyPath } = await makeBlindSet({ ...args, captures: args.captures ?? join(here, '..', 'captures') });
  process.stdout.write(`Blind set: ${plan.assignments.length} stimuli, ${plan.pairs.length} within-brief pairs\nEvaluator directory: ${outDir}\nKey (keep separate): ${keyPath}\n`);
  return 0;
};

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  process.exitCode = await main().catch((error) => { process.stderr.write(`${error.message}\n`); return 5; });
}
