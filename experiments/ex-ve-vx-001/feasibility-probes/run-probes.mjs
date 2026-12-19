#!/usr/bin/env node
// Feature-support and reveal-cost probes for RR-VE-VX-2026-0802.
//
// One engine (the Playwright-bundled Chromium), headless, in a container.
// Results describe this build only; they say nothing about Safari or Firefox.
//
// Style: pure functions over immutable data; side effects (HTTP server,
// browser, file writes) are isolated in `main` and the small helpers it calls.
// The in-page collectors necessarily accumulate observer entries; that
// accumulation is confined to the page under measurement.
//
// Usage (from the repository root):
//   node experiments/ex-ve-vx-001/feasibility-probes/run-probes.mjs [--reps 5] [--only features|behaviour|capture|reveal]

import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, normalize } from "node:path";
import os from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGES = join(HERE, "pages");
const RESULTS = join(HERE, "results");
const VIEWPORT = { width: 1440, height: 900 };
const VARIANTS = ["none", "sda", "io", "scrolljs"];
const THROTTLES = [1, 4];
const RAF_STEP_PX = 48;
const WHEEL_STEP_PX = 120;

// ---------- pure helpers ----------

const argValue = (argv, flag, fallback) => {
  const index = argv.indexOf(flag);
  return index >= 0 && argv[index + 1] ? argv[index + 1] : fallback;
};

const sorted = (values) => [...values].sort((a, b) => a - b);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const round = (value, digits = 2) => (Number.isFinite(value) ? Number(value.toFixed(digits)) : null);
const quantile = (values, q) => {
  if (values.length === 0) return null;
  const ordered = sorted(values);
  const position = (ordered.length - 1) * q;
  const low = Math.floor(position);
  const high = Math.ceil(position);
  return ordered[low] + (ordered[high] - ordered[low]) * (position - low);
};

const frameStats = (deltas) => ({
  frames: deltas.length,
  meanMs: round(deltas.length ? sum(deltas) / deltas.length : NaN),
  medianMs: round(quantile(deltas, 0.5)),
  p95Ms: round(quantile(deltas, 0.95)),
  p99Ms: round(quantile(deltas, 0.99)),
  maxMs: round(deltas.length ? Math.max(...deltas) : NaN),
  over25Ms: deltas.filter((delta) => delta > 25).length,
  over50Ms: deltas.filter((delta) => delta > 50).length
});

const metricMap = (metrics) => Object.fromEntries(metrics.map(({ name, value }) => [name, value]));

const METRIC_KEYS = ["ScriptDuration", "LayoutDuration", "RecalcStyleDuration", "TaskDuration", "LayoutCount", "RecalcStyleCount"];

const metricDelta = (before, after) =>
  Object.fromEntries(METRIC_KEYS.map((key) => [key, round((after[key] ?? 0) - (before[key] ?? 0), 4)]));

const summariseObservers = (observed) => ({
  layoutShiftCount: observed.shifts.length,
  cls: round(sum(observed.shifts.map((entry) => entry.value)), 5),
  clsExcludingRecentInput: round(sum(observed.shifts.filter((entry) => !entry.hadRecentInput).map((entry) => entry.value)), 5),
  longTaskCount: observed.longTasks.length,
  longTaskTotalMs: round(sum(observed.longTasks)),
  totalBlockingMs: round(sum(observed.longTasks.map((duration) => Math.max(0, duration - 50)))),
  longAnimationFrameCount: observed.loaf.length,
  longAnimationFrameSupported: observed.loafSupported
});

const aggregate = (runs, pick) => {
  const values = runs.map(pick).filter((value) => Number.isFinite(value));
  return { n: values.length, median: round(quantile(values, 0.5), 4), min: round(Math.min(...values), 4), max: round(Math.max(...values), 4) };
};

const groupBy = (items, keyOf) =>
  items.reduce((groups, item) => ({ ...groups, [keyOf(item)]: [...(groups[keyOf(item)] ?? []), item] }), {});

