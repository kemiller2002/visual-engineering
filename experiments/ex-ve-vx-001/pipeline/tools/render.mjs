#!/usr/bin/env node
// Render + self-check helper for EX-VE-VX-001 pipeline runs.
// Usage: node render.mjs <path/to/index.html> <out-dir> [path/to/content.json]
// Writes: desktop-fold.png, desktop-full.png, mobile-fold.png, mobile-full.png,
//         desktop-reduced-motion-fold.png, mobile-text200-fold.png, self-check.json
// The self-check is an aid for the creating agent. It is NOT the acceptance
// gate: gates are run independently by the lab runner.
// Functional style: pure helpers, const only, side effects at the edge (main).
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

// A bare ESM `import 'playwright'` does not resolve outside a project that
// depends on it; the pre-installed copy is reachable through require().
const require = createRequire(import.meta.url);
const loadChromium = () =>
  ['playwright', '/opt/node-tools/node_modules/playwright', 'playwright-core']
    .reduce((found, name) => {
      if (found) return found;
      try { return require(name).chromium; } catch { return null; }
    }, null);

const VIEWS = Object.freeze([
  { id: 'desktop', width: 1440, height: 900 },
  { id: 'mobile', width: 390, height: 844 },
]);
const FULL_PAGE_CAP = 12000;

const normalise = (s) => s.replace(/\s+/g, ' ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').trim();

const missingTexts = (pageText, texts) => {
  const hay = normalise(pageText);
  return texts.filter((t) => !hay.includes(normalise(t)));
};

const domFacts = () => {
  const q = (s) => Array.from(document.querySelectorAll(s));
  const doc = document.documentElement;
  return {
    lang: doc.getAttribute('lang'),
    title: document.title,
    h1_count: q('h1').length,
    landmarks: ['header', 'nav', 'main', 'footer'].reduce((a, t) => ({ ...a, [t]: q(t).length }), {}),
    ids: q('[id]').map((e) => e.id),
    anchor_hrefs: q('a[href^="#"]').map((e) => e.getAttribute('href').slice(1)),
    primary_cta: q('[data-cta="primary"]').map((e) => ({ tag: e.tagName.toLowerCase(), text: e.textContent.trim(), href: e.getAttribute('href') })),
    first_link_text: (q('a[href]')[0] || { textContent: '' }).textContent.trim(),
    scroll_width: doc.scrollWidth,
    client_width: doc.clientWidth,
    scroll_height: doc.scrollHeight,
    // textContent, not innerText: CSS text-transform must not hide a verbatim string.
    body_text: document.body.textContent,
    dom_nodes: q('*').length,
  };
};

const capture = async (browser, url, view, opts = {}) => {
  const context = await browser.newContext({
    viewport: { width: view.width, height: view.height },
    deviceScaleFactor: 1,
    reducedMotion: opts.reducedMotion ? 'reduce' : 'no-preference',
    javaScriptEnabled: opts.js !== false,
  });
  const page = await context.newPage();
  const requests = [];
  const consoleErrors = [];
  page.on('request', (r) => requests.push(r.url()));
  page.on('pageerror', (e) => consoleErrors.push(String(e.message)));
  await page.goto(url, { waitUntil: 'load' });
  if (opts.textScale) await page.addStyleTag({ content: `html{font-size:${opts.textScale}% !important}` });
  await page.waitForTimeout(600);
  const shots = await Promise.resolve(opts.shots || []).then((list) =>
    list.reduce(async (prev, s) => {
      const acc = await prev;
      const height = s.fullPage ? Math.min(await page.evaluate(() => document.documentElement.scrollHeight), FULL_PAGE_CAP) : view.height;
      await page.screenshot({ path: s.path, fullPage: false, clip: s.fullPage ? undefined : { x: 0, y: 0, width: view.width, height: view.height }, ...(s.fullPage ? { fullPage: true, clip: { x: 0, y: 0, width: view.width, height } } : {}) });
      return [...acc, { path: s.path, height }];
    }, Promise.resolve([])));
  const facts = await page.evaluate(domFacts);
  await context.close();
  return { facts, shots, requests, consoleErrors };
};

