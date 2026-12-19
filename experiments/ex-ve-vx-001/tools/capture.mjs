#!/usr/bin/env node
// Capture tool (protocol v0.1 §5). Side effects (browser, network, files) are isolated in
// `main` and the `capture*` functions; everything else is pure and lives in lib/.
//
// Usage: node capture.mjs --list <sites.json> --out <dir> [--run <label>] [--only <site_id,...>]
//   sites.json: [{ "site_id": "VXS-XXXXXX", "url": "https://..." }, ...]
// Third-party screenshots must be written OUTSIDE the repository (pass a scratch --out).
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { sha256Hex, parseRobots, robotsAllows } from './lib/ids.mjs';
import { collectDomStats } from './lib/dom-stats.mjs';
import { deriveDomFeatures } from './lib/dom-derive.mjs';

const require = createRequire(import.meta.url);
const loadChromium = () => {
  try { return require('playwright').chromium; } catch { return require('playwright-core').chromium; }
};

export const CONFIG = Object.freeze({
  navTimeoutMs: 45000,
  settleMs: 5000,
  stabilityGapMs: 3000,
  screenshotTimeoutMs: 30000,
  fullPageCapPx: 12000,
  maxBoxes: 6000,
  robotsAgentToken: 'vx-research-capture',
  states: Object.freeze([
    { viewport: 'desktop-1440x900', width: 1440, height: 900, mobile: false, state: 'default', reducedMotion: 'no-preference' },
    { viewport: 'desktop-1440x900', width: 1440, height: 900, mobile: false, state: 'reduced-motion', reducedMotion: 'reduce' },
    { viewport: 'mobile-390x844', width: 390, height: 844, mobile: true, state: 'default', reducedMotion: 'no-preference' },
  ]),
});

const parseArgs = (argv) =>
  argv.reduce((acc, a, i, arr) => (a.startsWith('--') ? { ...acc, [a.slice(2)]: arr[i + 1] } : acc), {});

const exists = (p) => access(p).then(() => true, () => false);

const mobileUserAgent = (version) =>
  `Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${version} Mobile Safari/537.36`;

// Classify a navigation error message into a short exclusion reason (pure).
export const classifyError = (message) => {
  const m = String(message);
  if (/Timeout/i.test(m)) return 'timeout';
  if (/ERR_TUNNEL_CONNECTION_FAILED|ERR_PROXY/i.test(m)) return 'proxy_refused_or_unreachable';
  if (/ERR_NAME_NOT_RESOLVED/i.test(m)) return 'dns_failure';
  if (/ERR_CERT|SSL/i.test(m)) return 'tls_error';
  if (/ERR_CONNECTION|ERR_EMPTY_RESPONSE|ERR_HTTP2/i.test(m)) return 'connection_error';
  if (/ERR_ABORTED/i.test(m)) return 'navigation_aborted';
  return 'other_error';
};