const summariseReveal = (runs) =>
  Object.fromEntries(
    Object.entries(groupBy(runs, (run) => `${run.variant}|cpu${run.cpuThrottle}x|${run.scrollMode}`)).map(([key, group]) => [
      key,
      {
        runs: group.length,
        frameMedianMs: aggregate(group, (run) => run.frames.medianMs),
        frameP95Ms: aggregate(group, (run) => run.frames.p95Ms),
        frameMaxMs: aggregate(group, (run) => run.frames.maxMs),
        framesOver25Ms: aggregate(group, (run) => run.frames.over25Ms),
        framesOver50Ms: aggregate(group, (run) => run.frames.over50Ms),
        frameCount: aggregate(group, (run) => run.frames.frames),
        scriptDurationS: aggregate(group, (run) => run.cdp.ScriptDuration),
        layoutDurationS: aggregate(group, (run) => run.cdp.LayoutDuration),
        recalcStyleDurationS: aggregate(group, (run) => run.cdp.RecalcStyleDuration),
        taskDurationS: aggregate(group, (run) => run.cdp.TaskDuration),
        layoutCount: aggregate(group, (run) => run.cdp.LayoutCount),
        recalcStyleCount: aggregate(group, (run) => run.cdp.RecalcStyleCount),
        cls: aggregate(group, (run) => run.observers.cls),
        longTaskCount: aggregate(group, (run) => run.observers.longTaskCount),
        totalBlockingMs: aggregate(group, (run) => run.observers.totalBlockingMs)
      }
    ])
  );

// Latin-square-like interleave so variants are not confounded with run order.
const schedule = (reps) =>
  Array.from({ length: reps }, (_, rep) =>
    THROTTLES.flatMap((cpuThrottle) =>
      VARIANTS.map((_, index) => VARIANTS[(index + rep) % VARIANTS.length]).flatMap((variant) =>
        ["raf", "wheel"].map((scrollMode) => ({ rep, cpuThrottle, variant, scrollMode }))
      )
    )
  ).flat();

// ---------- in-page functions (serialised into the page) ----------

const installCollectors = () => {
  const store = { shifts: [], longTasks: [], loaf: [], loafSupported: false };
  const observe = (type, handler) => {
    try {
      new PerformanceObserver((list) => list.getEntries().forEach(handler)).observe({ type, buffered: true });
      return true;
    } catch {
      return false;
    }
  };
  observe("layout-shift", (entry) => store.shifts.push({ value: entry.value, hadRecentInput: entry.hadRecentInput, startTime: entry.startTime }));
  observe("longtask", (entry) => store.longTasks.push(entry.duration));
  store.loafSupported = observe("long-animation-frame", (entry) => store.loaf.push(entry.duration));
  window.__collectors = store;
};

const readCollectors = () => JSON.parse(JSON.stringify(window.__collectors));

// Scrolls the document by a fixed step per animation frame and returns the
// inter-frame intervals. Main-thread-driven scroll.
const rafScroll = (stepPx) =>
  new Promise((resolve) => {
    const limit = document.documentElement.scrollHeight - innerHeight;
    const deltas = [];
    const tick = (previous) => (now) => {
      deltas.push(now - previous);
      if (scrollY >= limit - 1) return resolve(deltas);
      scrollTo(0, Math.min(limit, scrollY + stepPx));
      requestAnimationFrame(tick(now));
    };
    requestAnimationFrame((start) => requestAnimationFrame(tick(start)));
  });

// Records inter-frame intervals until window.__stopRecorder is set; used while
// the runner dispatches real wheel input from outside the page.
const startRecorder = () => {
  window.__frameDeltas = [];
  window.__stopRecorder = false;
  const tick = (previous) => (now) => {
    window.__frameDeltas.push(now - previous);
    if (!window.__stopRecorder) requestAnimationFrame(tick(now));
  };
  requestAnimationFrame((start) => requestAnimationFrame(tick(start)));
};

const stopRecorder = () => {
  window.__stopRecorder = true;
  return { deltas: window.__frameDeltas, scrollY, limit: document.documentElement.scrollHeight - innerHeight };
};

const revealState = () => {
  const nodes = [...document.querySelectorAll("section.reveal")];
  const inViewport = (rect) => rect.top < innerHeight && rect.bottom > 0;
  const state = nodes.map((node) => {
    const style = getComputedStyle(node);
    const rect = node.getBoundingClientRect();
    return { opacity: Number(style.opacity), transformed: style.transform !== "none", inViewport: inViewport(rect) };
  });
  const dimmed = (item) => item.opacity < 0.99;
  return {
    sections: state.length,
    dimmedTotal: state.filter(dimmed).length,
    dimmedInViewport: state.filter((item) => item.inViewport && dimmed(item)).length,
    transformedInViewport: state.filter((item) => item.inViewport && item.transformed).length,
    inViewport: state.filter((item) => item.inViewport).length,
    minOpacityInViewport: Math.min(1, ...state.filter((item) => item.inViewport).map((item) => item.opacity)),
    animations: document.getAnimations().length,
    scrollY,
    jsClass: document.documentElement.classList.contains("js")
  };
};

