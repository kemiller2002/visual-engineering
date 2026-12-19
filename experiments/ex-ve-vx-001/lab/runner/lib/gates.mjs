// Pure acceptance gates: facts (from collect.mjs) -> gate results.
// Every gate returns { gate, status, measured, threshold, details[], method, limits }.
import { contrastRatio, flattenLayers, requiredContrast, worstContrast, round2 } from './colour.mjs';
import { interpretContent, matchTier, foldTypography, normaliseText, median, percentile } from './util.mjs';

const MAX_ITEMS = 15;
const cap = (items, n = MAX_ITEMS) => items.slice(0, n);
const check = (name, status, extra = {}) => ({ check: name, status, ...extra });
const passFail = (ok) => (ok ? 'pass' : 'fail');

const rollUp = (checks) =>
  checks.some((c) => c.status === 'fail')
    ? 'fail'
    : checks.some((c) => c.status === 'pass') ? 'pass' : 'not-evaluated';

const gate = (name, checks, { measured, threshold, method, limits }) => ({
  gate: name, status: rollUp(checks), measured, threshold, details: checks, method, limits,
});

// ---------------------------------------------------------------- text visibility

/** Classifies one text-node record from probeText (+ sweep). */
export const classifyNode = (node) => {
  const opacity = Math.max(node.effOpacity ?? 0, node.sweepOpacity ?? 0);
  return node.notRendered ? 'not-rendered'
    : node.closedDetails ? 'closed-details'
      : node.srOnly ? 'sr-only'
        : node.offscreen ? 'offscreen'
          : node.visibilityHidden ? 'visibility-hidden'
            : opacity < 0.1 ? 'invisible-opacity'
              : node.clipped?.full ? 'fully-clipped'
                : (node.fg?.[3] ?? 1) < 0.05 && !node.gradientText ? 'transparent-colour'
                  : 'visible';
};

const isVisible = (node) => classifyNode(node) === 'visible';
const VISUALLY_AVAILABLE = new Set(['visible', 'closed-details']);
const ASSISTIVE_ONLY = new Set(['sr-only', 'offscreen']);

/** Content strings that no visible text node (nor an assistive-only node/attribute) carries. */
export const unseenStrings = (texts, textState) => {
  const pool = (classes) => textState.nodes
    .map((node) => (classes.has(classifyNode(node)) ? node.fullText ?? node.text : ''))
    .join('');
  const visiblePool = pool(VISUALLY_AVAILABLE);
  const assistivePool = `${pool(ASSISTIVE_ONLY)} | ${(textState.attrText ?? []).join(' | ')}`;
  const unseen = texts.filter((t) => !matchTier(visiblePool, t));
  return {
    hidden: unseen.filter((t) => !matchTier(assistivePool, t)),
    assistiveOnly: unseen.filter((t) => matchTier(assistivePool, t)),
  };
};

// ---------------------------------------------------------------- contract

const LEAK_TERMS = ['variant', 'baseline', 'ablation', 'ablated', 'concept-led', 'concept a', 'concept b',
  'refined conventional', 'competent', 'ambitious', 'control condition', 'v1', 'v2', 'v3', 'v4', 'v5'];

const wordPattern = (term) =>
  new RegExp(`(^|[^a-z0-9])${term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]+')}($|[^a-z0-9])`, 'i');

export const findLeaks = (visibleText, variantJson, variantName, contentTexts) => {
  const allowed = contentTexts.join(' \n ');
  const terms = [...new Set([variantName, variantJson?.variant, variantJson?.level, ...LEAK_TERMS]
    .filter((t) => typeof t === 'string' && t.trim().length > 1))];
  return terms.filter((term) => wordPattern(term).test(visibleText) && !wordPattern(term).test(allowed));
};

export const contractGate = (facts) => {
  const content = interpretContent(facts.content ?? {});
  const scan = facts.staticScan;
  const visible = `${facts.structure.bodyInnerText}\n${facts.structure.title}\n${(facts.attrText ?? []).join('\n')}`;
  const leaks = findLeaks(visible, facts.variantJson, facts.variant.variant, content.texts);
  const staticRefs = [...scan.externalRefs.map((r) => `<${r.tag}> ${r.ref}`), ...scan.cssUrls.map((u) => `url(${u})`), ...scan.imports];
  const vj = facts.variantJson;
  const vjProblems = !vj ? ['variant.json missing or not valid JSON'] : [
    vj.variant !== facts.variant.variant && `variant "${vj.variant}" != directory "${facts.variant.variant}"`,
    vj.brief !== facts.variant.brief && `brief "${vj.brief}" != directory "${facts.variant.brief}"`,
    !vj.level && 'level missing',
  ].filter(Boolean);
  const extraFiles = facts.files.filter((f) => !['index.html', 'variant.json'].includes(f) && !f.startsWith('.'));
  const checks = [
    check('zero-network-requests', passFail(facts.requests.length === 0), { measured: facts.requests.length, items: cap(facts.requests) }),
    check('single-file-no-external-references', passFail(staticRefs.length === 0), { measured: staticRefs.length, items: cap(staticRefs) }),
    check('variant-json', passFail(vjProblems.length === 0), { items: vjProblems }),
    check('no-evaluation-leak', passFail(leaks.length === 0), { items: leaks }),
    check('network-apis-in-source', 'info', { items: scan.scriptCalls, note: 'Static mention of network APIs; blocked and recorded at run time if called.' }),
    check('extra-files-in-variant-directory', 'info', { items: extraFiles }),
    check('page-errors', 'info', { items: cap([...new Set(facts.consoleErrors)]) }),
  ];
  return gate('contract', checks, {
    measured: { networkRequests: facts.requests.length, staticExternalRefs: staticRefs.length, leakTerms: leaks.length },
    threshold: { networkRequests: 0, staticExternalRefs: 0, leakTerms: 0 },
    method: 'All requests except the document itself are aborted and recorded across every emulated state (desktop, mobile, reduced-motion, text-200, zoom, JS-off, perf), including during scroll and keyboard traversal. Static scan of src/href/url()/@import. Leak scan of innerText, <title> and text attributes for the variant directory name, declared level and a fixed term list, ignoring terms that occur in content.json.',
    limits: 'Requests triggered only by pointer hover/click or by timers later than the observation window are not seen. Leak scan is lexical; a visual hint (e.g. a badge drawn in SVG paths) is not detected. HTML comments and class names are not treated as visible.',
  });
};

// ---------------------------------------------------------------- content parity

export const textPresence = (texts, haystack) =>
  texts.map((text) => ({ text, tier: matchTier(haystack, text) }));

