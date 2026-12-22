// Functions in this module are serialised and executed inside the page under test
// (page.evaluate). Each must be self-contained: no closures over module scope.
// They only read the page, apart from the documented, reversible probes
// (scroll position, an injected <style>, focus).

/** Installs read-only helper functions on window.__lab (idempotent). */
export const installHelpers = () => {
  if (window.__lab) return true;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TITLE', 'DESC', 'METADATA']);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  const viaCanvas = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const rgba = (css) => {
    if (cache.has(css)) return cache.get(css);
    const m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)$/.exec(css);
    const value = css === 'transparent' || css === 'none' || css === ''
      ? [0, 0, 0, 0]
      : m
        ? [Number(m[1]), Number(m[2]), Number(m[3]),
          m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : Number(m[4])]
        : viaCanvas(css);
    cache.set(css, value);
    return value;
  };
  const selector = (el) => {
    if (!el || el.nodeType !== 1) return '';
    const part = (node) => {
      const tag = node.tagName.toLowerCase();
      if (node.id) return `${tag}#${node.id}`;
      const cls = typeof node.className === 'string' && node.className.trim()
        ? '.' + node.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      const same = node.parentElement
        ? [...node.parentElement.children].filter((c) => c.tagName === node.tagName) : [node];
      const nth = same.length > 1 ? `:nth-of-type(${same.indexOf(node) + 1})` : '';
      return `${tag}${cls}${nth}`;
    };
    const walk = (node, acc) =>
      !node || node === document.documentElement || acc.length >= 5 || (acc.length && acc[0].includes('#'))
        ? acc : walk(node.parentElement, [part(node), ...acc]);
    return walk(el, []).join(' > ');
  };
  const chain = (el) => {
    const out = [];
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) out.push(node);
    return out;
  };
  const textNodes = () => {
    const walker = document.createTreeWalker(document.body ?? document.documentElement, NodeFilter.SHOW_TEXT);
    const out = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent || !/\S/.test(node.nodeValue)) continue;
      if (chain(parent).some((el) => SKIP.has(el.tagName.toUpperCase()))) continue;
      out.push(node);
    }
    return out;
  };
  const nodeRects = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
  };
  const effectiveOpacity = (el) =>
    chain(el).reduce((acc, node) => acc * Number(getComputedStyle(node).opacity || 1), 1);
  const accessibleName = (el) => {
    const byIds = (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
    if (byIds) return byIds;
    const aria = (el.getAttribute('aria-label') ?? '').trim();
    if (aria) return aria;
    if (el.labels && el.labels.length) return [...el.labels].map((l) => l.textContent).join(' ').trim();
    if (el.tagName === 'IMG' || el.tagName === 'AREA') return (el.getAttribute('alt') ?? '').trim();
    if (el.tagName === 'INPUT' && ['submit', 'button', 'reset'].includes(el.type)) return (el.value ?? '').trim();
    const svgTitle = el.tagName.toLowerCase() === 'svg' ? el.querySelector(':scope > title')?.textContent?.trim() : '';
    if (svgTitle) return svgTitle;
    const inner = [...el.childNodes].map((child) =>
      child.nodeType === 3 ? child.nodeValue
        : child.nodeType !== 1 || child.getAttribute('aria-hidden') === 'true' ? ''
          : accessibleName(child)).join(' ').replace(/\s+/g, ' ').trim();
    return inner || (el.getAttribute('title') ?? '').trim();
  };
  const INTERACTIVE = 'a[href],button,input:not([type="hidden"]),select,textarea,summary,' +
    '[role="button"],[role="link"],[role="tab"],[role="menuitem"],[role="checkbox"],[role="switch"],[onclick],[contenteditable="true"]';
  const isRendered = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return cs.visibility !== 'hidden' && cs.display !== 'none' && (r.width > 0 || r.height > 0) &&
      !el.closest('[inert]') && !(el.closest('details:not([open])') && !el.closest('summary'));
  };
  const interactives = () => [...document.querySelectorAll(INTERACTIVE)]
    .filter((el) => !el.disabled && isRendered(el));
  const styleKeys = ['outlineStyle', 'outlineWidth', 'outlineColor', 'outlineOffset', 'boxShadow', 'backgroundColor',
    'color', 'borderTopColor', 'borderBottomColor', 'borderBottomWidth', 'textDecorationLine', 'textDecorationColor', 'transform', 'opacity', 'clipPath'];
  const focusStyle = (el) => Object.fromEntries(styleKeys.map((k) => [k, getComputedStyle(el)[k]]));
  window.__lab = { rgba, selector, chain, textNodes, nodeRects, effectiveOpacity, accessibleName, interactives, isRendered, focusStyle };
  return true;
};