// Synchronous jump (works even when page scripting is disabled, where timers
// and requestAnimationFrame callbacks injected by the runner never fire).
const jumpTo = (fraction) => {
  const limit = document.documentElement.scrollHeight - innerHeight;
  scrollTo(0, Math.round(limit * fraction));
  return scrollY;
};

const featureProbe = async () => {
  const supports = (property, value) => CSS.supports(property, value);
  const cssChecks = {
    "display: grid": ["display", "grid"],
    "grid-template-columns: subgrid": ["grid-template-columns", "subgrid"],
    "container-type: inline-size": ["container-type", "inline-size"],
    "container-type: scroll-state": ["container-type", "scroll-state"],
    "animation-timeline: scroll()": ["animation-timeline", "scroll()"],
    "animation-timeline: view()": ["animation-timeline", "view()"],
    "animation-range: entry 0% cover 50%": ["animation-range", "entry 0% cover 50%"],
    "timeline-scope: --x": ["timeline-scope", "--x"],
    "view-transition-name: x": ["view-transition-name", "x"],
    "view-transition-class: x": ["view-transition-class", "x"],
    "transform: rotateX(10deg)": ["transform", "rotateX(10deg)"],
    "transform-style: preserve-3d": ["transform-style", "preserve-3d"],
    "translate: 10px 10px": ["translate", "10px 10px"],
    "perspective: 100px": ["perspective", "100px"],
    "mask-image: linear-gradient(#000, transparent)": ["mask-image", "linear-gradient(#000, transparent)"],
    "clip-path: path('M0 0L10 0L10 10Z')": ["clip-path", "path('M0 0L10 0L10 10Z')"],
    "clip-path: shape(from 0 0, line to 10px 0, close)": ["clip-path", "shape(from 0 0, line to 10px 0, close)"],
    "mix-blend-mode: multiply": ["mix-blend-mode", "multiply"],
    "background-blend-mode: screen": ["background-blend-mode", "screen"],
    "filter: blur(2px)": ["filter", "blur(2px)"],
    "backdrop-filter: blur(2px)": ["backdrop-filter", "blur(2px)"],
    "font-variation-settings: 'wght' 500": ["font-variation-settings", "'wght' 500"],
    "font-optical-sizing: auto": ["font-optical-sizing", "auto"],
    "font-feature-settings: 'liga' 1": ["font-feature-settings", "'liga' 1"],
    "font-variant-numeric: tabular-nums": ["font-variant-numeric", "tabular-nums"],
    "text-wrap: balance": ["text-wrap", "balance"],
    "text-wrap: pretty": ["text-wrap", "pretty"],
    "hanging-punctuation: first": ["hanging-punctuation", "first"],
    "font-size-adjust: 0.5": ["font-size-adjust", "0.5"],
    "font-size-adjust: ex-height from-font": ["font-size-adjust", "ex-height from-font"],
    "initial-letter: 3": ["initial-letter", "3"],
    "anchor-name: --a": ["anchor-name", "--a"],
    "position-anchor: --a": ["position-anchor", "--a"],
    "position-area: bottom": ["position-area", "bottom"],
    "top: anchor(bottom)": ["top", "anchor(bottom)"],
    "position-try-fallbacks: flip-block": ["position-try-fallbacks", "flip-block"],
    "transition-behavior: allow-discrete": ["transition-behavior", "allow-discrete"],
    "interpolate-size: allow-keywords": ["interpolate-size", "allow-keywords"],
    "content-visibility: auto": ["content-visibility", "auto"],
    "scroll-snap-type: y mandatory": ["scroll-snap-type", "y mandatory"],
    "overscroll-behavior: contain": ["overscroll-behavior", "contain"],
    "forced-color-adjust: none": ["forced-color-adjust", "none"],
    "background-image: image-set(url(a.avif) type('image/avif'))": ["background-image", "image-set(url(a.avif) type('image/avif'))"]
  };
  const selectorChecks = [":has(a)", ":focus-visible", "::view-transition-old(root)", ":popover-open", "::scroll-marker", ":active-view-transition"];
  const mediaChecks = [
    "(prefers-reduced-motion)", "(prefers-contrast)", "(forced-colors)", "(prefers-reduced-transparency)",
    "(prefers-reduced-data)", "(prefers-color-scheme)", "(scripting: enabled)", "(update: fast)", "(dynamic-range: high)"
  ];
  const globalChecks = [
    "ScrollTimeline", "ViewTimeline", "ViewTransition", "CSSViewTransitionRule", "CSSStartingStyleRule", "CSSContainerRule",
    "CSSPositionTryRule", "PageRevealEvent", "PageSwapEvent", "NavigationActivation", "OffscreenCanvas", "WebAssembly",
    "GPU", "IntersectionObserver", "ResizeObserver", "PerformanceLongAnimationFrameTiming", "HTMLPictureElement", "SVGAnimateElement"
  ];

  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const guarded = async (run) => {
    try {
      return await run();
    } catch (error) {
      return { works: false, error: String(error && error.message ? error.message : error) };
    }
  };
  const widthOf = (id) => document.getElementById(id).getBoundingClientRect().width;
  const leftOf = (id) => document.getElementById(id).getBoundingClientRect().left;

  const functional = {
    containerSizeQuery: await guarded(async () => ({ works: widthOf("cq-child") === 77, childWidth: widthOf("cq-child") })),
    containerStyleQuery: await guarded(async () => ({ works: widthOf("sq-child") === 66, childWidth: widthOf("sq-child") })),
    subgrid: await guarded(async () => {
      const offsets = ["sg-a", "sg-b", "sg-c"].map((id) => Math.round(leftOf(id) - leftOf("sg-inner")));
      const widths = ["sg-a", "sg-b", "sg-c"].map((id) => Math.round(widthOf(id)));
      return { works: JSON.stringify(widths) === JSON.stringify([50, 120, 70]), offsets, widths };
    }),
    scrollTimeline: await guarded(async () => {
      const scroller = document.getElementById("sd-scroller");
      const target = document.getElementById("sd-target");
      const opacityAt = async (fraction) => {
        scroller.scrollTop = (scroller.scrollHeight - scroller.clientHeight) * fraction;
        await frame();
        await frame();
        return Number(getComputedStyle(target).opacity);
      };
      const samples = [await opacityAt(0), await opacityAt(0.5), await opacityAt(1)];
      const timeline = target.getAnimations()[0]?.timeline;
      return {
        works: Math.abs(samples[0]) < 0.02 && Math.abs(samples[1] - 0.5) < 0.05 && samples[2] > 0.98,
        opacityAt0_50_100: samples,
        timelineType: timeline ? timeline.constructor.name : null
      };
    }),
    viewTimeline: await guarded(async () => {
      const scroller = document.getElementById("vt-scroller");
      const target = document.getElementById("vt-target");
      const opacityAt = async (top) => {
        scroller.scrollTop = top;
        await frame();
        await frame();
        return Number(getComputedStyle(target).opacity);
      };
      const samples = [await opacityAt(0), await opacityAt(220), await opacityAt(300)];
      const timeline = target.getAnimations()[0]?.timeline;
      return {
        works: samples[0] < 0.02 && samples[1] > samples[0] && samples[2] >= samples[1] && samples[2] > 0.9,
        opacityAtScrollTop0_220_300: samples,
        timelineType: timeline ? timeline.constructor.name : null
      };
    }),
    sameDocumentViewTransition: await guarded(async () => {
      if (typeof document.startViewTransition !== "function") return { works: false, reason: "document.startViewTransition missing" };
      const box = document.getElementById("vtn");
      const transition = document.startViewTransition(() => { box.style.width = "60px"; });
      await transition.ready;
      const pseudoAnimations = document.getAnimations().filter((animation) => String(animation.effect?.pseudoElement ?? "").startsWith("::view-transition")).length;
      await transition.finished;
      return { works: pseudoAnimations > 0, pseudoElementAnimationsWhileRunning: pseudoAnimations, finalWidth: widthOf("vtn"), elementScoped: typeof Element.prototype.startViewTransition === "function" };
    }),
    startingStyle: await guarded(async () => {
      const node = document.createElement("div");
      node.className = "ss";
      document.getElementById("ss-host").append(node);
      await frame();
      await frame();
      const opacity = Number(getComputedStyle(node).opacity);
      const running = node.getAnimations().length;
      return { works: running > 0 && opacity < 0.5, opacityTwoFramesAfterInsert: opacity, runningTransitions: running };
    }),
    discreteDisplayTransition: await guarded(async () => {
      const node = document.getElementById("disc");
      node.classList.add("off");
      await frame();
      await frame();
      const display = getComputedStyle(node).display;
      const running = node.getAnimations().map((animation) => animation.transitionProperty);
      await wait(1150);
      return { works: display === "block" && running.includes("display"), displayDuringExit: display, runningTransitions: running, displayAfterExit: getComputedStyle(node).display };
    }),
    textWrapBalance: await guarded(async () => {
      const lineWidths = (id) => {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById(id));
        return [...range.getClientRects()].map((rect) => Math.round(rect.width));
      };
      const spread = (widths) => Math.max(...widths) - Math.min(...widths);
      // Try several box widths: balancing only changes breaks where greedy
      // wrapping leaves a short last line.
      const trials = [200, 220, 240, 260, 280, 300, 320, 340, 360, 380, 400].map((width) => {
        ["tw-plain", "tw-balance"].forEach((id) => { document.getElementById(id).style.width = `${width}px`; });
        const plain = lineWidths("tw-plain");
        const balanced = lineWidths("tw-balance");
        return { width, plain, balanced, sameLineCount: plain.length === balanced.length, plainSpread: spread(plain), balancedSpread: spread(balanced) };
      });
      const multi = trials.filter((trial) => trial.plain.length > 1 && trial.sameLineCount);
      return {
        works: multi.some((trial) => trial.balancedSpread < trial.plainSpread) && multi.every((trial) => trial.balancedSpread <= trial.plainSpread),
        widthsWhereBalanceReducedSpread: multi.filter((trial) => trial.balancedSpread < trial.plainSpread).map((trial) => trial.width),
        trials
      };
    }),
    anchorPositioning: await guarded(async () => {
      const anchor = document.getElementById("ap-anchor").getBoundingClientRect();
      const target = document.getElementById("ap-target").getBoundingClientRect();
      return { works: Math.abs(target.top - anchor.bottom) < 1 && Math.abs(target.left - anchor.left) < 1, anchorBottom: anchor.bottom, targetTop: target.top, anchorLeft: anchor.left, targetLeft: target.left };
    }),
    smil: await guarded(async () => {
      const rect = document.getElementById("smil-rect");
      await wait(600);
      return { works: rect.x.animVal.value > 70, animatedX: rect.x.animVal.value };
    }),
    canvas2d: await guarded(async () => {
      const context = document.getElementById("c2d").getContext("2d");
      context.fillStyle = "#ff0000";
      context.fillRect(0, 0, 16, 16);
      const pixel = [...context.getImageData(8, 8, 1, 1).data];
      const webp = document.getElementById("c2d").toDataURL("image/webp").startsWith("data:image/webp");
      const avif = document.getElementById("c2d").toDataURL("image/avif").startsWith("data:image/avif");
      return { works: pixel[0] === 255 && pixel[3] === 255, pixel, canvasEncodesWebp: webp, canvasEncodesAvif: avif };
    }),
    webgl: await guarded(async () => {
      const gl = document.createElement("canvas").getContext("webgl");
      if (!gl) return { works: false, reason: "getContext('webgl') returned null" };
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      return { works: true, renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null, version: gl.getParameter(gl.VERSION) };
    }),
    webgl2: await guarded(async () => {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return { works: false, reason: "getContext('webgl2') returned null" };
      return { works: true, version: gl.getParameter(gl.VERSION), maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE) };
    }),
    webgpu: await guarded(async () => {
      if (!("gpu" in navigator)) return { works: false, apiPresent: false, secureContext: isSecureContext, reason: "navigator.gpu missing" };
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) return { works: false, apiPresent: true, secureContext: isSecureContext, reason: "requestAdapter() resolved null" };
      const info = adapter.info ?? {};
      return { works: true, apiPresent: true, secureContext: isSecureContext, vendor: info.vendor ?? null, architecture: info.architecture ?? null, description: info.description ?? null, isFallbackAdapter: adapter.isFallbackAdapter ?? info.isFallbackAdapter ?? null };
    }),
    wasm: await guarded(async () => {
      // Minimal module exporting add(i32, i32) -> i32.
      const bytes = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127, 3, 2, 1, 0, 7, 7, 1, 3, 97, 100, 100, 0, 0, 10, 9, 1, 7, 0, 32, 0, 32, 1, 106, 11]);
      const started = performance.now();
      const { instance } = await WebAssembly.instantiate(bytes);
      const elapsed = performance.now() - started;
      return { works: instance.exports.add(2, 40) === 42, result: instance.exports.add(2, 40), instantiateMs: Number(elapsed.toFixed(3)), streaming: typeof WebAssembly.instantiateStreaming === "function" };
    }),
    responsiveImages: await guarded(async () => ({
      works: "srcset" in HTMLImageElement.prototype && "sizes" in HTMLImageElement.prototype && typeof HTMLPictureElement === "function",
      srcset: "srcset" in HTMLImageElement.prototype,
      sizes: "sizes" in HTMLImageElement.prototype,
      picture: typeof HTMLPictureElement === "function",
      loadingLazy: "loading" in HTMLImageElement.prototype,
      fetchPriority: "fetchPriority" in HTMLImageElement.prototype,
      note: "API presence only; AVIF/WebP decode not probed (no committed binary fixtures)"
    }))
  };

  return {
    userAgent: navigator.userAgent,
    secureContext: isSecureContext,
    cssSupports: Object.fromEntries(Object.entries(cssChecks).map(([label, [property, value]]) => [label, supports(property, value)])),
    selectorSupports: Object.fromEntries(selectorChecks.map((selector) => [selector, CSS.supports(`selector(${selector})`)])),
    mediaFeatureRecognised: Object.fromEntries(mediaChecks.map((query) => [query, matchMedia(query).media !== "not all"])),
    globals: Object.fromEntries(globalChecks.map((name) => [name, name in window])),
    functional
  };
};

