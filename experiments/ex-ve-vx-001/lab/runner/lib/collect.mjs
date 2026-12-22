// Playwright edge: loads one variant in several emulated states and returns plain "facts"
// (JSON-serialisable observations) plus capture buffers. No judgement happens here;
// gates.mjs turns facts into pass/fail.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import * as probes from './page-probes.mjs';

export const loadChromium = async () => {
  const tryImport = (name) => import(name).then((m) => ({ name, chromium: m.chromium ?? m.default?.chromium })).catch(() => null);
  const found = (await tryImport('playwright')) ?? (await tryImport('playwright-core'));
  if (!found?.chromium) throw new Error('Neither "playwright" nor "playwright-core" could be imported.');
  return found;
};

export const DEFAULTS = Object.freeze({
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
  zoomEquivalent: { width: 720, height: 450 },
  settleMs: 1500,
  fullPageCapPx: 12000,
  jpegQuality: 65,
  fullPageSource: 'jpeg', // 'png' lets the CLI encode the JPEG itself (mozjpeg via sharp, when available)
  perfRuns: 3,
  maxTabStops: 150,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const stripHash = (url) => url.split('#')[0];
const isInline = (url) => /^(data|blob|about|javascript):/i.test(url);

/** A context that aborts and records every request other than the variant document itself. */
const guardedContext = async (browser, variant, state, options, requests) => {
  const context = await browser.newContext({ deviceScaleFactor: 1, ...options });
  await context.route('**/*', (route) => {
    const request = route.request();
    const url = request.url();
    if (stripHash(url) === variant.url && request.resourceType() === 'document') return route.continue();
    if (isInline(url)) return route.continue();
    requests.push({ state, url: url.slice(0, 300), resourceType: request.resourceType(), method: request.method() });
    return route.abort('blockedbyclient');
  });
  const page = await context.newPage();
  page.on('websocket', (ws) => requests.push({ state, url: ws.url().slice(0, 300), resourceType: 'websocket', method: 'GET' }));
  const consoleErrors = [];
  page.on('pageerror', (error) => consoleErrors.push(String(error.message).slice(0, 200)));
  return { context, page, consoleErrors };
};

const open = async (ctx, variant, settleMs) => {
  await ctx.page.goto(variant.url, { waitUntil: 'load' });
  await sleep(settleMs);
  await ctx.page.evaluate(probes.installHelpers);
};

const foldShot = (page) => page.screenshot({ type: 'png', fullPage: false });

/** True when three above-fold screenshots at irregular intervals are byte-identical. */
const stableFold = async (page) => {
  const a = await foldShot(page);
  await sleep(370);
  const b = await foldShot(page);
  await sleep(530);
  const c = await foldShot(page);
  return a.equals(b) && b.equals(c);
};

const fullShot = async (page, { type, quality, cap, animations = 'allow' }) => {
  const size = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    height: Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight ?? 0),
  }));
  const height = Math.min(size.height, cap);
  const buffer = await page.screenshot({
    type, ...(type === 'jpeg' ? { quality } : {}), fullPage: true, animations,
    clip: { x: 0, y: 0, width: size.width, height },
  });
  return { buffer, pageHeight: size.height, capturedHeight: height, capped: size.height > cap };
};

/** Pure: folds per-stop opacity readings into per-node maxima. */
export const foldSweep = (readings) =>
  readings.reduce(
    (acc, reading) => reading.map((value, i) => ({
      max: value === null ? acc[i]?.max ?? 0 : Math.max(acc[i]?.max ?? 0, value),
      seen: (acc[i]?.seen ?? false) || value !== null,
    })),
    []);

const sweepAndProbe = async (page) => {
  const stops = await page.evaluate(probes.sweepStops);
  for (const y of stops) { await page.evaluate(probes.sweepScroll, { y }); await sleep(45); }
  await sleep(400);
  const readings = [];
  for (const y of stops) {
    await page.evaluate(probes.sweepScroll, { y });
    await sleep(35);
    readings.push(await page.evaluate(probes.sweepMeasure));
  }
  await page.evaluate(probes.sweepScroll, { y: 0 });
  await sleep(300);
  const folded = foldSweep(readings);
  const text = await page.evaluate(probes.probeText);
  return {
    ...text,
    sweepStops: stops.length,
    nodes: text.nodes.map((node, i) => ({ ...node, sweepOpacity: folded[i]?.max ?? null, seenInViewport: folded[i]?.seen ?? false })),
  };
};