/**
 * Master text probe: one record per non-empty text node with typography, colours,
 * resolved background layers, visibility classification, clipping and geometry.
 */
export const probeText = () => {
  const lab = window.__lab;
  const sx = window.scrollX;
  const sy = window.scrollY;
  const vw = document.documentElement.clientWidth;
  const docWidth = Math.max(document.documentElement.scrollWidth, document.body?.scrollWidth ?? 0);
  const docHeight = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight ?? 0);
  const styleOf = (el) => getComputedStyle(el);
  const hasFilter = (cs) => (cs.filter && cs.filter !== 'none') || (cs.backdropFilter && cs.backdropFilter !== 'none') ||
    (cs.mixBlendMode && cs.mixBlendMode !== 'normal');

  const background = (el) => {
    const layers = [];
    const nodes = lab.chain(el);
    for (let i = 0; i < nodes.length; i += 1) {
      const cs = styleOf(nodes[i]);
      const colour = lab.rgba(cs.backgroundColor);
      const clipText = (cs.backgroundClip || cs.webkitBackgroundClip || '').includes('text');
      if (cs.backgroundImage !== 'none' && !clipText) return { layers, resolved: false, reason: 'background-image on ' + lab.selector(nodes[i]) };
      if (hasFilter(cs)) return { layers, resolved: false, reason: 'filter/blend on ' + lab.selector(nodes[i]) };
      if (Number(cs.opacity) < 1) return { layers, resolved: false, reason: 'opacity<1 on ' + lab.selector(nodes[i]) };
      if (colour[3] > 0 && !clipText) layers.push(colour);
      if (colour[3] >= 0.999 && !clipText) return { layers, resolved: true, reason: 'opaque background-color on ' + lab.selector(nodes[i]) };
      const isSvgInner = nodes[i].namespaceURI === 'http://www.w3.org/2000/svg' && nodes[i].tagName.toLowerCase() !== 'svg';
      if (isSvgInner || nodes[i].tagName.toLowerCase() === 'svg') return { layers, resolved: false, reason: 'text inside SVG' };
      if (['absolute', 'fixed', 'sticky'].includes(cs.position) || cs.transform !== 'none')
        return { layers, resolved: false, reason: 'positioned/transformed without own opaque background: ' + lab.selector(nodes[i]) };
    }
    return { layers, resolved: true, reason: 'reached root; canvas assumed white' };
  };

  const clipping = (el, rects) => {
    const nodes = lab.chain(el);
    for (let i = 0; i < nodes.length; i += 1) {
      const cs = styleOf(nodes[i]);
      if (cs.display === 'inline') continue;
      const box = nodes[i].getBoundingClientRect();
      const clipsX = ['hidden', 'clip'].includes(cs.overflowX);
      const clipsY = ['hidden', 'clip'].includes(cs.overflowY);
      const scrollsX = ['auto', 'scroll'].includes(cs.overflowX);
      const scrollsY = ['auto', 'scroll'].includes(cs.overflowY);
      if (clipsX || clipsY) {
        const tiny = box.width <= 2 || box.height <= 2;
        const exceed = rects.reduce((worst, r) => Math.max(worst,
          clipsX ? Math.max(box.left - r.left, r.right - box.right) : 0,
          clipsY ? Math.max(box.top - r.top, r.bottom - box.bottom) : 0), 0);
        const allOutside = rects.every((r) =>
          (clipsX && (r.right <= box.left + 1 || r.left >= box.right - 1)) ||
          (clipsY && (r.bottom <= box.top + 1 || r.top >= box.bottom - 1)));
        if (tiny) return { by: lab.selector(nodes[i]), tiny: true, exceedPx: Math.round(exceed), full: true };
        if (exceed > 2) return { by: lab.selector(nodes[i]), tiny: false, exceedPx: Math.round(exceed), full: allOutside,
          ellipsis: cs.textOverflow === 'ellipsis',
          box: { x: clipsX ? box.left + sx : -1e6, y: clipsY ? box.top + sy : -1e6, w: clipsX ? box.width : 2e6, h: clipsY ? box.height : 2e6 } };
      }
      if (scrollsX || scrollsY) return { by: lab.selector(nodes[i]), scrollable: true, exceedPx: 0, full: false };
      if (cs.position === 'fixed') return null;
    }
    return null;
  };

  const nodes = lab.textNodes().map((node, index) => {
    const el = node.parentElement;
    const cs = styleOf(el);
    const rects = lab.nodeRects(node);
    const inSvg = el.namespaceURI === 'http://www.w3.org/2000/svg';
    const fillColour = cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color ? cs.webkitTextFillColor : cs.color;
    const fg = lab.rgba(inSvg ? cs.fill : fillColour);
    const clipText = (cs.backgroundClip || cs.webkitBackgroundClip || '').includes('text');
    const page = rects.map((r) => ({ x: r.left + sx, y: r.top + sy, w: r.width, h: r.height }));
    const offscreen = page.length > 0 && page.every((r) => r.x + r.w <= 0 || r.y + r.h <= 0 || r.x >= docWidth || r.y >= docHeight);
    const clip = rects.length ? clipping(el, rects) : null;
    const scrollable = Boolean(clip?.scrollable);
    const cut = page.some((r) => r.x + r.w > vw + 1 && r.x < docWidth) || page.some((r) => r.x < -1 && r.x + r.w > 0);
    const chainEls = lab.chain(el);
    return {
      index,
      text: node.nodeValue.replace(/\s+/g, ' ').trim().slice(0, 90),
      fullText: node.nodeValue,
      selector: lab.selector(el),
      fontSize: parseFloat(cs.fontSize),
      fontWeight: Number(cs.fontWeight) || 400,
      fg,
      inSvg,
      gradientText: clipText && fg[3] < 0.05,
      effOpacity: lab.effectiveOpacity(el),
      visibilityHidden: cs.visibility === 'hidden' || cs.visibility === 'collapse',
      notRendered: rects.length === 0,
      ariaHidden: chainEls.some((n) => n.getAttribute('aria-hidden') === 'true'),
      closedDetails: Boolean(el.closest('details:not([open])')) && !el.closest('summary'),
      inFocusable: Boolean(el.closest('a[href],button')),
      offscreen,
      srOnly: Boolean(clip?.tiny) || (rects.length > 0 && rects.every((r) => r.width <= 2 || r.height <= 2)),
      clipped: clip && !clip.tiny && !clip.scrollable ? clip : null,
      cutByViewport: cut && !scrollable,
      bg: background(el),
      rects: page.slice(0, 40).map((r) => ({ x: Math.round(r.x * 10) / 10, y: Math.round(r.y * 10) / 10, w: Math.round(r.w * 10) / 10, h: Math.round(r.h * 10) / 10 })),
    };
  });

  const attrText = [...document.querySelectorAll('[aria-label],[alt],[title],[placeholder],input[value]')]
    .flatMap((el) => ['aria-label', 'alt', 'title', 'placeholder', 'value'].map((a) => el.getAttribute(a)).filter(Boolean));
  const svgTitles = [...document.querySelectorAll('svg title, svg desc')].map((el) => el.textContent);
  return {
    nodes,
    attrText: [...attrText, ...svgTitles],
    metrics: {
      innerWidth: window.innerWidth, innerHeight: window.innerHeight, clientWidth: vw,
      scrollWidth: docWidth, scrollHeight: docHeight,
      rootFontSize: parseFloat(getComputedStyle(document.documentElement).fontSize),
      domNodes: document.getElementsByTagName('*').length,
    },
  };
};