export const contentParityGate = (facts) => {
  if (!facts.content) {
    return gate('content-parity', [check('content-json', 'not-evaluated', { note: 'content.json not found for brief' })],
      { measured: null, threshold: null, method: 'n/a', limits: 'n/a' });
  }
  const content = interpretContent(facts.content);
  const haystack = `${facts.domText} | ${(facts.attrText ?? []).join(' | ')}`;
  const presence = textPresence(content.texts, haystack);
  const missing = presence.filter((p) => !p.tier).map((p) => p.text.slice(0, 100));
  const tierCounts = presence.reduce((acc, p) => ({ ...acc, [p.tier ?? 'missing']: (acc[p.tier ?? 'missing'] ?? 0) + 1 }), {});
  const ids = new Set(facts.structure.ids);
  const missingAnchors = content.anchors.filter((id) => !ids.has(id));
  const missingItemIds = content.itemIds.filter((id) => !ids.has(id));
  const cta = facts.structure.cta;
  const rendered = cta.filter((c) => c.rendered);
  const labels = [...new Set(cta.map((c) => foldTypography(c.label)))];
  const ctaLabelOk = content.ctaLabel === null || (labels.length === 1 && labels[0] === foldTypography(content.ctaLabel));
  const internal = facts.structure.links.filter((l) => l.internal);
  const broken = internal.filter((l) => !l.resolves).map((l) => `${l.selector} -> ${l.href}`);
  const navTargets = new Set(facts.structure.links.filter((l) => l.inNav && l.internal).map((l) => decodeURIComponent(l.href.slice(1))));
  const navAnchors = (facts.content.nav ?? []).map((n) => n.anchor_id ?? n.anchor ?? n.id).filter(Boolean);
  const missingNav = navAnchors.filter((id) => !navTargets.has(id));
  const navLabels = (facts.content.nav ?? []).map((n) => n.label).filter(Boolean);
  const navLinkTexts = facts.structure.links.filter((l) => l.inNav).map((l) => foldTypography(l.text));
  const missingNavLabels = navLabels.filter((label) => !navLinkTexts.some((t) => t.includes(foldTypography(label))));
  const seen = unseenStrings(content.texts, facts.text.desktop);
  const mobileCta = facts.mobileStructure.cta.filter((c) => c.rendered).length;
  const checks = [
    check('all-content-strings-present', passFail(missing.length === 0), { measured: `${presence.length - missing.length}/${presence.length}`, tiers: tierCounts, items: cap(missing) }),
    check('required-anchor-ids', passFail(missingAnchors.length === 0), { required: content.anchors, items: missingAnchors }),
    check('primary-cta-present', passFail(rendered.length >= 1 && mobileCta >= 1), { measured: { desktopRendered: rendered.length, mobileRendered: mobileCta, total: cta.length } }),
    check('primary-cta-single-family-same-label', passFail(cta.length >= 1 && labels.length === 1 && ctaLabelOk), { labels, expected: content.ctaLabel }),
    check('in-page-links-resolve', passFail(broken.length === 0), { measured: `${internal.length - broken.length}/${internal.length}`, items: cap(broken) }),
    check('nav-destinations', passFail(missingNav.length === 0 && missingNavLabels.length === 0), { requiredAnchors: navAnchors, missingAnchors: missingNav, missingLabels: missingNavLabels }),
    check('item-ids-present', 'info', { items: missingItemIds, note: 'ids under "id" keys in content.json; reported, not required by the lab contract.' }),
    check('strings-not-visibly-rendered-desktop', 'info', { hidden: cap(seen.hidden.map((t) => t.slice(0, 80))), assistiveOnly: cap(seen.assistiveOnly.map((t) => t.slice(0, 80))), note: 'Reported here; the reduced-motion gate fails on the same test in the reduced-motion and JS-disabled states.' }),
  ];
  return gate('content-parity', checks, {
    measured: { strings: presence.length, missing: missing.length, tiers: tierCounts, missingAnchors: missingAnchors.length, ctaElements: cta.length, brokenLinks: broken.length },
    threshold: { missing: 0, missingAnchors: 0, ctaLabels: 1, brokenLinks: 0 },
    method: 'Every string in content.json `texts` (or every non-structural string leaf) is searched in the concatenated DOM text nodes plus aria-label/alt/title/placeholder/value attributes, after NFC + whitespace normalisation; fallback tiers fold typographic quotes/dashes and then ignore whitespace (tiers are reported). Anchor ids from anchor_id keys; [data-cta="primary"] accessible names compared; every a[href^="#"] must resolve.',
    limits: 'Presence in the DOM, not legibility or prominence. Order and hierarchy changes are not assessed. A string split by inserted characters fails. Extra text added by a variant is not detected.',
  });
};

// ---------------------------------------------------------------- semantics

export const headingSkips = (headings) =>
  headings.slice(1).map((h, i) => ({ from: headings[i], to: h })).filter(({ from, to }) => to.level - from.level > 1);

export const semanticsGate = (facts) => {
  const s = facts.structure;
  const h1 = s.headings.filter((h) => h.level === 1);
  const skips = headingSkips(s.headings).map(({ from, to }) => `h${from.level} "${from.text}" -> h${to.level} "${to.text}"`);
  const lm = s.landmarks;
  const badGraphics = s.graphics.filter((g) => !g.ok).map((g) => g.selector);
  const domNameless = s.controls.filter((c) => !c.name).map((c) => c.selector);
  const axNameless = facts.ax.nameless.map((n) => `${n.role}: ${n.selector}`);
  const skip = facts.keyboard.skip;
  const firstStop = facts.keyboard.stops[0];
  const skipNamed = Boolean(firstStop && /skip/i.test(firstStop.text ?? ''));
  const skipWorks = Boolean(skip && skipNamed && skip.visibleWhenFocused && skip.afterEnter.targetExists &&
    (skip.afterEnter.activeIsTarget || skip.afterEnter.activeInsideTarget || skip.afterTab.activeInsideTarget ||
      (skip.afterEnter.hash === `#${skip.targetId}` && skip.afterTab.activeAfterTargetStart)));
  const checks = [
    check('exactly-one-h1', passFail(h1.length === 1), { measured: h1.length }),
    check('heading-order-no-skipped-levels', passFail(skips.length === 0), { measured: s.headings.map((h) => h.level).join(' '), items: skips }),
    check('first-heading-is-h1', 'info', { measured: s.headings[0]?.level ?? null }),
    check('landmarks', passFail(lm.header >= 1 && lm.nav >= 1 && lm.main === 1 && lm.footer >= 1), { measured: lm, elements: s.landmarkElements ?? null, note: 'header/footer count only when not nested in article, aside, main, nav or section (otherwise they are not banner/contentinfo landmarks).' }),
    check('lang-attribute', passFail(Boolean(s.lang && s.lang.trim())), { measured: s.lang }),
    check('title', passFail(Boolean(s.title && s.title.trim())), { measured: s.title }),
    check('skip-link-works', passFail(skipWorks), { measured: skip, firstTabStop: firstStop ? { selector: firstStop.selector, name: firstStop.text } : null }),
    check('graphics-named-or-hidden', passFail(badGraphics.length === 0), { measured: `${s.graphics.length - badGraphics.length}/${s.graphics.length}`, items: cap(badGraphics) }),
    check('controls-have-accessible-names-dom', passFail(domNameless.length === 0), { measured: `${s.controls.length - domNameless.length}/${s.controls.length}`, items: cap(domNameless) }),
    check('controls-and-images-have-names-ax-tree', facts.ax.available ? passFail(axNameless.length === 0) : 'not-evaluated',
      { measured: facts.ax.available ? `${facts.ax.checked - axNameless.length}/${facts.ax.checked}` : facts.ax.error, roles: facts.ax.roleCounts, items: cap(axNameless) }),
    check('unique-ids', passFail(s.duplicateIds.length === 0), { items: s.duplicateIds }),
  ];
  return gate('semantics', checks, {
    measured: { h1: h1.length, headingSkips: skips.length, landmarks: lm, graphics: s.graphics.length, unnamedGraphics: badGraphics.length, namelessControls: new Set([...domNameless, ...axNameless]).size },
    threshold: { h1: 1, headingSkips: 0, landmarks: 'header>=1, nav>=1, main=1, footer>=1', unnamedGraphics: 0, namelessControls: 0 },
    method: 'DOM inspection for headings, landmarks, lang, title, ids; graphics (img/svg/canvas/role=img) must be aria-hidden/presentational, alt="", or named (an SVG containing links or controls is treated as an interactive container and exempt; its controls must be named); control names from a DOM approximation of accname and, independently, from the Chromium accessibility tree (CDP Accessibility.getFullAXTree) for link/button/form-control/image roles; the first Tab stop must be a link named "skip…" that is visible when focused; it is activated with Enter and followed by one Tab, and focus must land in or after its target.',
    limits: 'Does not judge whether names, alt text or heading wording are meaningful, whether landmarks are used sensibly, or how a screen reader announces the page. Top-level header/footer detection is structural. ARIA misuse beyond these checks is not examined.',
  });
};