const HIDE_TEXT_CSS = `
*, *::before, *::after { color: transparent !important; -webkit-text-fill-color: transparent !important;
  text-shadow: none !important; -webkit-text-stroke-color: transparent !important; caret-color: transparent !important;
  text-decoration-color: transparent !important; transition: none !important; }
svg text, svg tspan, svg textPath { fill: transparent !important; stroke: transparent !important; }
::placeholder, *::first-letter, *::first-line, *::marker { color: transparent !important; -webkit-text-fill-color: transparent !important; }`;

/** Samples the rendered background behind every text node (text made transparent for the shot). */
const pixelBackgrounds = async (page, helperPage, text, cap) => {
  const style = await page.addStyleTag({ content: HIDE_TEXT_CSS });
  const shot = await fullShot(page, { type: 'png', cap, animations: 'disabled' });
  await style.evaluate((el) => el.remove());
  const items = text.nodes.map((node) => ({
    // Sample the central 70 % of each line box so borders hugging the text do not dominate the sample.
    rects: node.rects
      .filter((r) => r.x >= 0 && r.y >= 0 && r.y + r.h <= shot.capturedHeight && r.x + r.w <= text.metrics.clientWidth + 1)
      .map((r) => ({ x: r.x + 1, y: r.y + r.h * 0.15, w: Math.max(1, r.w - 2), h: Math.max(1, r.h * 0.7) })),
  }));
  const samples = await helperPage.evaluate(probes.samplePixels, {
    dataUrl: `data:image/png;base64,${shot.buffer.toString('base64')}`, items, maxSamples: 3000,
  });
  return { ...text, nodes: text.nodes.map((node, i) => ({ ...node, pixels: samples[i] })) };
};

const scrollEvidence = async (page) => {
  const shots = [];
  for (const pct of [25, 50, 75, 100]) {
    await page.evaluate(probes.scrollToFraction, { fraction: pct / 100, stepPx: 240, pauseMs: 30 });
    shots.push({ pct, buffer: await page.screenshot({ type: 'jpeg', quality: 70 }) });
  }
  await page.evaluate(probes.sweepScroll, { y: 0 });
  await sleep(400);
  return shots;
};

const axNameless = async (page) => {
  try {
    const client = await page.context().newCDPSession(page);
    await client.send('Accessibility.enable');
    const { nodes } = await client.send('Accessibility.getFullAXTree');
    const roles = new Set(['link', 'button', 'textbox', 'searchbox', 'combobox', 'checkbox', 'radio', 'switch', 'slider', 'tab', 'menuitem', 'image', 'img']);
    const relevant = nodes.filter((n) => !n.ignored && roles.has(n.role?.value));
    const nameless = relevant.filter((n) => !String(n.name?.value ?? '').trim());
    const describe = async (node) => {
      try {
        const { object } = await client.send('DOM.resolveNode', { backendNodeId: node.backendDOMNodeId });
        const { result } = await client.send('Runtime.callFunctionOn', {
          objectId: object.objectId, returnByValue: true,
          functionDeclaration: 'function(){ return window.__lab ? window.__lab.selector(this) : this.outerHTML.slice(0, 120); }',
        });
        return { role: node.role.value, selector: result.value };
      } catch (error) { return { role: node.role.value, selector: '(unresolved)' }; }
    };
    const described = await Promise.all(nameless.map(describe));
    await client.detach();
    return { available: true, checked: relevant.length, nameless: described, roleCounts: relevant.reduce((acc, n) => ({ ...acc, [n.role.value]: (acc[n.role.value] ?? 0) + 1 }), {}) };
  } catch (error) {
    return { available: false, error: String(error.message).slice(0, 200), checked: 0, nameless: [] };
  }
};