/**
 * Visibility sweep, driven from Node so that it also works with JavaScript disabled
 * (page timers do not run there). sweepStops lists scroll positions in quarter-viewport
 * steps; sweepMeasure scrolls to one and returns, per text node, its effective opacity
 * if it intersects the viewport (null otherwise).
 */
export const sweepStops = () => {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const step = Math.max(100, Math.round(window.innerHeight / 4));
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => Math.min(max, i * step));
};
export const sweepScroll = ({ y }) => { window.scrollTo({ left: 0, top: y, behavior: 'instant' }); return window.scrollY; };
export const sweepMeasure = () => {
  const lab = window.__lab;
  const vh = window.innerHeight;
  return lab.textNodes().map((node) => {
    const inView = lab.nodeRects(node).some((r) => r.bottom > 0 && r.top < vh);
    if (!inView) return null;
    const cs = getComputedStyle(node.parentElement);
    return cs.visibility !== 'hidden' ? lab.effectiveOpacity(node.parentElement) : 0;
  });
};

/** Document structure, names, links, anchors, call to action and form controls. */
export const probeStructure = () => {
  const lab = window.__lab;
  const q = (sel) => [...document.querySelectorAll(sel)];
  const hiddenFromAT = (el) => lab.chain(el).some((n) => n.getAttribute('aria-hidden') === 'true' || n.hasAttribute('hidden'));
  const headings = q('h1,h2,h3,h4,h5,h6,[role="heading"]').filter((el) => !hiddenFromAT(el)).map((el) => ({
    level: el.matches('[role="heading"]') && !/^H\d$/.test(el.tagName) ? Number(el.getAttribute('aria-level') ?? 2) : Number(el.tagName[1]),
    text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 80),
    selector: lab.selector(el),
  }));
  const topLevel = (el) => !el.closest('article,aside,main,nav,section');
  const landmarks = {
    header: q('header').filter(topLevel).length + q('[role="banner"]').length,
    nav: q('nav,[role="navigation"]').length,
    main: q('main,[role="main"]').length,
    footer: q('footer').filter(topLevel).length + q('[role="contentinfo"]').length,
  };
  const landmarkElements = { header: q('header').length, nav: q('nav').length, main: q('main').length, footer: q('footer').length };
  const graphics = q('img,svg,canvas,[role="img"]').filter((el) => !el.parentElement?.closest('svg')).map((el) => {
    const tag = el.tagName.toLowerCase();
    const hidden = hiddenFromAT(el) || el.getAttribute('role') === 'presentation' || el.getAttribute('role') === 'none';
    const name = lab.accessibleName(el);
    const decorativeAlt = tag === 'img' && el.hasAttribute('alt') && el.getAttribute('alt') === '';
    const named = tag === 'img' ? el.hasAttribute('alt') && name.length > 0
      : (el.getAttribute('role') === 'img' && name.length > 0);
    // An SVG that contains links/controls is an interactive container: it must not be hidden or
    // flattened to role=img; its controls are checked for names separately.
    const interactiveContainer = tag === 'svg' && Boolean(el.querySelector('a[href],button,[tabindex]:not([tabindex="-1"])'));
    return { tag, selector: lab.selector(el), hidden, decorativeAlt, named, interactiveContainer, name: name.slice(0, 80), ok: hidden || decorativeAlt || named || interactiveContainer };
  });
  const controls = lab.interactives().filter((el) => !hiddenFromAT(el)).map((el) => ({
    tag: el.tagName.toLowerCase(), role: el.getAttribute('role'), selector: lab.selector(el),
    name: lab.accessibleName(el).slice(0, 80), type: el.getAttribute('type'),
  }));
  const links = q('a[href]').map((el) => {
    const href = el.getAttribute('href');
    const hash = href.startsWith('#') ? href.slice(1) : null;
    return {
      href, selector: lab.selector(el), text: lab.accessibleName(el).slice(0, 80),
      inNav: Boolean(el.closest('nav,[role="navigation"]')),
      internal: hash !== null,
      resolves: hash === null ? null : hash.length > 0 && Boolean(document.getElementById(decodeURIComponent(hash))),
    };
  });
  const cta = q('[data-cta="primary"]').map((el) => ({
    tag: el.tagName.toLowerCase(), selector: lab.selector(el), label: lab.accessibleName(el),
    href: el.getAttribute('href'), rendered: lab.isRendered(el),
  }));
  const ids = q('[id]').map((el) => el.id);
  return {
    lang: document.documentElement.getAttribute('lang'),
    title: document.title,
    headings, landmarks, landmarkElements, graphics, controls, links, cta, ids,
    duplicateIds: [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))],
    otherCtaValues: [...new Set(q('[data-cta]').map((el) => el.getAttribute('data-cta')))],
    bodyInnerText: (document.body?.innerText ?? '').slice(0, 60000),
  };
};