// ---------------------------------------------------------------- contrast

/** Decides the contrast measurement for a single text node record. */
export const measureNodeContrast = (node) => {
  const required = requiredContrast(node.fontSize, node.fontWeight);
  const base = { selector: node.selector, text: node.text.slice(0, 60), fontSize: node.fontSize, fontWeight: node.fontWeight, required };
  const cls = classifyNode(node);
  if (cls !== 'visible') return { ...base, outcome: 'skipped', reason: cls };
  if (node.ariaHidden) return { ...base, outcome: 'skipped', reason: 'aria-hidden (treated as decoration)' };
  if (node.gradientText) return { ...base, outcome: 'not-evaluated', reason: 'background-clip:text (gradient text)' };
  const opacityNow = Math.min(1, node.effOpacity ?? 1);
  const scrollDependent = (node.sweepOpacity ?? opacityNow) - opacityNow > 0.05;
  const opacity = Math.min(1, Math.max(opacityNow, node.sweepOpacity ?? 0));
  const fg = [node.fg[0], node.fg[1], node.fg[2], node.fg[3] * opacity];
  if (fg[3] < 0.05) return { ...base, outcome: 'not-evaluated', reason: 'transparent text colour' };
  const computed = node.bg.resolved ? contrastRatio(fg, flattenLayers(node.bg.layers)) : null;
  const sampled = node.pixels ? worstContrast(fg, [[...node.pixels.p5, 1], [...node.pixels.p95, 1]]) : null;
  if (scrollDependent && computed === null)
    return { ...base, outcome: 'not-evaluated', reason: 'scroll-dependent opacity over unresolved background' };
  const useComputed = computed !== null && (sampled === null || scrollDependent || Math.abs(sampled - computed) <= 0.5);
  if (!useComputed && sampled === null) return { ...base, outcome: 'not-evaluated', reason: `unresolved background (${node.bg.reason}) outside sampled area` };
  const ratio = useComputed ? computed : sampled;
  return {
    ...base,
    outcome: ratio >= required ? 'pass' : 'fail',
    ratio: round2(ratio),
    method: useComputed ? 'computed' : computed === null ? 'pixel-sampled' : 'pixel-sampled (computed styles disagreed)',
    computedRatio: computed === null ? null : round2(computed),
    sampledRatio: sampled === null ? null : round2(sampled),
    fg: fg.map((v, i) => (i < 3 ? Math.round(v) : round2(v))),
    background: useComputed ? flattenLayers(node.bg.layers).slice(0, 3).map(Math.round) : { p5: node.pixels.p5, p95: node.pixels.p95 },
    bgReason: node.bg.reason,
  };
};

const contrastState = (textState) => {
  const results = textState.nodes.map(measureNodeContrast);
  const evaluated = results.filter((r) => r.outcome === 'pass' || r.outcome === 'fail');
  const failing = evaluated.filter((r) => r.outcome === 'fail').sort((a, b) => a.ratio / a.required - b.ratio / b.required);
  const reasons = (outcome) => results.filter((r) => r.outcome === outcome)
    .reduce((acc, r) => ({ ...acc, [r.reason.split(' (')[0].split(':')[0]]: (acc[r.reason.split(' (')[0].split(':')[0]] ?? 0) + 1 }), {});
  return {
    textNodes: results.length, evaluated: evaluated.length, failing: failing.length,
    pixelSampled: evaluated.filter((r) => r.method !== 'computed').length,
    notEvaluated: reasons('not-evaluated'), skipped: reasons('skipped'),
    worstRatio: evaluated.length ? Math.min(...evaluated.map((r) => r.ratio)) : null,
    offenders: cap(failing),
  };
};

export const contrastGate = (facts) => {
  const states = { desktop: contrastState(facts.text.desktop), mobile: contrastState(facts.text.mobile) };
  const checks = Object.entries(states).flatMap(([name, s]) => [
    check(`text-contrast-${name}`, s.evaluated === 0 ? 'not-evaluated' : passFail(s.failing === 0),
      { measured: { evaluated: s.evaluated, failing: s.failing, worstRatio: s.worstRatio, pixelSampled: s.pixelSampled }, items: s.offenders }),
    check(`not-evaluated-${name}`, 'info', { notEvaluated: s.notEvaluated, skipped: s.skipped }),
  ]);
  const summary = ({ offenders, ...rest }) => rest;
  return gate('contrast', checks, {
    measured: { desktop: summary(states.desktop), mobile: summary(states.mobile) },
    threshold: { normalText: 4.5, largeText: 3, largeTextDefinition: '>= 24 CSS px, or >= 18.66 CSS px at weight >= 700' },
    method: 'For every visible text node: computed colour (fill for SVG text, -webkit-text-fill-color when set) times effective ancestor opacity, against the effective background. "computed": ancestor background-color layers alpha-composited down to the first opaque layer (white canvas at the root). "pixel-sampled": when a background-image/gradient, filter, blend, opacity<1, SVG or positioned/transformed ancestor intervenes, or when the two methods differ by more than 0.5, the rendered background behind the text is sampled from a full-page screenshot taken with all text colour made transparent (central 70 % of each line box, 5th and 95th luminance percentiles) and the worse of the two contrasts is reported.',
    limits: 'Default state only: hover, focus, active, visited, placeholder and pseudo-element text are not measured. Text beyond the full-page cap, gradient (background-clip:text) text and text over scroll-dependent opacity are not evaluated and are listed. aria-hidden text is treated as decoration and skipped. Percentile sampling can miss a small high-risk region of a busy image (false negative) and can include an adjacent border or icon (false positive). Text shadows and strokes that aid legibility are ignored. WCAG 2 contrast is a threshold metric, not a legibility measure.',
  });
};