/** Waits until window scroll position stops changing (pages with scroll-behavior: smooth). */
const scrollSettled = async (page, maxMs = 4000) => {
  const read = () => page.evaluate(() => Math.round(window.scrollY));
  const poll = async (previous, stableReads, elapsed) => {
    await sleep(80);
    const current = await read();
    const stable = current === previous ? stableReads + 1 : 0;
    return stable >= 4 || elapsed >= maxMs ? current : poll(current, stable, elapsed + 80);
  };
  return poll(await read(), 0, 0);
};

/** Tab through the document, recording each stop, its focused/unfocused style and pixel change. */
const keyboardWalk = async (page, maxStops) => {
  await page.evaluate(() => { window.scrollTo({ left: 0, top: 0, behavior: 'instant' }); document.activeElement?.blur?.(); });
  const candidates = await page.evaluate(probes.keyboardCandidates);
  const viewport = page.viewportSize();
  const stops = [];
  let wrapped = false;
  for (let i = 0; i < maxStops; i += 1) {
    await page.keyboard.press('Tab');
    await sleep(120);
    await scrollSettled(page);
    const active = await page.evaluate(probes.keyboardActive);
    if (active.kind === 'document') { wrapped = true; break; }
    if (stops.length > 0 && active.index >= 0 && active.index === stops[0].index) { wrapped = true; break; }
    const pad = 10;
    const clip = active.inViewport ? {
      x: Math.max(0, Math.floor(active.rect.x - pad)), y: Math.max(0, Math.floor(active.rect.y - pad)),
      width: Math.max(1, Math.min(viewport.width, Math.ceil(active.rect.x + active.rect.w + pad)) - Math.max(0, Math.floor(active.rect.x - pad))),
      height: Math.max(1, Math.min(viewport.height, Math.ceil(active.rect.y + active.rect.h + pad)) - Math.max(0, Math.floor(active.rect.y - pad))),
    } : null;
    const focusedShot = clip ? await page.screenshot({ type: 'png', clip, animations: 'disabled' }) : null;
    await page.evaluate(probes.keyboardBlur);
    await sleep(120);
    const unfocusedStyle = await page.evaluate(probes.keyboardUnfocusedStyle);
    const unfocusedShot = clip ? await page.screenshot({ type: 'png', clip, animations: 'disabled' }) : null;
    await page.evaluate(probes.keyboardRefocus);
    stops.push({
      ...active, unfocusedStyle,
      pixelChanged: focusedShot && unfocusedShot ? !focusedShot.equals(unfocusedShot) : null,
    });
  }
  // Skip-link activation: fresh focus state, first Tab, Enter, then one more Tab.
  await page.evaluate(() => { document.activeElement?.blur?.(); window.scrollTo({ left: 0, top: 0, behavior: 'instant' }); });
  await scrollSettled(page);
  const first = stops[0] ?? null;
  const targetId = first?.href?.startsWith('#') ? decodeURIComponent(first.href.slice(1)) : null;
  const skip = first && targetId && first.index === stops[0].index
    ? await (async () => {
      await page.reload({ waitUntil: 'load' });
      await page.evaluate(probes.installHelpers);
      await page.evaluate(probes.sweepScroll, { y: 0 });
      await page.keyboard.press('Tab');
      await sleep(120);
      await scrollSettled(page);
      const focused = await page.evaluate(probes.keyboardActive);
      await page.keyboard.press('Enter');
      await sleep(250);
      await scrollSettled(page);
      const afterEnter = await page.evaluate(probes.skipLinkOutcome, { targetId });
      await page.keyboard.press('Tab');
      await sleep(150);
      const afterTab = await page.evaluate(probes.skipLinkOutcome, { targetId });
      return { targetId, focusedSelector: focused.selector, visibleWhenFocused: Boolean(focused.inViewport), afterEnter, afterTab };
    })()
    : null;
  return { candidates, stops, wrapped, hitCap: !wrapped && stops.length >= maxStops, skip };
};