const preferenceProbe = () => ({
  reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  forcedColors: matchMedia("(forced-colors: active)").matches,
  contrastMore: matchMedia("(prefers-contrast: more)").matches,
  dark: matchMedia("(prefers-color-scheme: dark)").matches
});

// ---------- effects ----------

const MIME = { ".html": "text/html; charset=utf-8", ".json": "application/json" };

const startServer = () =>
  new Promise((resolve) => {
    const server = createServer(async (request, response) => {
      const path = normalize(new URL(request.url, "http://localhost").pathname).replace(/^(\.\.[/\\])+/, "");
      try {
        const body = await readFile(join(PAGES, path));
        response.writeHead(200, { "content-type": MIME[path.slice(path.lastIndexOf("."))] ?? "application/octet-stream", "cache-control": "no-store" });
        response.end(body);
      } catch {
        response.writeHead(404).end("not found");
      }
    });
    server.listen(0, "127.0.0.1", () => resolve({ origin: `http://localhost:${server.address().port}`, close: () => new Promise((done) => server.close(done)) }));
  });

const withPage = async (browser, contextOptions, use) => {
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, ...contextOptions });
  const page = await context.newPage();
  try {
    return await use(page, context);
  } finally {
    await context.close();
  }
};

const runFeatures = async (browser, origin) => {
  const features = await withPage(browser, {}, async (page) => {
    await page.goto(`${origin}/feature-probe.html`, { waitUntil: "load" });
    return page.evaluate(featureProbe);
  });
  const crossDocument = await withPage(browser, {}, async (page) => {
    await page.goto(`${origin}/vt-a.html`, { waitUntil: "load" });
    const first = await page.evaluate(() => window.__reveal);
    await Promise.all([page.waitForURL("**/vt-b.html"), page.click("#go")]);
    await page.waitForLoadState("load");
    await page.waitForTimeout(600);
    const second = await page.evaluate(() => window.__reveal);
    return { works: second.fired && second.hasViewTransition === true, initialLoad: first, afterSameOriginNavigation: second };
  }).catch((error) => ({ works: false, error: error.message }));
  const emulation = await [
    { label: "default", options: {} },
    { label: "reducedMotion: reduce", options: { reducedMotion: "reduce" } },
    { label: "forcedColors: active", options: { forcedColors: "active" } },
    { label: "contrast: more", options: { contrast: "more" } },
    { label: "colorScheme: dark", options: { colorScheme: "dark" } }
  ].reduce(async (previous, { label, options }) => {
    const done = await previous;
    const observed = await withPage(browser, options, async (page) => {
      await page.goto(`${origin}/feature-probe.html`, { waitUntil: "load" });
      return page.evaluate(preferenceProbe);
    }).catch((error) => ({ error: error.message }));
    return { ...done, [label]: observed };
  }, Promise.resolve({}));
  return { ...features, functional: { ...features.functional, crossDocumentViewTransition: crossDocument }, preferenceEmulation: emulation };
};

