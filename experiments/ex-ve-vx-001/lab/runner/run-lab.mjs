#!/usr/bin/env node
// EX-VE-VX-001 laboratory runner: captures every variant in four states and runs the
// independent acceptance gates. See README.md in this directory.
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectVariant, discoverVariants, loadChromium, DEFAULTS } from './lib/collect.mjs';
import { evaluateGates, GATES } from './lib/gates.mjs';
import { sha256, imageDimensions } from './lib/util.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '../../../..');

const VARIANT_TIMEOUT_MS = 300_000;

const USAGE = `Usage: node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs [options]

  --lab <dir>          lab directory containing briefs/ (default: the lab this runner lives in)
  --results <dir>      where gates.json and capture-manifest.json go (default: <lab>/results)
  --captures <dir>     where captures go (default: <lab>/captures)
  --scratch <dir>      scroll-sequence screenshots and raw facts (default: $TMPDIR/ex-ve-vx-001-lab)
  --brief <name>       only this brief (repeatable)
  --variant <name>     only this variant directory name (repeatable)
  --perf-runs <n>      performance repetitions per variant (default ${DEFAULTS.perfRuns})
  --jpeg-quality <n>   full-page JPEG quality (default ${DEFAULTS.jpegQuality})
  --budget-mb <n>      capture size budget reported in the manifest (default 30)
  --no-captures        run gates without writing captures or the manifest
  --no-sharp           write Playwright's own PNG/JPEG bytes (larger) even if sharp is installed
  --fail-on-gate       exit 4 when any gate fails (default: exit 0; failures are results)
  --help

Exit codes: 0 completed, 2 usage error, 3 no variants found, 4 gate failure with --fail-on-gate, 5 runner error.
`;

/** Pure argv parser: returns { options } or { error }. */
export const parseArgs = (argv) => {
  const valueFlags = new Set(['--lab', '--results', '--captures', '--scratch', '--brief', '--variant', '--perf-runs', '--jpeg-quality', '--budget-mb']);
  const boolFlags = new Set(['--no-captures', '--no-sharp', '--fail-on-gate', '--help']);
  const step = (state, index) => {
    if (index >= argv.length || state.error) return state;
    const flag = argv[index];
    if (boolFlags.has(flag)) return step({ ...state, options: { ...state.options, [flag.slice(2)]: true } }, index + 1);
    if (valueFlags.has(flag) && index + 1 < argv.length) {
      const key = flag.slice(2);
      const value = argv[index + 1];
      const repeatable = key === 'brief' || key === 'variant';
      return step({ ...state, options: { ...state.options, [key]: repeatable ? [...(state.options[key] ?? []), value] : value } }, index + 2);
    }
    return { ...state, error: `Unknown or incomplete option: ${flag}` };
  };
  return step({ options: {} }, 0);
};

const writeJson = (path, value) => writeFile(path, `${JSON.stringify(value, null, 2)}\n`);

/** Optional encoder: sharp is used only if it is already installed (it is not a declared dependency). */
const loadSharp = () => import('sharp').then((m) => m.default).catch(() => null);

const isPng = (buffer) => buffer.length > 8 && buffer.readUInt32BE(0) === 0x89504e47;

/**
 * Size-bounding re-encode (pixel content preserved for PNG; JPEG encoded once from a lossless source).
 * Without sharp the Playwright bytes are written unchanged.
 */
const encodeCapture = async (sharp, name, buffer, jpegQuality) => {
  if (!sharp) return { buffer, encoder: 'playwright' };
  if (name.endsWith('.png')) {
    const smaller = await sharp(buffer).png({ compressionLevel: 9, effort: 10 }).toBuffer();
    return smaller.length < buffer.length ? { buffer: smaller, encoder: 'sharp png lossless recompress' } : { buffer, encoder: 'playwright' };
  }
  return isPng(buffer)
    ? { buffer: await sharp(buffer).jpeg({ quality: jpegQuality, mozjpeg: true }).toBuffer(), encoder: `sharp mozjpeg q${jpegQuality}` }
    : { buffer, encoder: `playwright jpeg q${jpegQuality}` };
};