export const perfRun = async (browser, variant, config = DEFAULTS) => {
  const requests = [];
  const ctx = await guardedContext(browser, variant, 'perf', { viewport: config.desktop }, requests);
  await ctx.context.addInitScript(probes.installPerfObservers);
  await ctx.page.goto(variant.url, { waitUntil: 'load' });
  await sleep(1000);
  const atLoad = await ctx.page.evaluate(probes.perfRead);
  const scroll = await ctx.page.evaluate(probes.perfScroll, { pxPerFrame: 40, maxFrames: 900 });
  await sleep(300);
  const after = await ctx.page.evaluate(probes.perfRead);
  await ctx.context.close();
  const perf = after.perf ?? { lcp: [], shifts: [], longTasks: [] };
  const shifts = perf.shifts.filter((s) => !s.recentInput);
  const scrollTasks = perf.longTasks.filter((t) => t.t + t.d >= scroll.scrollStart && t.t <= scroll.scrollEnd);
  return {
    domContentLoadedMs: atLoad.domContentLoadedMs, loadMs: atLoad.loadMs, domNodes: atLoad.domNodes,
    lcpMs: perf.lcp.length ? perf.lcp[perf.lcp.length - 1].t : null,
    lcpObserved: perf.lcp.length > 0,
    clsLoad: (atLoad.perf?.shifts ?? []).filter((s) => !s.recentInput).reduce((a, s) => a + s.value, 0),
    clsTotal: shifts.reduce((a, s) => a + s.value, 0),
    longTasksLoad: perf.longTasks.filter((t) => t.t < scroll.scrollStart).map((t) => Math.round(t.d)),
    longTasksScroll: scrollTasks.map((t) => Math.round(t.d)),
    frameDeltas: scroll.deltas.map((d) => Math.round(d * 10) / 10),
    scrollCompleted: scroll.completed, scrollDistancePx: scroll.distancePx,
    unsupported: perf.unsupported ?? [],
  };
};