const wheelScroll = async (page) => {
  await page.mouse.move(VIEWPORT.width / 2, VIEWPORT.height / 2);
  await page.evaluate(startRecorder);
  const limit = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const steps = Math.ceil(limit / WHEEL_STEP_PX) + 5;
  await Array.from({ length: steps }).reduce(async (previous) => {
    await previous;
    await page.mouse.wheel(0, WHEEL_STEP_PX);
    await page.waitForTimeout(16);
  }, Promise.resolve());
  await page.waitForTimeout(250);
  return page.evaluate(stopRecorder);
};

const runRevealOnce = (browser, origin) => async ({ rep, cpuThrottle, variant, scrollMode }) =>
  withPage(browser, {}, async (page, context) => {
    await page.addInitScript(installCollectors);
    const client = await context.newCDPSession(page);
    await client.send("Performance.enable");
    await client.send("Emulation.setCPUThrottlingRate", { rate: cpuThrottle });
    await page.goto(`${origin}/reveal-${variant}.html`, { waitUntil: "load" });
    await page.waitForTimeout(300);
    const atLoad = await page.evaluate(revealState);
    const loadObservers = summariseObservers(await page.evaluate(readCollectors));
    const before = metricMap((await client.send("Performance.getMetrics")).metrics);
    const started = Date.now();
    const scrolled = scrollMode === "raf"
      ? { deltas: await page.evaluate(rafScroll, RAF_STEP_PX), reachedEnd: true }
      : await wheelScroll(page).then((result) => ({ deltas: result.deltas, reachedEnd: result.scrollY >= result.limit - 1 }));
    const wallMs = Date.now() - started;
    const after = metricMap((await client.send("Performance.getMetrics")).metrics);
    await page.waitForTimeout(600);
    const atEnd = await page.evaluate(revealState);
    const observers = summariseObservers(await page.evaluate(readCollectors));
    return {
      rep, variant, cpuThrottle, scrollMode, wallMs, reachedEnd: scrolled.reachedEnd,
      pageHeight: await page.evaluate(() => document.documentElement.scrollHeight),
      frames: frameStats(scrolled.deltas), cdp: metricDelta(before, after), observersAtLoad: loadObservers, observers, atLoad, atEnd
    };
  });