// ---------------------------------------------------------------- keyboard

const INDICATOR_KEYS = ['outlineStyle', 'outlineWidth', 'outlineColor', 'outlineOffset', 'boxShadow', 'backgroundColor', 'color',
  'borderTopColor', 'borderBottomColor', 'borderBottomWidth', 'textDecorationLine', 'textDecorationColor', 'transform', 'opacity', 'clipPath'];

const OUTLINE_DETAIL = new Set(['outlineWidth', 'outlineColor', 'outlineOffset']);

/** Indicator properties that differ; outline width/colour/offset only count when an outline is drawn. */
export const styleChanged = (focused, unfocused) =>
  Boolean(focused && unfocused) && INDICATOR_KEYS
    .filter((k) => focused[k] !== unfocused[k])
    .filter((k) => !OUTLINE_DETAIL.has(k) || (focused.outlineStyle !== 'none' && focused.outlineStyle !== undefined));

export const keyboardGate = (facts) => {
  const k = facts.keyboard;
  const candidates = k.candidates.filter((c) => !c.ariaHidden);
  if (candidates.length === 0) {
    return gate('keyboard', [check('interactive-elements', 'not-evaluated', { note: 'no interactive elements found' })],
      { measured: { candidates: 0 }, threshold: null, method: 'n/a', limits: 'n/a' });
  }
  const reached = new Set(k.stops.map((s) => s.index).filter((i) => i >= 0));
  const unreachable = candidates.filter((c) => !reached.has(c.index)).map((c) => `${c.selector} "${c.name}"`);
  const order = k.stops.map((s) => s.index).filter((i) => i >= 0);
  const domInversions = order.slice(1).filter((v, i) => v < order[i]).length;
  const backJumps = k.stops.slice(1).filter((s, i) => s.page.y < k.stops[i].page.y - 200).length;
  const backJumpLimit = Math.max(2, Math.floor(k.stops.length * 0.25));
  const indicator = k.stops.map((s) => {
    const changed = styleChanged(s.style, s.unfocusedStyle) || [];
    // Rendered evidence wins: a pixel change with no style change on the element itself means the
    // indicator is drawn on a descendant or pseudo-element (e.g. an SVG shape inside a link).
    const ok = s.inViewport && s.pixelChanged !== false && (s.pixelChanged === true || changed.length > 0);
    return { selector: s.selector, ok, inViewport: s.inViewport, changedProperties: changed, pixelChanged: s.pixelChanged, outline: `${s.style.outlineStyle} ${s.style.outlineWidth} ${s.style.outlineColor}` };
  });
  const noIndicator = indicator.filter((i) => !i.ok);
  const first = k.stops[0];
  const skipFirst = Boolean(first && first.tag === 'a' && first.href?.startsWith('#') && first.href.length > 1 && /skip/i.test(first.text) && k.skip?.afterEnter.targetExists);
  const checks = [
    check('all-interactive-elements-reachable', passFail(unreachable.length === 0), { measured: `${candidates.length - unreachable.length}/${candidates.length}`, items: cap(unreachable) }),
    check('focus-order-follows-dom', passFail(domInversions === 0), { measured: { domOrderInversions: domInversions } }),
    check('focus-order-visual-backward-jumps', passFail(backJumps <= backJumpLimit), { measured: backJumps, threshold: backJumpLimit }),
    check('focus-indicator-visible', passFail(noIndicator.length === 0), { measured: `${indicator.length - noIndicator.length}/${indicator.length}`, items: cap(noIndicator) }),
    check('no-keyboard-trap', passFail(k.wrapped && !k.hitCap), { measured: { tabStops: k.stops.length, wrapped: k.wrapped } }),
    check('skip-link-is-first-stop', passFail(skipFirst), { measured: first ? { selector: first.selector, text: first.text, href: first.href } : null }),
  ];
  return gate('keyboard', checks, {
    measured: { candidates: candidates.length, tabStops: k.stops.length, unreachable: unreachable.length, withoutVisibleIndicator: noIndicator.length, domOrderInversions: domInversions, visualBackwardJumps: backJumps },
    threshold: { unreachable: 0, withoutVisibleIndicator: 0, domOrderInversions: 0, visualBackwardJumps: `<= max(2, 25% of stops)` },
    method: 'Real Tab key presses at 1440x900 from a fresh document until focus returns to the document or first stop (cap 150). Each stop: must be in the viewport once scrolling has settled, and a clipped screenshot (10 px padding, animations frozen) must differ between focused and blurred. Computed outline/box-shadow/background/colour/border/text-decoration/transform differences on the element are recorded; a computed change with no pixel change fails (indicator declared but not rendered), a pixel change with no computed change on the element passes (indicator drawn on a descendant or pseudo-element). Reachability is checked against rendered a[href]/button/input/select/textarea/summary/[role]/[onclick] elements.',
    limits: 'Forward Tab only (no Shift+Tab, arrow-key widgets, Escape, or activation of controls other than the skip link). Indicator visibility means "some rendered change", not WCAG 2.4.11/2.4.13 area or 3:1 contrast. Desktop viewport only. Custom widgets that manage focus (roving tabindex) can be reported unreachable. Does not show that the page is operable by a real keyboard or switch user.',
  });
};

// ---------------------------------------------------------------- layout helpers

const layoutProblems = (textState) => {
  const live = textState.nodes.filter((n) => !n.ariaHidden && !n.notRendered && !n.srOnly && !n.offscreen && !n.visibilityHidden &&
    Math.max(n.effOpacity ?? 0, n.sweepOpacity ?? 0) >= 0.1 && !n.closedDetails);
  const clipped = live.filter((n) => n.clipped).map((n) => ({ selector: n.selector, text: n.text.slice(0, 50), clippedBy: n.clipped.by, exceedPx: n.clipped.exceedPx, fully: n.clipped.full }));
  const cut = live.filter((n) => n.cutByViewport).map((n) => ({ selector: n.selector, text: n.text.slice(0, 50) }));
  const m = textState.metrics;
  return { overflowPx: Math.max(0, m.scrollWidth - m.clientWidth), clipped, cut, metrics: m, live };
};