const staticScan = (html) => {
  const withoutComments = html.replace(/<!--[\s\S]*?-->/g, '');
  const attr = [...withoutComments.matchAll(/<(script|img|link|iframe|video|audio|source|object|embed|use|image)\b[^>]*?\s(?:src|href|xlink:href|data|srcset|poster)\s*=\s*["']?([^"'\s>]+)/gi)]
    .map((m) => ({ tag: m[1].toLowerCase(), ref: m[2] }))
    .filter((r) => !/^(data:|#)/i.test(r.ref));
  const cssUrls = [...withoutComments.matchAll(/url\(\s*["']?([^"')\s]+)/gi)].map((m) => m[1]).filter((u) => !/^(data:|#)/i.test(u));
  const imports = [...withoutComments.matchAll(/@import\s+[^;]+/gi)].map((m) => m[0].slice(0, 100));
  const scriptCalls = [...withoutComments.matchAll(/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b\s*\(/g)].map((m) => m[1]);
  return { externalRefs: attr, cssUrls, imports, scriptCalls: [...new Set(scriptCalls)] };
};

/** Collects every observation for one variant. `stages` narrows work for tests. */
export const collectVariant = async (browser, variant, overrides = {}) => {
  const config = { ...DEFAULTS, ...overrides };
  const requests = [];
  const html = await readFile(variant.htmlPath, 'utf8');
  const files = await readdir(variant.dir);
  const variantJson = await readFile(join(variant.dir, 'variant.json'), 'utf8').then(JSON.parse).catch(() => null);
  const content = await readFile(variant.contentPath, 'utf8').then(JSON.parse).catch(() => null);
  const helper = await browser.newContext();
  const helperPage = await helper.newPage();
  const captures = {};
  const closeAll = [];
  const state = async (name, options) => {
    const ctx = await guardedContext(browser, variant, name, options, requests);
    closeAll.push(ctx.context);
    return ctx;
  };

  // ---- desktop default -------------------------------------------------------
  const d = await state('desktop', { viewport: config.desktop });
  const loadStart = Date.now();
  await open(d, variant, config.settleMs);
  captures['desktop-fold.png'] = await foldShot(d.page);
  const animationsEarly = await d.page.evaluate(probes.probeAnimations);
  await sleep(Math.max(0, 5500 - (Date.now() - loadStart)));
  const lateStable = await stableFold(d.page);
  const animationsLate = await d.page.evaluate(probes.probeAnimations);
  const pauseControls = await d.page.evaluate(probes.probePauseControl);
  const scrollShots = await scrollEvidence(d.page);
  const animationsAfterScroll = await d.page.evaluate(probes.probeAnimations);
  const desktopFull = await fullShot(d.page, { type: config.fullPageSource, quality: config.jpegQuality, cap: config.fullPageCapPx });
  captures['desktop-full.jpg'] = desktopFull.buffer;
  const structure = await d.page.evaluate(probes.probeStructure);
  const ax = await axNameless(d.page);
  const desktopText = await pixelBackgrounds(d.page, helperPage, await sweepAndProbe(d.page), config.fullPageCapPx);
  const desktopTargets = await d.page.evaluate(probes.probeTargets);
  const keyboard = await keyboardWalk(d.page, config.maxTabStops);

  // ---- mobile ----------------------------------------------------------------
  const m = await state('mobile', { viewport: config.mobile, hasTouch: true });
  await open(m, variant, config.settleMs);
  captures['mobile-fold.png'] = await foldShot(m.page);
  const mobileSwept = await sweepAndProbe(m.page);
  const mobileFull = await fullShot(m.page, { type: config.fullPageSource, quality: config.jpegQuality, cap: config.fullPageCapPx });
  captures['mobile-full.jpg'] = mobileFull.buffer;
  const mobileText = await pixelBackgrounds(m.page, helperPage, mobileSwept, config.fullPageCapPx);
  const mobileTargets = await m.page.evaluate(probes.probeTargets);
  const mobileStructure = await m.page.evaluate(probes.probeStructure);

  // ---- desktop reduced motion --------------------------------------------------
  const r = await state('reduced-motion', { viewport: config.desktop, reducedMotion: 'reduce' });
  await open(r, variant, config.settleMs);
  captures['reduced-motion-fold.png'] = await foldShot(r.page);
  const reducedBeforeScroll = await r.page.evaluate(probes.probeText);
  await sleep(700);
  const reducedAnimations = await r.page.evaluate(probes.probeAnimations);
  const reducedStable = await stableFold(r.page);
  const reducedText = await sweepAndProbe(r.page);
  const reducedAnimationsAfterScroll = await r.page.evaluate(probes.probeAnimations);
  const reducedFull = await fullShot(r.page, { type: config.fullPageSource, quality: config.jpegQuality, cap: config.fullPageCapPx });
  captures['reduced-motion-full.jpg'] = reducedFull.buffer;

  // ---- desktop text 200 % (root font-size doubled) ----------------------------------
  const t = await state('text-200', { viewport: config.desktop });
  await open(t, variant, 300);
  const rootBefore = await t.page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  await t.page.addStyleTag({ content: `html{font-size:${rootBefore * 2}px !important}` });
  await sleep(config.settleMs);
  captures['text-200-fold.png'] = await foldShot(t.page);
  const text200 = await sweepAndProbe(t.page);
  const text200Full = await fullShot(t.page, { type: config.fullPageSource, quality: config.jpegQuality, cap: config.fullPageCapPx });
  captures['text-200-full.jpg'] = text200Full.buffer;

  // ---- 200 % zoom-equivalent (720 CSS px wide, DSF 2) and mobile text-200 (advisory) ----
  const z = await state('zoom-200-equivalent', { viewport: config.zoomEquivalent, deviceScaleFactor: 2 });
  await open(z, variant, 600);
  const zoomText = await sweepAndProbe(z.page);
  const t390 = await state('text-200-mobile', { viewport: config.mobile });
  await open(t390, variant, 300);
  const rootMobile = await t390.page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  await t390.page.addStyleTag({ content: `html{font-size:${rootMobile * 2}px !important}` });
  await sleep(600);
  const text200Mobile = await sweepAndProbe(t390.page);

  // ---- JavaScript disabled -----------------------------------------------------
  const j = await state('js-disabled', { viewport: config.desktop, javaScriptEnabled: false });
  await open(j, variant, 800);
  const noJsText = await sweepAndProbe(j.page);
  const noJsStructure = await j.page.evaluate(probes.probeStructure);

  const consoleErrors = [...d.consoleErrors, ...m.consoleErrors, ...r.consoleErrors];
  await Promise.all([...closeAll.map((c) => c.close()), helper.close()]);

  // ---- performance (own contexts, repeated) -------------------------------------------
  const perfRuns = [];
  for (let i = 0; i < config.perfRuns; i += 1) perfRuns.push(await perfRun(browser, variant, config));

  const slim = (text) => text;
  const joinText = (text) => text.nodes.map((n) => n.fullText).join('');
  return {
    captures,
    scrollShots,
    facts: {
      variant: { brief: variant.brief, variant: variant.variant, url: variant.url },
      files, htmlBytes: (await stat(variant.htmlPath)).size, gzipBytes: gzipSync(html).length, staticScan: staticScan(html),
      variantJson, content, requests, consoleErrors,
      structure, mobileStructure: { cta: mobileStructure.cta, links: mobileStructure.links, landmarks: mobileStructure.landmarks },
      ax,
      domText: joinText(desktopText), attrText: desktopText.attrText,
      text: {
        desktop: slim(desktopText), mobile: slim(mobileText),
        reducedBeforeScroll: slim(reducedBeforeScroll), reduced: slim(reducedText),
        text200: slim(text200), zoomEquivalent: slim(zoomText), text200Mobile: slim(text200Mobile), noJs: slim(noJsText),
      },
      noJs: { domText: joinText(noJsText), attrText: noJsText.attrText, structure: { cta: noJsStructure.cta, ids: noJsStructure.ids, links: noJsStructure.links } },
      targets: { desktop: desktopTargets, mobile: mobileTargets },
      keyboard,
      motion: {
        early: animationsEarly, late: animationsLate, afterScroll: animationsAfterScroll,
        pixelsChangingAfter5s: !lateStable, pauseControls,
        reduced: { animations: reducedAnimations, afterScroll: reducedAnimationsAfterScroll, pixelsStable: reducedStable },
      },
      text200Method: { rootFontSizeBeforePx: rootBefore, rootFontSizeAppliedPx: rootBefore * 2 },
      fullPage: {
        capPx: config.fullPageCapPx,
        desktop: { pageHeight: desktopFull.pageHeight, capped: desktopFull.capped },
        mobile: { pageHeight: mobileFull.pageHeight, capped: mobileFull.capped },
        'reduced-motion': { pageHeight: reducedFull.pageHeight, capped: reducedFull.capped },
        'text-200': { pageHeight: text200Full.pageHeight, capped: text200Full.capped },
      },
      perfRuns,
    },
  };
};

export const describeVariant = (labDir, brief, variant) => {
  const dir = join(labDir, 'briefs', brief, 'variants', variant);
  const htmlPath = join(dir, 'index.html');
  return { brief, variant, dir, htmlPath, url: pathToFileURL(htmlPath).href, contentPath: join(labDir, 'briefs', brief, 'content.json') };
};

/** Finds briefs/<brief>/variants/<variant>/index.html under a lab directory. */
export const discoverVariants = async (labDir) => {
  const dirs = async (path) => (await readdir(path, { withFileTypes: true }).catch(() => []))
    .filter((e) => e.isDirectory()).map((e) => e.name).sort();
  const briefs = await dirs(join(labDir, 'briefs'));
  const nested = await Promise.all(briefs.map(async (brief) => {
    const variants = await dirs(join(labDir, 'briefs', brief, 'variants'));
    const present = await Promise.all(variants.map(async (variant) => {
      const described = describeVariant(labDir, brief, variant);
      return (await stat(described.htmlPath).then((s) => s.isFile()).catch(() => false)) ? described : null;
    }));
    return present.filter(Boolean);
  }));
  return nested.flat();
};