// Jump, sample immediately, then poll from the runner until no in-viewport
// section is dimmed (content legible) or 1500 ms pass. Runner-side polling
// has roughly 10-40 ms resolution; it is not a frame-accurate measure.
const jumpAndSettle = async (page, fraction) => {
  await page.evaluate(jumpTo, fraction);
  const started = Date.now();
  const first = await page.evaluate(revealState);
  const poll = async (state) => {
    const elapsed = Date.now() - started;
    if (state.dimmedInViewport === 0 || elapsed > 1500) return { settledMs: elapsed, stillDimmed: state.dimmedInViewport };
    await page.waitForTimeout(25);
    return poll(await page.evaluate(revealState));
  };
  const settled = await poll(first);
  return { firstSampleDimmedInViewport: first.dimmedInViewport, firstSampleMinOpacity: first.minOpacityInViewport, firstSampleInViewport: first.inViewport, ...settled };
};

const runBehaviourOnce = (browser, origin) => async ({ variant, reducedMotion, javaScriptEnabled }) =>
  withPage(browser, { reducedMotion, javaScriptEnabled }, async (page) => {
    await page.goto(`${origin}/reveal-${variant}.html`, { waitUntil: "load" });
    await page.waitForTimeout(300);
    const atLoad = await page.evaluate(revealState);
    const jumpMiddle = await jumpAndSettle(page, 0.5);
    const afterMiddle = await page.evaluate(revealState);
    const jumpEnd = await jumpAndSettle(page, 1);
    await page.waitForTimeout(700);
    const atEnd = await page.evaluate(revealState);
    return { variant, reducedMotion, javaScriptEnabled, atLoad, jumpMiddle, afterMiddle, jumpEnd, atEnd };
  }).catch((error) => ({ variant, reducedMotion, javaScriptEnabled, error: error.message }));