// Heuristic detection of anti-bot / verification interstitials served with HTTP 200 (pure).
// Only short pages are tested so that ordinary pages mentioning these words are not excluded.
const INTERSTITIAL_PATTERN = /request is being verified|verifying (you|your)|checking (if the site connection is secure|your browser)|just a moment|verify (you are|you're) (a )?human|are you a (human|robot)|captcha|access denied|attention required|unusual traffic|enable javascript and cookies|pardon our interruption|bot protection/i;
export const detectInterstitial = ({ text_chars_visible: chars, title_head: title = '', body_text_head: body = '' }) =>
  chars < 600 && INTERSTITIAL_PATTERN.test(`${title} ${body}`);

// Classify an HTTP status into ok / blocked / failed (pure).
export const classifyStatus = (status) => {
  if (status === null || status === undefined) return { status: 'failed', reason: 'no_response' };
  if (status >= 200 && status < 400) return { status: 'ok', reason: null };
  if ([401, 403, 407, 429, 451].includes(status)) return { status: 'blocked', reason: `http_${status}` };
  return { status: 'failed', reason: `http_${status}` };
};

const checkRobots = async (browser, url) => {
  const u = new URL(url);
  const context = await browser.newContext();
  try {
    const res = await context.request.get(`${u.origin}/robots.txt`, { timeout: 20000, maxRedirects: 3 });
    const status = res.status();
    const type = res.headers()['content-type'] || '';
    if (status >= 400 || !/text\/plain/i.test(type)) return { fetched: true, http_status: status, allowed: true, rule: null, note: 'no usable robots.txt (treated as allowed)' };
    const verdict = robotsAllows(parseRobots(await res.text()), CONFIG.robotsAgentToken, `${u.pathname}${u.search}`);
    return { fetched: true, http_status: status, ...verdict, note: null };
  } catch (e) {
    return { fetched: false, http_status: null, allowed: true, rule: null, note: `robots.txt fetch failed: ${classifyError(e.message)} (treated as allowed)` };
  } finally {
    await context.close();
  }
};

const captureState = async (browser, site, spec, dir, browserVersion) => {
  const capturedAt = new Date().toISOString();
  const base = { viewport: spec.viewport, state: spec.state, captured_at: capturedAt, browser: `chromium ${browserVersion} (headless)` };
  const context = await browser.newContext({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 1,
    isMobile: spec.mobile,
    hasTouch: spec.mobile,
    reducedMotion: spec.reducedMotion,
    locale: 'en-US',
    timezoneId: 'UTC',
    ...(spec.mobile ? { userAgent: mobileUserAgent(browserVersion) } : {}),
  });
  try {
    await context.addInitScript(() => {
      window.__vxContextTypes = [];
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function patched(type, ...rest) {
        window.__vxContextTypes.push(String(type));
        return original.call(this, type, ...rest);
      };
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    const net = { bytes: 0, requests: 0 };
    cdp.on('Network.loadingFinished', (e) => { net.bytes += e.encodedDataLength || 0; net.requests += 1; });
    const t0 = Date.now();
    const nav = await page.goto(site.url, { waitUntil: 'load', timeout: CONFIG.navTimeoutMs }).then(
      (response) => ({ response, error: null, loadReached: true }),
      (error) => ({ response: null, error, loadReached: false }),
    );
    const gotoMs = Date.now() - t0;
    // A load-event timeout on a page that did respond is kept (flagged), not discarded.
    const timedOutButRendered = nav.error && /Timeout/i.test(nav.error.message) && page.url() !== 'about:blank';
    if (nav.error && !timedOutButRendered) {
      return { ...base, status: 'failed', http_status: null, final_url: null, above_fold_sha256: null, full_page_sha256: null, full_page_height: null, height_capped: false, failure_reason: classifyError(nav.error.message), goto_ms: gotoMs };
    }
    const httpStatus = nav.response ? nav.response.status() : null;
    const cls = timedOutButRendered ? { status: 'ok', reason: null } : classifyStatus(httpStatus);
    if (cls.status !== 'ok') {
      return { ...base, status: cls.status, http_status: httpStatus, final_url: page.url(), above_fold_sha256: null, full_page_sha256: null, full_page_height: null, height_capped: false, failure_reason: cls.reason, goto_ms: gotoMs };
    }
    await page.waitForTimeout(CONFIG.settleMs);
    const raw = await page.evaluate(collectDomStats, { maxHeight: CONFIG.fullPageCapPx, maxBoxes: CONFIG.maxBoxes });
    if (detectInterstitial(raw)) {
      return { ...base, status: 'blocked', http_status: httpStatus, final_url: page.url(), above_fold_sha256: null, full_page_sha256: null, full_page_height: null, height_capped: false, failure_reason: 'anti_bot_interstitial', goto_ms: gotoMs };
    }
    const cappedHeight = Math.min(raw.page_height, CONFIG.fullPageCapPx);
    const stem = `${spec.viewport}--${spec.state}`;
    const foldPath = join(dir, `${stem}--fold.png`);
    const fullPath = join(dir, `${stem}--full.png`);
    // Stability probe: an in-memory fold screenshot, a fixed gap, then the recorded fold screenshot.
    const probe = await page.screenshot({ timeout: CONFIG.screenshotTimeoutMs, animations: 'allow' });
    await page.waitForTimeout(CONFIG.stabilityGapMs);
    const fold = await page.screenshot({ path: foldPath, timeout: CONFIG.screenshotTimeoutMs, animations: 'allow' });
    const full = await page
      .screenshot({ path: fullPath, fullPage: true, clip: { x: 0, y: 0, width: spec.width, height: cappedHeight }, timeout: CONFIG.screenshotTimeoutMs, animations: 'allow' })
      .catch((e) => ({ error: classifyError(e.message) }));
    const { text_boxes: textBoxes, image_boxes: imageBoxes, ...rawSlim } = raw;
    await writeFile(join(dir, `${stem}--boxes.json`), JSON.stringify({ text_boxes: textBoxes, image_boxes: imageBoxes }));
    return {
      ...base,
      status: 'ok',
      http_status: httpStatus,
      final_url: page.url(),
      above_fold_sha256: sha256Hex(fold),
      full_page_sha256: full.error ? null : sha256Hex(full),
      full_page_height: cappedHeight,
      height_capped: raw.page_height > CONFIG.fullPageCapPx,
      failure_reason: null,
      full_page_failure: full.error || null,
      load_event_reached: nav.loadReached,
      goto_ms: gotoMs,
      settle_ms: CONFIG.settleMs + CONFIG.stabilityGapMs,
      fold_stable_over_gap: sha256Hex(probe) === sha256Hex(fold),
      transfer_bytes_cdp: net.bytes,
      requests_finished_cdp: net.requests,
      files: { fold: foldPath, full: full.error ? null : fullPath },
      dom_raw: rawSlim,
      dom_features: { ...deriveDomFeatures(raw, cappedHeight), transfer_bytes_cdp: net.bytes, goto_ms: gotoMs, fold_stable_over_gap: sha256Hex(probe) === sha256Hex(fold) ? 1 : 0 },
    };
  } catch (e) {
    return { ...base, status: 'failed', http_status: null, final_url: null, above_fold_sha256: null, full_page_sha256: null, full_page_height: null, height_capped: false, failure_reason: `capture_exception:${classifyError(e.message)}`, detail: String(e.message).slice(0, 200) };
  } finally {
    await context.close().catch(() => {});
  }
};

const captureSite = async (browser, site, outDir, browserVersion) => {
  const dir = join(outDir, site.site_id);
  await mkdir(dir, { recursive: true });
  const robots = await checkRobots(browser, site.url);
  if (!robots.allowed) {
    return { site_id: site.site_id, url: site.url, robots, captures: CONFIG.states.map((s) => ({ viewport: s.viewport, state: s.state, captured_at: new Date().toISOString(), status: 'excluded', http_status: null, final_url: null, browser: `chromium ${browserVersion} (headless)`, above_fold_sha256: null, full_page_sha256: null, full_page_height: null, height_capped: false, failure_reason: `robots_disallow (${robots.rule})` })) };
  }
  const captures = await CONFIG.states.reduce(
    async (accP, spec) => {
      const acc = await accP;
      // If the first state is blocked/failed, do not load the site again (one refusal is an answer).
      if (acc.length > 0 && acc[0].status !== 'ok') return [...acc, { ...acc[0], viewport: spec.viewport, state: spec.state, failure_reason: `skipped_after_first_state_${acc[0].status}:${acc[0].failure_reason}` }];
      return [...acc, await captureState(browser, site, spec, dir, browserVersion)];
    },
    Promise.resolve([]),
  );
  return { site_id: site.site_id, url: site.url, robots, captures };
};

const main = async () => {
  const args = parseArgs(process.argv.slice(2));
  if (!args.list || !args.out) { console.error('usage: node capture.mjs --list sites.json --out <dir> [--run label] [--only id,id]'); process.exit(2); }
  const sites = JSON.parse(await readFile(args.list, 'utf8'));
  const only = args.only ? new Set(args.only.split(',')) : null;
  const outDir = join(args.out, args.run || 'run1');
  await mkdir(outDir, { recursive: true });
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await loadChromium().launch({ ...(proxy ? { proxy: { server: proxy } } : {}) });
  const version = browser.version();
  const todo = sites.filter((s) => !only || only.has(s.site_id));
  await todo.reduce(async (prev, site, i) => {
    await prev;
    const file = join(outDir, site.site_id, 'capture.json');
    if (await exists(file)) { console.log(`[${i + 1}/${todo.length}] ${site.site_id} cached`); return; }
    const t0 = Date.now();
    const result = await captureSite(browser, site, outDir, version).catch((e) => ({ site_id: site.site_id, url: site.url, robots: null, fatal: String(e.message).slice(0, 200), captures: [] }));
    await writeFile(file, JSON.stringify({ ...result, config: CONFIG, tool: 'capture.mjs v0.1' }, null, 1));
    console.log(`[${i + 1}/${todo.length}] ${site.site_id} ${site.url} -> ${result.captures.map((c) => c.status + (c.failure_reason ? `(${c.failure_reason})` : '')).join(', ')} ${Date.now() - t0}ms`);
  }, Promise.resolve());
  await browser.close();
};

if (import.meta.url === `file://${process.argv[1]}`) await main();