/** Snapshot of document.getAnimations() with the facts the motion gates need. */
export const probeAnimations = () => {
  const lab = window.__lab;
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  return document.getAnimations().map((animation) => {
    const effect = animation.effect;
    const timing = effect?.getComputedTiming?.() ?? {};
    const target = effect?.target ?? null;
    const rect = target?.getBoundingClientRect?.() ?? { width: 0, height: 0, top: 0, bottom: 0, left: 0, right: 0 };
    const frames = effect?.getKeyframes?.() ?? [];
    const meta = new Set(['offset', 'computedOffset', 'easing', 'composite']);
    const properties = [...new Set(frames.flatMap((f) => Object.keys(f)).filter((k) => !meta.has(k)))];
    const opacities = frames.map((f) => Number(f.opacity)).filter((v) => Number.isFinite(v));
    const cs = target ? getComputedStyle(target) : null;
    return {
      kind: animation.constructor?.name ?? 'Animation',
      name: animation.animationName ?? animation.transitionProperty ?? animation.id ?? '',
      playState: animation.playState,
      scrollDriven: Boolean(animation.timeline && animation.timeline.constructor?.name !== 'DocumentTimeline'),
      durationMs: typeof timing.duration === 'number' ? timing.duration : null,
      iterations: timing.iterations === Infinity ? 'infinite' : timing.iterations ?? 1,
      direction: timing.direction ?? 'normal',
      delayMs: timing.delay ?? 0,
      endTimeMs: timing.endTime === Infinity ? 'infinite' : timing.endTime ?? null,
      currentTimeMs: typeof animation.currentTime === 'number' ? animation.currentTime : null,
      properties,
      keyframeCount: frames.length,
      opacityRange: opacities.length ? Math.max(...opacities) - Math.min(...opacities) : null,
      selector: target ? lab.selector(target) : '',
      targetArea: Math.round(rect.width * rect.height),
      inViewport: rect.bottom > 0 && rect.top < vh && rect.right > 0 && rect.left < vw && rect.width * rect.height > 0,
      targetHidden: cs ? cs.visibility === 'hidden' || cs.display === 'none' : true,
    };
  });
};