// Decodes a PNG inside the browser and returns the share of pixels that
// differ from the page background. Used to quantify how much content a
// full-page screenshot actually contains (no image is written to disk).
const inkFraction = async ({ base64, background, tolerance }) => {
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  const { data } = context.getImageData(0, 0, bitmap.width, bitmap.height);
  const pixels = data.length / 4;
  const differs = (offset) => background.some((channel, index) => Math.abs(data[offset + index] - channel) > tolerance);
  const ink = Array.from({ length: pixels }, (_, index) => index * 4).reduce((count, offset) => count + (differs(offset) ? 1 : 0), 0);
  return { width: bitmap.width, height: bitmap.height, inkFraction: Number((ink / pixels).toFixed(5)) };
};

const PAGE_BACKGROUND = [251, 250, 247];

const measureInk = async (browser, origin, buffer) =>
  withPage(browser, {}, async (page) => {
    await page.goto(`${origin}/vt-a.html`, { waitUntil: "load" });
    return page.evaluate(inkFraction, { base64: buffer.toString("base64"), background: PAGE_BACKGROUND, tolerance: 6 });
  });

// Full-page screenshot content with and without a prior scroll-through.
// Relevant to any capture pipeline that screenshots pages without scrolling.
const runCaptureOnce = (browser, origin) => async ({ variant, reducedMotion }) =>
  withPage(browser, { reducedMotion }, async (page) => {
    await page.goto(`${origin}/reveal-${variant}.html`, { waitUntil: "load" });
    await page.waitForTimeout(600);
    const unscrolled = await measureInk(browser, origin, await page.screenshot({ fullPage: true }));
    await page.evaluate(rafScroll, 200);
    await page.waitForTimeout(600);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(600);
    const afterScrollThrough = await measureInk(browser, origin, await page.screenshot({ fullPage: true }));
    return { variant, reducedMotion, unscrolled, afterScrollThrough };
  }).catch((error) => ({ variant, reducedMotion, error: error.message }));