const captureEntry = async (capturesDir, variant, name, rawBuffer, sharp, jpegQuality) => {
  const { buffer, encoder } = await encodeCapture(sharp, name, rawBuffer, jpegQuality);
  const path = join(capturesDir, variant.brief, variant.variant, name);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, buffer);
  const dims = imageDimensions(buffer) ?? {};
  const [state, kind] = [name.replace(/-(fold|full)\.\w+$/, ''), /-fold\./.test(name) ? 'above-fold' : 'full-page'];
  return { brief: variant.brief, variant: variant.variant, state, kind, path: relative(repoRoot, path), format: dims.format ?? null, width: dims.width ?? null, height: dims.height ?? null, bytes: buffer.length, sha256: sha256(buffer), encoder };
};

const summarise = (results) =>
  Object.fromEntries(GATES.map(([name]) => [name, results.reduce((acc, r) => {
    const status = r.gates.find((g) => g.gate === name)?.status ?? 'not-evaluated';
    return { ...acc, [status]: (acc[status] ?? 0) + 1 };
  }, {})]));

const statusLine = (result) =>
  `${`${result.brief}/${result.variant}`.padEnd(34)} ${result.gates.map((g) => `${g.gate}:${g.status === 'pass' ? 'ok' : g.status === 'fail' ? 'FAIL' : 'n/e'}`).join(' ')}`;