/** Heuristic search for a user control that pauses/stops motion. */
export const probePauseControl = () => {
  const lab = window.__lab;
  const pattern = /\b(pause|stop|play|motion|animation|animations)\b/i;
  return lab.interactives()
    .map((el) => ({ selector: lab.selector(el), name: lab.accessibleName(el) }))
    .filter((c) => pattern.test(c.name));
};

/** Interactive target geometry for WCAG 2.5.8 reporting. */
export const probeTargets = () => {
  const lab = window.__lab;
  return lab.interactives().map((el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const parent = el.parentElement;
    const siblingText = parent ? [...parent.childNodes].some((n) => n.nodeType === 3 && /\S/.test(n.nodeValue)) : false;
    return {
      selector: lab.selector(el), name: lab.accessibleName(el).slice(0, 60),
      x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height,
      inlineInText: cs.display.startsWith('inline') && !cs.display.includes('block') && !cs.display.includes('flex') && siblingText,
      offscreen: r.right + window.scrollX <= 0 || r.bottom + window.scrollY <= 0,
    };
  });
};

/** Registers focus-candidate elements and returns their descriptors (document order). */
export const keyboardCandidates = () => {
  const lab = window.__lab;
  const els = lab.interactives();
  window.__labFocus = els;
  return els.map((el, index) => ({
    index, selector: lab.selector(el), tag: el.tagName.toLowerCase(),
    name: lab.accessibleName(el).slice(0, 60), tabindex: el.getAttribute('tabindex'),
    href: el.getAttribute('href'),
    ariaHidden: lab.chain(el).some((n) => n.getAttribute('aria-hidden') === 'true'),
  }));
};