const shrink = (r) => ({ x: r.x, y: r.y + r.h * 0.2, w: r.w, h: r.h * 0.6 });
const intersection = (a, b) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

/** Pairs of different text nodes whose (vertically shrunk) line boxes overlap materially. */
export const textOverlaps = (nodes, minShare = 0.15) => {
  const visiblePart = (r, box) => {
    if (!box) return r;
    const x = Math.max(r.x, box.x);
    const y = Math.max(r.y, box.y);
    return { x, y, w: Math.min(r.x + r.w, box.x + box.w) - x, h: Math.min(r.y + r.h, box.y + box.h) - y };
  };
  const boxes = nodes.flatMap((n) => n.rects.map((r) => visiblePart(r, n.clipped?.box)).filter((r) => r.w > 0 && r.h > 0).map((r) => ({ node: n, r: shrink(r) })))
    .sort((a, b) => a.r.y - b.r.y);
  const pairs = boxes.flatMap((a, i) => {
    const found = [];
    for (let j = i + 1; j < boxes.length && boxes[j].r.y < a.r.y + a.r.h; j += 1) {
      const b = boxes[j];
      if (b.node === a.node) continue;
      const area = intersection(a.r, b.r);
      if (area >= 16 && area >= minShare * Math.min(a.r.w * a.r.h, b.r.w * b.r.h)) found.push([a.node, b.node]);
    }
    return found;
  });
  const key = ([a, b]) => [a.index, b.index].sort((x, y) => x - y).join(':');
  return [...new Map(pairs.map((p) => [key(p), p])).values()]
    .map(([a, b]) => ({ a: a.selector, aText: a.text.slice(0, 40), b: b.selector, bText: b.text.slice(0, 40) }));
};

// ---------------------------------------------------------------- reflow-390

/** Targets smaller than 24x24 CSS px that do not meet the WCAG 2.5.8 inline or spacing exceptions. */
export const undersizedTargets = (targets, min = 24) => {
  const live = targets.filter((t) => !t.offscreen && t.w > 0 && t.h > 0);
  const small = live.filter((t) => t.w < min || t.h < min);
  const centred = (t) => ({ x: t.x + t.w / 2 - min / 2, y: t.y + t.h / 2 - min / 2, w: min, h: min });
  const violates = (t) => !t.inlineInText && live.some((o) => o !== t && intersection(centred(t), (o.w < min || o.h < min) ? centred(o) : o) > 0);
  return {
    total: live.length, small: small.length, inlineExempt: small.filter((t) => t.inlineInText).length,
    spacingExempt: small.filter((t) => !t.inlineInText && !violates(t)).length,
    violations: small.filter(violates).map((t) => ({ selector: t.selector, name: t.name, w: Math.round(t.w), h: Math.round(t.h) })),
  };
};

export const reflowGate = (facts) => {
  const p = layoutProblems(facts.text.mobile);
  const targets = undersizedTargets(facts.targets.mobile);
  const checks = [
    check('no-horizontal-document-overflow', passFail(p.overflowPx <= 1), { measured: { scrollWidth: p.metrics.scrollWidth, clientWidth: p.metrics.clientWidth, overflowPx: p.overflowPx } }),
    check('no-text-cut-by-viewport-edge', passFail(p.cut.length === 0), { measured: p.cut.length, items: cap(p.cut) }),
    check('no-text-clipped-by-overflow', passFail(p.clipped.length === 0), { measured: p.clipped.length, items: cap(p.clipped) }),
    check('tap-targets-24px-advisory', 'info', { measured: { targets: targets.total, under24: targets.small, inlineExempt: targets.inlineExempt, spacingExempt: targets.spacingExempt, violations: targets.violations.length }, items: cap(targets.violations),
      note: 'WCAG 2.5.8 Target Size (Minimum), reported only: the lab stimulus contract does not list target size, so it does not change gate status.' }),
  ];
  return gate('reflow-390', checks, {
    measured: { viewport: `${p.metrics.innerWidth}x${p.metrics.innerHeight}`, overflowPx: p.overflowPx, textCutByViewport: p.cut.length, clippedText: p.clipped.length, targetSizeViolations: targets.violations.length },
    threshold: { overflowPx: '<= 1', textCutByViewport: 0, clippedText: 0, targetSizeViolations: 'advisory (24x24 CSS px)' },
    method: '390x844 viewport, DSF 1, touch enabled. Document scrollWidth vs clientWidth; text-node line boxes compared with the viewport edge (catches overflow hidden on the root) and with every overflow:hidden/clip ancestor (2 px tolerance; scrollable ancestors accepted). aria-hidden, visually-hidden and closed-<details> text excluded.',
    limits: 'One width (not 320 px, WCAG 1.4.10\'s reference). No device emulation beyond viewport/touch, no on-screen keyboard, no orientation change. Clipping of non-text content and overlap of text by other boxes are not detected. Absolutely positioned text is compared with ancestors that may not be its containing block.',
  });
};

// ---------------------------------------------------------------- text-200