const main = async () => {
  const { options, error } = parseArgs(process.argv.slice(2));
  if (error) { process.stderr.write(`${error}\n\n${USAGE}`); return 2; }
  if (options.help) { process.stdout.write(USAGE); return 0; }
  const labDir = resolve(options.lab ?? join(here, '..'));
  const resultsDir = resolve(options.results ?? join(labDir, 'results'));
  const capturesDir = resolve(options.captures ?? join(labDir, 'captures'));
  const scratchDir = resolve(options.scratch ?? join(process.env.TMPDIR ?? '/tmp', 'ex-ve-vx-001-lab'));
  const writeCaptures = !options['no-captures'];
  const budgetMb = Number(options['budget-mb'] ?? 30);
  const sharp = writeCaptures && !options['no-sharp'] ? await loadSharp() : null;
  const overrides = {
    perfRuns: Number(options['perf-runs'] ?? DEFAULTS.perfRuns),
    jpegQuality: Number(options['jpeg-quality'] ?? DEFAULTS.jpegQuality),
  };
  const collectOptions = { ...overrides, fullPageSource: sharp ? 'png' : 'jpeg' };
  const all = await discoverVariants(labDir);
  const selected = all
    .filter((v) => !options.brief || options.brief.includes(v.brief))
    .filter((v) => !options.variant || options.variant.includes(v.variant));
  if (selected.length === 0) { process.stderr.write(`No variants found under ${join(labDir, 'briefs')} (after filters).\n`); return 3; }

  const { name: driver, chromium } = await loadChromium();
  const driverVersion = await readFile(join(repoRoot, 'node_modules', driver, 'package.json'), 'utf8').then((t) => JSON.parse(t).version).catch(() => 'unknown');
  const browser = await chromium.launch({ headless: true });
  const startedAt = new Date().toISOString();
  const results = [];
  const manifest = [];
  try {
    await mkdir(resultsDir, { recursive: true });
    await mkdir(scratchDir, { recursive: true });
    for (const variant of selected) {
      const t0 = Date.now();
      try {
        const timeout = new Promise((_, reject) => { setTimeout(() => reject(new Error(`Variant timed out after ${VARIANT_TIMEOUT_MS} ms`)), VARIANT_TIMEOUT_MS).unref(); });
        const { captures, scrollShots, facts } = await Promise.race([collectVariant(browser, variant, collectOptions), timeout]);
        const gates = evaluateGates(facts);
        if (writeCaptures) {
          await rm(join(capturesDir, variant.brief, variant.variant), { recursive: true, force: true });
          for (const [name, buffer] of Object.entries(captures)) manifest.push(await captureEntry(capturesDir, variant, name, buffer, sharp, overrides.jpegQuality));
        }
        const scratchVariant = join(scratchDir, variant.brief, variant.variant);
        await mkdir(scratchVariant, { recursive: true });
        await Promise.all(scrollShots.map((s) => writeFile(join(scratchVariant, `desktop-scroll-${String(s.pct).padStart(3, '0')}.jpg`), s.buffer)));
        await writeJson(join(scratchVariant, 'facts.json'), facts);
        results.push({
          brief: variant.brief, variant: variant.variant, source: relative(repoRoot, variant.htmlPath),
          sourceSha256: sha256(await readFile(variant.htmlPath)), declaredLevel: facts.variantJson?.level ?? null,
          overall: gates.some((g) => g.status === 'fail') ? 'fail' : gates.every((g) => g.status === 'pass') ? 'pass' : 'incomplete',
          failedGates: gates.filter((g) => g.status === 'fail').map((g) => g.gate),
          fullPage: facts.fullPage, durationMs: Date.now() - t0, gates,
        });
      } catch (runError) {
        results.push({
          brief: variant.brief, variant: variant.variant, source: relative(repoRoot, variant.htmlPath), overall: 'runner-error',
          failedGates: [], error: String(runError.stack ?? runError).slice(0, 1500), durationMs: Date.now() - t0,
          gates: GATES.map(([name]) => ({ gate: name, status: 'not-evaluated', measured: null, threshold: null, details: [], method: 'n/a', limits: 'Runner error before evaluation; see error.' })),
        });
      }
      process.stdout.write(`${statusLine(results[results.length - 1])}\n`);
    }
    const tooling = {
      runner: 'experiments/ex-ve-vx-001/lab/runner/run-lab.mjs', node: process.version, driver, driverVersion,
      captureEncoder: sharp ? 'sharp (optional, found in node_modules): lossless PNG recompression; mozjpeg from lossless source' : 'playwright built-in encoders',
      browser: 'chromium', browserVersion: browser.version(), headless: true, platform: `${process.platform} ${process.arch}`,
    };
    const totalBytes = manifest.reduce((a, c) => a + c.bytes, 0);
    const report = {
      schemaVersion: 1, experiment: 'EX-VE-VX-001', generatedAt: new Date().toISOString(), startedAt, tooling,
      states: { desktop: DEFAULTS.desktop, mobile: DEFAULTS.mobile, 'reduced-motion': DEFAULTS.desktop, 'text-200': DEFAULTS.desktop, deviceScaleFactor: 1, fullPageCapPx: DEFAULTS.fullPageCapPx, settleMs: DEFAULTS.settleMs, perfRuns: overrides.perfRuns },
      disclaimer: 'Automated gates on lab stimuli. A pass does not establish WCAG conformance, usability, or any experience of disabled users; manual review is outstanding. Performance figures are file:// headless lab numbers, not field data.',
      summary: { variants: results.length, overall: results.reduce((acc, r) => ({ ...acc, [r.overall]: (acc[r.overall] ?? 0) + 1 }), {}), byGate: summarise(results) },
      results,
    };
    const partial = Boolean(options.brief || options.variant);
    const suffix = partial && !options.results ? '.partial' : '';
    await writeJson(join(resultsDir, `gates${suffix}.json`), report);
    if (writeCaptures) {
      await writeJson(join(resultsDir, `capture-manifest${suffix}.json`), {
        schemaVersion: 1, experiment: 'EX-VE-VX-001', generatedAt: report.generatedAt, tooling,
        note: 'Captures are screenshots of original lab stimuli. Above-fold: PNG (lossless). Full-page: JPEG, height capped (see fullPageCapPx). Byte hashes are of the files as written; PNG/JPEG encoding is not guaranteed bit-stable across browser versions.',
        fullPageCapPx: DEFAULTS.fullPageCapPx, jpegQuality: overrides.jpegQuality,
        totals: { files: manifest.length, bytes: totalBytes, megabytes: Math.round((totalBytes / 1048576) * 100) / 100, budgetMegabytes: budgetMb, withinBudget: totalBytes <= budgetMb * 1048576 },
        captures: manifest,
      });
    }
    process.stdout.write(`\n${results.length} variant(s). Overall: ${JSON.stringify(report.summary.overall)}\n`);
    process.stdout.write(`Results: ${relative(process.cwd(), join(resultsDir, `gates${suffix}.json`))}\n`);
    if (writeCaptures) process.stdout.write(`Captures: ${manifest.length} files, ${(totalBytes / 1048576).toFixed(2)} MB (budget ${budgetMb} MB${totalBytes > budgetMb * 1048576 ? ' EXCEEDED' : ''})\n`);
    process.stdout.write(`Scratch (scroll sequence, raw facts): ${scratchDir}\n`);
    const anyFail = results.some((r) => r.overall === 'fail');
    const anyError = results.some((r) => r.overall === 'runner-error');
    return anyError ? 5 : anyFail && options['fail-on-gate'] ? 4 : 0;
  } finally {
    await browser.close();
  }
};

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  // A closed pipe (e.g. `| head`) must not crash the run after results are written.
  process.stdout.on('error', (error) => { if (error.code !== 'EPIPE') throw error; });
  process.exitCode = await main().catch((error) => { process.stderr.write(`${error.stack ?? error}\n`); return 5; });
}