/** Describes the currently focused element (after a Tab press). */
export const keyboardActive = () => {
  const lab = window.__lab;
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { kind: 'document' };
  const r = el.getBoundingClientRect();
  return {
    kind: 'element',
    index: (window.__labFocus ?? []).indexOf(el),
    selector: lab.selector(el),
    tag: el.tagName.toLowerCase(),
    href: el.getAttribute('href'),
    text: lab.accessibleName(el).slice(0, 60),
    rect: { x: r.left, y: r.top, w: r.width, h: r.height },
    page: { x: r.left + window.scrollX, y: r.top + window.scrollY },
    inViewport: r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth && r.width > 0 && r.height > 0,
    focusVisible: el.matches(':focus-visible'),
    style: lab.focusStyle(el),
  };
};

/** Blurs the focused element, reads its unfocused style, and reports it. */
export const keyboardBlur = () => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  window.__labLast = el;
  el.blur();
  return true;
};
export const keyboardUnfocusedStyle = () => (window.__labLast ? window.__lab.focusStyle(window.__labLast) : null);
export const keyboardRefocus = () => { window.__labLast?.focus({ preventScroll: true }); return true; };

/** After activating the skip link: where did focus / the navigation start point go? */
export const skipLinkOutcome = ({ targetId }) => {
  const target = document.getElementById(targetId);
  const el = document.activeElement;
  const position = target && el && el !== document.body ? target.compareDocumentPosition(el) : 0;
  return {
    hash: window.location.hash,
    targetExists: Boolean(target),
    activeTag: el?.tagName?.toLowerCase() ?? null,
    activeIsTarget: el === target,
    activeInsideTarget: Boolean(target && el && target.contains(el)),
    activeAfterTargetStart: Boolean(position & Node.DOCUMENT_POSITION_FOLLOWING) || Boolean(position & Node.DOCUMENT_POSITION_CONTAINED_BY),
    activeSelector: window.__lab.selector(el),
  };
};