export const text200Gate = (facts) => {
  const base = facts.text.desktop.nodes;
  const big = facts.text.text200.nodes;
  const comparable = base.length === big.length;
  const ratios = comparable ? big.map((n, i) => (base[i].fontSize > 0 ? n.fontSize / base[i].fontSize : null)).filter((r) => r !== null) : [];
  const scaledShare = ratios.length ? ratios.filter((r) => r >= 1.9).length / ratios.length : null;
  const evaluate = (state, baselineOverlaps) => {
    const p = layoutProblems(state);
    const overlaps = textOverlaps(p.live);
    const known = new Set((baselineOverlaps ?? []).map((o) => `${o.a}|${o.b}`));
    return { ...p, overlaps: overlaps.map((o) => ({ ...o, alsoAt100: known.has(`${o.a}|${o.b}`) })) };
  };
  const baseline = textOverlaps(layoutProblems(facts.text.desktop).live);
  const root = evaluate(facts.text.text200, baseline);
  const zoom = evaluate(facts.text.zoomEquivalent, baseline);
  const mobile = evaluate(facts.text.text200Mobile, baseline);
  const block = (prefix, s, status) => [
    check(`${prefix}:no-horizontal-overflow`, status(s.overflowPx <= 1), { measured: { scrollWidth: s.metrics.scrollWidth, clientWidth: s.metrics.clientWidth, overflowPx: s.overflowPx } }),
    check(`${prefix}:no-clipped-text`, status(s.clipped.length === 0 && s.cut.length === 0), { measured: { clipped: s.clipped.length, cutByViewport: s.cut.length }, items: cap([...s.clipped, ...s.cut]) }),
    check(`${prefix}:no-overlapping-text`, status(s.overlaps.length === 0), { measured: s.overlaps.length, items: cap(s.overlaps) }),
  ];
  const advisory = () => 'info';
  const checks = [
    check('root-font-200:text-actually-scaled', 'info', { measured: { comparable, shareOfTextNodesScaledAtLeast1_9x: scaledShare === null ? null : round2(scaledShare), medianScale: ratios.length ? round2(median(ratios)) : null, ...facts.text200Method },
      note: 'Low share means the page sizes text in px/vw; the root-font method then under-tests and the zoom-equivalent sub-checks carry the gate.' }),
    ...block('root-font-200@1440', root, passFail),
    ...block('zoom-200-equivalent@720', zoom, passFail),
    ...block('root-font-200@390-advisory', mobile, advisory),
    check('overlaps-at-100-percent-baseline', 'info', { measured: baseline.length, items: cap(baseline) }),
  ];
  return gate('text-200', checks, {
    measured: {
      scaledShare: scaledShare === null ? null : round2(scaledShare),
      rootFont1440: { overflowPx: root.overflowPx, clipped: root.clipped.length + root.cut.length, overlaps: root.overlaps.length },
      zoomEquivalent720: { overflowPx: zoom.overflowPx, clipped: zoom.clipped.length + zoom.cut.length, overlaps: zoom.overlaps.length },
      rootFont390Advisory: { overflowPx: mobile.overflowPx, clipped: mobile.clipped.length + mobile.cut.length, overlaps: mobile.overlaps.length },
    },
    threshold: { overflowPx: '<= 1', clipped: 0, overlaps: 0 },
    method: 'Two emulations, both must pass. (a) root-font-200: the computed root font-size is read and html{font-size:<2x>px !important} injected at 1440x900 (text-only enlargement for rem/em/%-sized text). (b) zoom-200-equivalent: a 720x450 CSS px viewport at DSF 2, the layout Chromium produces at 200 % browser zoom in a 1440x900 window. Overlap heuristic: line boxes of different text nodes, each shrunk to its central 60 % height, intersecting by >= 15 % of the smaller box. Clipping as in reflow-390. A 390 px root-font-200 run is reported as advisory.',
    limits: 'Root-font injection does not enlarge px- or viewport-sized text (share scaled is reported) and is not the same as a browser minimum-font-size or OS text-scale setting. The overlap heuristic ignores aria-hidden text, cannot see text covered by non-text boxes, and can flag intentional layered type. No judgement of whether the enlarged layout remains usable or readable.',
  });
};

// ---------------------------------------------------------------- reduced motion

const FADE_ONLY = new Set(['opacity', 'color', 'backgroundColor', 'borderColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor',
  'visibility', 'fill', 'stroke', 'outlineColor', 'boxShadow', 'textDecorationColor']);

export const offendingReducedAnimations = (animations) =>
  animations
    .filter((a) => a.playState === 'running' && !a.scrollDriven && !a.targetHidden)
    .filter((a) => a.iterations === 'infinite' || (a.durationMs ?? 0) > 500 || !a.properties.every((p) => FADE_ONLY.has(p)) && (a.durationMs ?? 0) > 200)
    .map((a) => ({ selector: a.selector, name: a.name, kind: a.kind, durationMs: a.durationMs, iterations: a.iterations, properties: a.properties }));

export const reducedMotionGate = (facts) => {
  const content = facts.content ? interpretContent(facts.content) : null;
  const m = facts.motion.reduced;
  const dedupe = (items) => [...new Map(items.map((i) => [`${i.selector}|${i.name}`, i])).values()];
  const offending = dedupe([...offendingReducedAnimations(m.animations), ...offendingReducedAnimations(m.afterScroll)]);
  const invisibleNodes = (state) => state.nodes
    .filter((n) => !n.ariaHidden && ['invisible-opacity', 'visibility-hidden', 'fully-clipped', 'transparent-colour'].includes(classifyNode(n)))
    .map((n) => ({ selector: n.selector, text: n.text.slice(0, 50), why: classifyNode(n) }));
  const beforeScrollInvisible = facts.text.reducedBeforeScroll.nodes
    .filter((n) => !n.ariaHidden && !n.notRendered && !n.srOnly && !n.offscreen && ((n.effOpacity ?? 1) < 0.1 || n.visibilityHidden)).length;
  const reducedUnseen = content ? unseenStrings(content.texts, facts.text.reduced) : null;
  const noJsUnseen = content ? unseenStrings(content.texts, facts.text.noJs) : null;
  const noJsHaystack = `${facts.noJs.domText} | ${facts.noJs.attrText.join(' | ')}`;
  const noJsMissing = content ? content.texts.filter((t) => !matchTier(noJsHaystack, t)) : [];
  const noJsAnchors = content ? content.anchors.filter((id) => !facts.noJs.structure.ids.includes(id)) : [];
  const noJsCta = facts.noJs.structure.cta.filter((c) => c.rendered).length;
  const na = (fn) => (content ? fn() : 'not-evaluated');
  const short = (xs) => cap(xs.map((t) => t.slice(0, 80)));
  const checks = [
    check('no-long-running-animation-under-reduced-motion', passFail(offending.length === 0), { measured: { runningAtSample: m.animations.filter((a) => a.playState === 'running').length, runningAfterScroll: m.afterScroll.filter((a) => a.playState === 'running').length, offending: offending.length }, items: cap(offending) }),
    check('rendering-is-static-under-reduced-motion', passFail(m.pixelsStable), { measured: { foldPixelsIdenticalAcrossThreeShots: m.pixelsStable } }),
    check('content-visible-after-scroll-under-reduced-motion', na(() => passFail(reducedUnseen.hidden.length === 0)), { hidden: short(reducedUnseen?.hidden ?? []), assistiveOnly: short(reducedUnseen?.assistiveOnly ?? []) }),
    check('content-invisible-before-any-scroll-advisory', 'info', { measured: beforeScrollInvisible, note: 'Text nodes at opacity < 0.1 or visibility:hidden on load under reduced motion (i.e. waiting for a scroll trigger).' }),
    check('invisible-text-nodes-after-scroll-advisory', 'info', { measured: invisibleNodes(facts.text.reduced).length, items: cap(invisibleNodes(facts.text.reduced)) }),
    check('js-disabled:content-strings-present', na(() => passFail(noJsMissing.length === 0)), { measured: content ? `${content.texts.length - noJsMissing.length}/${content.texts.length}` : null, items: short(noJsMissing) }),
    check('js-disabled:content-visible', na(() => passFail(noJsUnseen.hidden.length === 0)), { hidden: short(noJsUnseen?.hidden ?? []), assistiveOnly: short(noJsUnseen?.assistiveOnly ?? []) }),
    check('js-disabled:anchors-and-cta', na(() => passFail(noJsAnchors.length === 0 && noJsCta >= 1)), { missingAnchors: noJsAnchors, renderedCta: noJsCta }),
    check('js-disabled:invisible-text-nodes-advisory', 'info', { measured: invisibleNodes(facts.text.noJs).length, items: cap(invisibleNodes(facts.text.noJs)) }),
  ];
  return gate('reduced-motion', checks, {
    measured: { offendingAnimations: offending.length, pixelsStable: m.pixelsStable, hiddenStringsReduced: reducedUnseen?.hidden.length ?? null, hiddenStringsNoJs: noJsUnseen?.hidden.length ?? null, missingStringsNoJs: noJsMissing.length, invisibleBeforeScroll: beforeScrollInvisible },
    threshold: { offendingAnimations: 0, pixelsStable: true, hiddenStrings: 0, missingStringsNoJs: 0 },
    method: 'prefers-reduced-motion: reduce emulated at 1440x900. document.getAnimations() sampled ~2.2 s after load and again after a full scroll sweep; an animation offends if it is still running and is infinite, longer than 500 ms, or longer than 200 ms while animating anything other than colour/opacity (scroll-driven timelines and hidden targets excluded). Three above-fold screenshots at irregular intervals (370 ms, 530 ms) must be byte-identical. Visibility: the page is swept in quarter-viewport steps (twice) and each text node keeps its maximum effective opacity while in view; a content.json string fails if no visible node carries it. The same string-level visibility and presence checks are repeated with JavaScript disabled.',
    limits: 'Whether remaining motion is "essential" is a human judgement. Motion triggered by hover, focus or click is not exercised. The pixel check covers the fold only. Visibility is opacity/visibility/clipping/transparent-colour based: text hidden behind other elements, transformed off-canvas or drawn in the background colour is not detected.',
  });
};