const selfCheck = ({ desktop, mobile, mobile200, noJs, content, fileUrl }) => {
  const external = [...desktop.requests, ...mobile.requests].filter((u) => u !== fileUrl && !u.startsWith('data:') && !u.startsWith('about:') && !u.startsWith(fileUrl + '#'));
  const f = desktop.facts;
  const navIds = content ? content.nav.map((n) => n.anchor_id) : [];
  const ctaId = content ? content.cta.anchor_id : null;
  const checks = [
    { id: 'no_network_requests', pass: external.length === 0, detail: external.slice(0, 10) },
    { id: 'one_h1', pass: f.h1_count === 1, detail: f.h1_count },
    { id: 'landmarks', pass: ['header', 'nav', 'main', 'footer'].every((t) => f.landmarks[t] >= 1), detail: f.landmarks },
    { id: 'lang_and_title', pass: Boolean(f.lang) && Boolean(f.title), detail: { lang: f.lang, title: f.title } },
    { id: 'skip_link_first', pass: /skip/i.test(f.first_link_text), detail: f.first_link_text },
    { id: 'primary_cta_exactly_one', pass: f.primary_cta.length === 1, detail: f.primary_cta },
    { id: 'no_horizontal_scroll_390', pass: mobile.facts.scroll_width <= mobile.facts.client_width, detail: { scroll: mobile.facts.scroll_width, client: mobile.facts.client_width } },
    { id: 'no_horizontal_scroll_390_text200', pass: mobile200.facts.scroll_width <= mobile200.facts.client_width, detail: { scroll: mobile200.facts.scroll_width, client: mobile200.facts.client_width } },
    { id: 'no_page_errors', pass: desktop.consoleErrors.length === 0, detail: desktop.consoleErrors.slice(0, 5) },
    ...(content ? [
      { id: 'all_texts_present', pass: missingTexts(f.body_text, content.texts).length === 0, detail: missingTexts(f.body_text, content.texts) },
      { id: 'all_texts_present_without_js', pass: missingTexts(noJs.facts.body_text, content.texts).length === 0, detail: missingTexts(noJs.facts.body_text, content.texts) },
      { id: 'nav_anchor_targets_exist', pass: navIds.every((id) => f.ids.includes(id) && f.anchor_hrefs.includes(id)), detail: navIds.filter((id) => !(f.ids.includes(id) && f.anchor_hrefs.includes(id))) },
      { id: 'cta_targets_anchor', pass: f.primary_cta.length === 1 && f.primary_cta[0].href === `#${ctaId}` && f.ids.includes(ctaId) && normalise(f.primary_cta[0].text) === normalise(content.cta.label), detail: { expected: `#${ctaId}`, label: content.cta.label, found: f.primary_cta } },
    ] : []),
  ];
  return {
    note: 'Creator self-check only. Not an acceptance gate. Contrast, keyboard focus visibility and reduced-motion behaviour are NOT checked here: inspect them yourself.',
    all_pass: checks.every((c) => c.pass),
    failed: checks.filter((c) => !c.pass).map((c) => c.id),
    checks,
    metrics: { dom_nodes: f.dom_nodes, desktop_page_height: f.scroll_height, mobile_page_height: mobile.facts.scroll_height },
  };
};

const main = async ([htmlArg, outArg, contentArg]) => {
  if (!htmlArg || !outArg) {
    console.error('usage: node render.mjs <index.html> <out-dir> [content.json]');
    process.exit(2);
  }
  const chromium = loadChromium();
  if (!chromium) { console.error('playwright not found'); process.exit(3); }
  const htmlPath = resolve(htmlArg);
  const out = resolve(outArg);
  await mkdir(out, { recursive: true });
  const content = contentArg ? JSON.parse(await readFile(resolve(contentArg), 'utf8')) : null;
  const fileUrl = pathToFileURL(htmlPath).href;
  const [desktopView, mobileView] = VIEWS;
  const browser = await chromium.launch();
  const browserVersion = browser.version();
  const desktop = await capture(browser, fileUrl, desktopView, { shots: [{ path: join(out, 'desktop-fold.png') }, { path: join(out, 'desktop-full.png'), fullPage: true }] });
  const mobile = await capture(browser, fileUrl, mobileView, { shots: [{ path: join(out, 'mobile-fold.png') }, { path: join(out, 'mobile-full.png'), fullPage: true }] });
  await capture(browser, fileUrl, desktopView, { reducedMotion: true, shots: [{ path: join(out, 'desktop-reduced-motion-fold.png') }] });
  const mobile200 = await capture(browser, fileUrl, mobileView, { textScale: 200, shots: [{ path: join(out, 'mobile-text200-fold.png') }] });
  const noJs = await capture(browser, fileUrl, desktopView, { js: false });
  await browser.close();
  const result = { ...selfCheck({ desktop, mobile, mobile200, noJs, content, fileUrl }), browser: `chromium ${browserVersion}`, html: htmlPath };
  await writeFile(join(out, 'self-check.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ out, all_pass: result.all_pass, failed: result.failed, metrics: result.metrics }, null, 2));
};

main(process.argv.slice(2));