/** Init script (performance contexts only): buffers LCP, layout-shift and long-task entries. */
export const installPerfObservers = () => {
  window.__perf = { lcp: [], shifts: [], longTasks: [] };
  const observe = (type, sink) => {
    try {
      new PerformanceObserver((list) => list.getEntries().forEach(sink)).observe({ type, buffered: true });
    } catch (error) { window.__perf.unsupported = [...(window.__perf.unsupported ?? []), type]; }
  };
  observe('largest-contentful-paint', (e) => window.__perf.lcp.push({ t: e.startTime, size: e.size, tag: e.element?.tagName ?? null }));
  observe('layout-shift', (e) => window.__perf.shifts.push({ t: e.startTime, value: e.value, recentInput: e.hadRecentInput }));
  observe('longtask', (e) => window.__perf.longTasks.push({ t: e.startTime, d: e.duration }));
};

/** Scripted full-page scroll at a fixed speed, recording rAF frame deltas. */
export const perfScroll = ({ pxPerFrame, maxFrames }) => new Promise((resolve) => {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const start = performance.now();
  const deltas = [];
  const tick = (last, frame) => (now) => {
    if (frame > 0) deltas.push(now - last);
    const y = Math.min(max, frame * pxPerFrame);
    window.scrollTo({ left: 0, top: y, behavior: 'instant' });
    if (y >= max || frame >= maxFrames) {
      resolve({ deltas, scrollStart: start, scrollEnd: performance.now(), distancePx: y, completed: y >= max });
      return;
    }
    requestAnimationFrame(tick(now, frame + 1));
  };
  requestAnimationFrame(tick(start, 0));
});

export const perfRead = () => {
  const nav = performance.getEntriesByType('navigation')[0];
  return {
    domContentLoadedMs: nav ? nav.domContentLoadedEventEnd : null,
    loadMs: nav ? nav.loadEventEnd : null,
    domInteractiveMs: nav ? nav.domInteractive : null,
    domNodes: document.getElementsByTagName('*').length,
    scrollHeight: document.documentElement.scrollHeight,
    perf: window.__perf ?? null,
  };
};

/** Step-scrolls to a fraction of the scrollable distance (triggers scroll-linked reveals on the way). */
export const scrollToFraction = async ({ fraction, stepPx, pauseMs }) => {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const target = Math.round(max * fraction);
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (let y = window.scrollY; y < target; y += stepPx) { window.scrollTo({ left: 0, top: Math.min(target, y), behavior: 'instant' }); await wait(pauseMs); }
  window.scrollTo({ left: 0, top: target, behavior: 'instant' });
  await wait(pauseMs * 4);
  return { y: window.scrollY, max };
};

/** Runs in a blank helper page: decodes a PNG and samples background pixels under each rect set. */
export const samplePixels = async ({ dataUrl, items, maxSamples }) => {
  const image = await createImageBitmap(await (await fetch(dataUrl)).blob());
  const canvas = new OffscreenCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const lin = (c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return items.map(({ rects }) => {
    const samples = [];
    rects.forEach((rect) => {
      const x = Math.max(0, Math.floor(rect.x));
      const y = Math.max(0, Math.floor(rect.y));
      const w = Math.min(image.width - x, Math.ceil(rect.w));
      const h = Math.min(image.height - y, Math.ceil(rect.h));
      if (w <= 0 || h <= 0) return;
      const data = ctx.getImageData(x, y, w, h).data;
      const stride = Math.max(1, Math.floor(Math.sqrt((w * h) / (maxSamples / Math.max(1, rects.length)))));
      for (let py = 0; py < h; py += stride) for (let px = 0; px < w; px += stride) {
        const o = (py * w + px) * 4;
        samples.push([data[o], data[o + 1], data[o + 2], lum(data[o], data[o + 1], data[o + 2])]);
      }
    });
    if (samples.length === 0) return null;
    samples.sort((a, b) => a[3] - b[3]);
    const at = (p) => samples[Math.min(samples.length - 1, Math.floor(p * samples.length))].slice(0, 3);
    return { n: samples.length, min: at(0), p5: at(0.05), p50: at(0.5), p95: at(0.95), max: at(0.999) };
  });
};
