// Runs inside the page (serialised by Playwright). Returns raw DOM statistics and boxes.
// Kept as one self-contained function because it is evaluated in the browser context.
export const collectDomStats = ({ maxHeight, maxBoxes }) => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const doc = document.documentElement;
  const pageHeight = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0, vh);
  const all = Array.from(document.querySelectorAll('*'));
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const sy = window.scrollY;
  const sx = window.scrollX;
  const clipBox = (r) => {
    const x = Math.max(0, r.left + sx);
    const y = Math.max(0, r.top + sy);
    const x2 = Math.min(vw, r.right + sx);
    const y2 = Math.min(maxHeight, r.bottom + sy);
    return x2 > x && y2 > y ? { x, y, w: x2 - x, h: y2 - y } : null;
  };
  // Text: walk text nodes with non-whitespace content under visible parents.
  const walker = document.createTreeWalker(document.body || doc, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const textInfo = textNodes
    .map((n) => ({ n, chars: n.nodeValue.replace(/\s+/g, '').length, parent: n.parentElement }))
    .filter((t) => t.chars > 0 && t.parent && !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(t.parent.tagName) && visible(t.parent));
  const sizeHist = {};
  const familyChars = {};
  const textBoxes = [];
  textInfo.forEach((t) => {
    const cs = getComputedStyle(t.parent);
    const size = Math.round(parseFloat(cs.fontSize) * 2) / 2;
    const family = (cs.fontFamily.split(',')[0] || '').trim().replace(/^["']|["']$/g, '').toLowerCase();
    sizeHist[size] = (sizeHist[size] || 0) + t.chars;
    familyChars[family] = (familyChars[family] || 0) + t.chars;
    if (textBoxes.length < maxBoxes) {
      const range = document.createRange();
      range.selectNodeContents(t.n);
      Array.from(range.getClientRects()).forEach((r) => {
        const b = clipBox(r);
        if (b && textBoxes.length < maxBoxes) textBoxes.push(b);
      });
    }
  });
  const imageEls = all.filter((el) => {
    if (['IMG', 'VIDEO', 'CANVAS', 'PICTURE'].includes(el.tagName) || el.tagName.toLowerCase() === 'svg') return visible(el);
    const bg = getComputedStyle(el).backgroundImage;
    return bg && bg.includes('url(') && visible(el);
  });
  const imageBoxes = imageEls.slice(0, maxBoxes).map((el) => clipBox(el.getBoundingClientRect())).filter(Boolean);
  const count = (sel) => document.querySelectorAll(sel).length;
  const animations = typeof document.getAnimations === 'function' ? document.getAnimations() : [];
  const transitionEls = all.filter((el) => {
    const d = getComputedStyle(el).transitionDuration || '';
    return d.split(',').some((v) => parseFloat(v) > 0);
  }).length;
  const resources = performance.getEntriesByType('resource');
  const nav = performance.getEntriesByType('navigation')[0];
  const transfer = resources.reduce((s, r) => s + (r.transferSize || 0), 0) + (nav ? nav.transferSize || 0 : 0);
  return {
    viewport: { width: vw, height: vh },
    page_height: pageHeight,
    node_count: all.length,
    img_count: count('img'),
    svg_count: count('svg'),
    picture_or_bg_image_count: imageEls.length,
    heading_counts: { h1: count('h1'), h2: count('h2'), h3: count('h3'), h4: count('h4'), h5: count('h5'), h6: count('h6') },
    link_count: count('a[href]'),
    button_count: count('button, [role="button"], input[type="button"], input[type="submit"]'),
    form_count: count('form'),
    canvas_count: count('canvas'),
    video_count: count('video'),
    iframe_count: count('iframe'),
    webgl_contexts_requested: (window.__vxContextTypes || []).filter((t) => /webgl|webgpu/i.test(t)).length,
    canvas_context_types: Array.from(new Set(window.__vxContextTypes || [])),
    animations_running: animations.filter((a) => a.playState === 'running').length,
    animations_total: animations.length,
    elements_with_transition: transitionEls,
    text_chars_visible: textInfo.reduce((s, t) => s + t.chars, 0),
    font_size_hist_chars: sizeHist,
    font_family_chars: familyChars,
    text_boxes: textBoxes,
    image_boxes: imageBoxes,
    boxes_truncated: textBoxes.length >= maxBoxes || imageEls.length > maxBoxes,
    resource_count: resources.length,
    resource_zero_transfer_count: resources.filter((r) => !r.transferSize).length,
    transfer_bytes_resource_timing: transfer,
    nav_timing: nav
      ? { response_start_ms: nav.responseStart, dom_content_loaded_ms: nav.domContentLoadedEventEnd, load_event_end_ms: nav.loadEventEnd, dom_interactive_ms: nav.domInteractive }
      : null,
    title_length: (document.title || '').length,
    title_head: (document.title || '').slice(0, 80),
    body_text_head: ((document.body && document.body.innerText) || '').replace(/\s+/g, ' ').trim().slice(0, 200),
    lang: doc.getAttribute('lang'),
  };
};