// ---------------------------------------------------------------- performance

export const PERFORMANCE_BUDGETS = Object.freeze({
  htmlBytes: { max: 500_000, why: 'Everything (markup, CSS, SVG, JS) is inline in one uncompressed file with no raster images or fonts; 500 kB leaves room for elaborate inline SVG while flagging runaway generated markup. The gzip size is reported alongside.' },
  domNodes: { max: 1500, why: 'A one-page site with fixed content of roughly 40 strings needs a few hundred elements; 1500 allows generous decorative SVG. Lighthouse\'s "excessive DOM size" audit uses thresholds of the same order (recalled, not re-verified here).' },
  domContentLoadedMs: { max: 500, why: 'Local file, no network, no external resources: parse + inline script execution only.' },
  loadMs: { max: 1000, why: 'As above; anything slower is synchronous work in the document itself.' },
  lcpMs: { max: 1000, why: 'No network: LCP is bounded by parse, style, layout and first paint. The 2.5 s "good" field threshold is not applicable to file:// lab runs, so a tighter lab-relative budget is used.' },
  cls: { max: 0.1, why: 'Same numeric value as the Core Web Vitals "good" CLS threshold (recalled), applied here to load plus a scripted scroll; with no late-loading resources any shift comes from the page\'s own scripts or animations.' },
  scrollLongTasks: { maxCount: 2, maxBlockingMs: 150, why: 'Long tasks (> 50 ms) during scroll are visible as hitches; a small allowance absorbs machine noise in a shared container.' },
  frameDeltaMedianMs: { max: 20, why: 'Headless Chromium schedules rAF at ~60 Hz (16.7 ms); a median above 20 ms means sustained frame drops during scroll.' },
  frameDeltaP95Ms: { max: 50, why: 'Allows isolated dropped frames; three consecutive missed frames at the 95th percentile is a perceptible stutter.' },
});

export const performanceGate = (facts) => {
  const runs = facts.perfRuns ?? [];
  const B = PERFORMANCE_BUDGETS;
  if (runs.length === 0) {
    return gate('performance', [check('perf-runs', 'not-evaluated', { note: 'no performance runs' })], { measured: null, threshold: B, method: 'n/a', limits: 'n/a' });
  }
  const med = (f) => median(runs.map(f));
  const blocking = (tasks) => tasks.reduce((a, d) => a + Math.max(0, d - 50), 0);
  const measured = {
    runs: runs.length,
    htmlBytes: facts.htmlBytes, gzipBytes: facts.gzipBytes,
    domNodes: med((r) => r.domNodes),
    domContentLoadedMs: round2(med((r) => r.domContentLoadedMs)),
    loadMs: round2(med((r) => r.loadMs)),
    lcpMs: runs.some((r) => r.lcpObserved) ? round2(med((r) => r.lcpMs)) : null,
    clsLoad: round2(med((r) => r.clsLoad) * 1000) / 1000,
    clsTotal: round2(med((r) => r.clsTotal) * 1000) / 1000,
    scrollLongTaskCount: med((r) => r.longTasksScroll.length),
    scrollBlockingMs: med((r) => blocking(r.longTasksScroll)),
    loadLongTaskCount: med((r) => r.longTasksLoad.length),
    loadBlockingMs: med((r) => blocking(r.longTasksLoad)),
    frameDeltaMedianMs: round2(med((r) => median(r.frameDeltas))),
    frameDeltaP95Ms: round2(med((r) => percentile(r.frameDeltas, 95))),
    framesPerRun: med((r) => r.frameDeltas.length),
    scrollCompleted: runs.every((r) => r.scrollCompleted),
  };
  const within = (value, max) => (value === null || value === undefined || Number.isNaN(value) ? 'not-evaluated' : passFail(value <= max));
  const raw = (f) => runs.map(f);
  const checks = [
    check('total-bytes', within(measured.htmlBytes, B.htmlBytes.max), { measured: measured.htmlBytes, gzipBytes: measured.gzipBytes, threshold: B.htmlBytes.max }),
    check('dom-node-count', within(measured.domNodes, B.domNodes.max), { measured: measured.domNodes, threshold: B.domNodes.max }),
    check('dom-content-loaded', within(measured.domContentLoadedMs, B.domContentLoadedMs.max), { measured: measured.domContentLoadedMs, threshold: B.domContentLoadedMs.max, runs: raw((r) => round2(r.domContentLoadedMs)) }),
    check('load', within(measured.loadMs, B.loadMs.max), { measured: measured.loadMs, threshold: B.loadMs.max, runs: raw((r) => round2(r.loadMs)) }),
    check('largest-contentful-paint', within(measured.lcpMs, B.lcpMs.max), { measured: measured.lcpMs, threshold: B.lcpMs.max, runs: raw((r) => (r.lcpMs === null ? null : round2(r.lcpMs))) }),
    check('cumulative-layout-shift', within(measured.clsTotal, B.cls.max), { measured: { load: measured.clsLoad, loadPlusScroll: measured.clsTotal }, threshold: B.cls.max, runs: raw((r) => round2(r.clsTotal * 1000) / 1000) }),
    check('long-tasks-during-scroll', passFail(measured.scrollLongTaskCount <= B.scrollLongTasks.maxCount && measured.scrollBlockingMs <= B.scrollLongTasks.maxBlockingMs),
      { measured: { count: measured.scrollLongTaskCount, blockingMs: measured.scrollBlockingMs }, threshold: B.scrollLongTasks, runs: raw((r) => r.longTasksScroll) }),
    check('long-tasks-during-load', 'info', { measured: { count: measured.loadLongTaskCount, blockingMs: measured.loadBlockingMs }, runs: raw((r) => r.longTasksLoad) }),
    check('frame-cadence-during-scroll', measured.framesPerRun < 5 ? 'not-evaluated'
      : passFail(measured.frameDeltaMedianMs <= B.frameDeltaMedianMs.max && measured.frameDeltaP95Ms <= B.frameDeltaP95Ms.max),
    { measured: { medianMs: measured.frameDeltaMedianMs, p95Ms: measured.frameDeltaP95Ms, frames: measured.framesPerRun }, threshold: { medianMs: B.frameDeltaMedianMs.max, p95Ms: B.frameDeltaP95Ms.max } }),
  ];
  return gate('performance', checks, {
    measured,
    threshold: B,
    method: `Median of ${runs.length} fresh-context loads at 1440x900 from file://. Navigation Timing for DCL/load; PerformanceObserver (buffered) for largest-contentful-paint, layout-shift (no recent input) and longtask; scripted scroll of the whole page at 40 px per animation frame with requestAnimationFrame deltas recorded. Budgets are lab-relative and each carries its reasoning in the threshold field.`,
    limits: 'file:// + headless Chromium on a shared CI-class container: no network, no cache behaviour, no real GPU, no low-end device or throttling. These numbers rank lab stimuli against each other and catch gross regressions; they are not field data and say nothing about Core Web Vitals for real users. rAF cadence is an approximation of frame production, not of presented frames. INP is not measured (no real interactions).',
  });
};