const sequence = (items, run) =>
  items.reduce(async (previous, item) => [...(await previous), await run(item)], Promise.resolve([]));

const writeJson = (name, data) => writeFile(join(RESULTS, name), `${JSON.stringify(data, null, 2)}\n`);

const main = async () => {
  const argv = process.argv.slice(2);
  const reps = Number(argValue(argv, "--reps", "5"));
  const only = argValue(argv, "--only", "all");
  const wants = (part) => only === "all" || only === part;
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const environment = {
    generatedAt: new Date().toISOString(),
    browser: "chromium",
    browserVersion: browser.version(),
    executable: chromium.executablePath(),
    headless: true,
    viewport: VIEWPORT,
    platform: `${os.platform()} ${os.release()} ${os.arch()}`,
    cpus: os.cpus().length,
    cpuModel: os.cpus()[0]?.model ?? null,
    loadAverageAtStart: os.loadavg(),
    node: process.version,
    servedFrom: "http://localhost (ephemeral port; secure context)",
    caveats: [
      "single engine, headless, containerised; no physical display or GPU guarantees",
      "frame timing in headless Chromium reflects the software compositor and scheduler of this host",
      "other processes were running on the same host; timing noise is expected"
    ]
  };
  try {
    if (wants("features")) {
      const features = await runFeatures(browser, server.origin);
      await writeJson("feature-support.json", { environment, ...features });
      process.stdout.write(`features: wrote feature-support.json (${environment.browserVersion})\n`);
    }
    if (wants("behaviour")) {
      const cases = VARIANTS.flatMap((variant) => [
        { variant, reducedMotion: "no-preference", javaScriptEnabled: true },
        { variant, reducedMotion: "reduce", javaScriptEnabled: true },
        { variant, reducedMotion: "no-preference", javaScriptEnabled: false }
      ]);
      const behaviour = await sequence(cases, runBehaviourOnce(browser, server.origin));
      await writeJson("reveal-behaviour.json", { environment, cases: behaviour });
      process.stdout.write("behaviour: wrote reveal-behaviour.json\n");
    }
    if (wants("capture")) {
      const cases = VARIANTS.flatMap((variant) => ["no-preference", "reduce"].map((reducedMotion) => ({ variant, reducedMotion })));
      const captures = await sequence(cases, runCaptureOnce(browser, server.origin));
      await writeJson("fullpage-capture-ink.json", { environment, method: "share of full-page screenshot pixels differing from page background by more than 6/255 in any channel; PNG decoded in-browser; screenshots not stored", cases: captures });
      process.stdout.write("capture: wrote fullpage-capture-ink.json\n");
    }
    if (wants("reveal")) {
      const runs = await sequence(schedule(reps), runRevealOnce(browser, server.origin));
      await writeJson("reveal-cost-raw.json", { environment: { ...environment, loadAverageAtEnd: os.loadavg() }, config: { reps, rafStepPx: RAF_STEP_PX, wheelStepPx: WHEEL_STEP_PX, variants: VARIANTS, throttles: THROTTLES }, runs });
      await writeJson("reveal-cost-summary.json", { environment: { ...environment, loadAverageAtEnd: os.loadavg() }, config: { reps, rafStepPx: RAF_STEP_PX, wheelStepPx: WHEEL_STEP_PX }, summary: summariseReveal(runs) });
      process.stdout.write(`reveal: wrote reveal-cost-raw.json and reveal-cost-summary.json (${runs.length} runs)\n`);
    }
  } finally {
    await browser.close();
    await server.close();
  }
};

main().catch((error) => {
  process.stderr.write(`${error.stack ?? error}\n`);
  process.exitCode = 1;
});