// ---------------------------------------------------------------- motion safety

const FLASH_PROPS = new Set(['opacity', 'visibility', 'backgroundColor', 'color', 'filter', 'fill', 'display', 'background']);

/** Heuristic: estimated flashes per second for one animation record. */
export const flashRate = (a) => {
  const repeats = a.iterations === 'infinite' ? Infinity : Number(a.iterations ?? 1);
  const flashy = a.properties.some((p) => FLASH_PROPS.has(p)) && (a.opacityRange === null || a.opacityRange >= 0.2 || a.properties.some((p) => p !== 'opacity' && FLASH_PROPS.has(p)));
  if (!flashy || !a.durationMs || a.durationMs <= 0 || repeats <= 3) return 0;
  const cycleMs = a.direction.startsWith('alternate') ? a.durationMs * 2 : a.durationMs;
  return 1000 / cycleMs;
};

export const motionSafetyGate = (facts) => {
  const mo = facts.motion;
  const all = [...new Map([...mo.early, ...mo.late, ...mo.afterScroll].filter((a) => !a.scrollDriven && !a.targetHidden)
    .map((a) => [`${a.selector}|${a.name}|${a.durationMs}`, a])).values()];
  const flashing = all.map((a) => ({ selector: a.selector, name: a.name, durationMs: a.durationMs, iterations: a.iterations, properties: a.properties, flashesPerSecond: round2(flashRate(a)), targetArea: a.targetArea }))
    .filter((a) => a.flashesPerSecond > 3);
  const autoplay = mo.late.filter((a) => a.playState === 'running' && !a.scrollDriven && !a.targetHidden && a.targetArea > 0)
    .map((a) => ({ selector: a.selector, name: a.name, durationMs: a.durationMs, iterations: a.iterations, inViewport: a.inViewport, properties: a.properties }));
  const moving = autoplay.length > 0 || mo.pixelsChangingAfter5s;
  const hasPause = mo.pauseControls.length > 0;
  const checks = [
    check('no-flashing-above-3-per-second', passFail(flashing.length === 0), { measured: flashing.length, items: cap(flashing) }),
    check('no-autoplay-motion-beyond-5s-without-pause', passFail(!moving || hasPause), { measured: { animationsRunningAfter5_5s: autoplay.length, foldPixelsChangingAfter5_5s: mo.pixelsChangingAfter5s, pauseControls: mo.pauseControls }, items: cap(autoplay) }),
    check('animation-inventory', 'info', { measured: { distinctAnimations: all.length, infinite: all.filter((a) => a.iterations === 'infinite').length } }),
  ];
  return gate('motion-safety', checks, {
    measured: { flashing: flashing.length, autoplayAnimationsAfter5s: autoplay.length, pixelsChangingAfter5s: mo.pixelsChangingAfter5s, pauseControls: mo.pauseControls.length },
    threshold: { flashesPerSecond: '<= 3', autoplayBeyond5sWithoutPause: 0 },
    method: 'HEURISTIC. Default motion preference, 1440x900, no user input. Flash rate is estimated from document.getAnimations(): animations repeating more than 3 times that change opacity (range >= 0.2), visibility, colour, background or filter, at 1000/duration per second (halved for alternate directions). Autoplay: any non-scroll-driven animation still running 5.5 s after load, or any byte difference between three above-fold screenshots taken from 5.5 s at irregular intervals (370 ms, 530 ms), without a control whose accessible name mentions pause/stop/play/motion/animation.',
    limits: 'HEURISTIC, not a WCAG 2.3.1 analysis: no luminance, red-flash or area measurement (small flashing areas that WCAG permits are still flagged; large JS/canvas/SMIL flashes that getAnimations() cannot see are missed unless they fall in the autoplay pixel check). WCAG 2.2.2 exempts essential motion and motion not presented in parallel with other content; that judgement is manual. A pause control is detected by name only; whether it works is not tested.',
  });
};

// ---------------------------------------------------------------- all gates

export const GATES = Object.freeze([
  ['contract', contractGate], ['content-parity', contentParityGate], ['semantics', semanticsGate], ['contrast', contrastGate],
  ['keyboard', keyboardGate], ['reflow-390', reflowGate], ['text-200', text200Gate], ['reduced-motion', reducedMotionGate],
  ['performance', performanceGate], ['motion-safety', motionSafetyGate],
]);

/** Runs every gate; a gate that throws is reported as not-evaluated with the error (never as pass). */
export const evaluateGates = (facts) =>
  GATES.map(([name, fn]) => {
    try { return fn(facts); } catch (error) {
      return { gate: name, status: 'not-evaluated', measured: null, threshold: null, details: [check('gate-error', 'not-evaluated', { error: String(error.stack ?? error).slice(0, 600) })], method: 'n/a', limits: 'Gate crashed; this is a runner defect, not a result about the variant.' };
    }
  });
