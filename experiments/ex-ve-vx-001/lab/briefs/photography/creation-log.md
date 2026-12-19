# Creation log: photography brief

Creator: Team I (AI: Anthropic Claude subagent), 2026-12-19. This log records
intentions, process and known weaknesses. It contains no quality claims; the creator
did not evaluate the variants. "Looked at" below means the AI creator inspected
Playwright Chromium screenshots (1440x900 and 390x844, plus 200 % root font size).

## Method

All six variants are emitted by one generator (`generator/build.mjs`) from one content
object and one set of six SVG image functions. v1 and v2 share one DOM and differ only
in stylesheet. v3 and both ablations come from one template with two switches
(`signature: true|false`, `type: 'concept'|'conventional'`). No JavaScript ships in
any variant.

## Images

Six generative SVG "photographs" on a 1200x800 canvas, each with a recorded horizon
height: Salt Roads (400), The Long Dusk (520), Ferrymen (440), Burn Scar (600),
Quiet Machinery (560), Snow Fences (300). Silhouettes come from a hashed value-noise
function; grain, fog, water sheen and reflections use `feTurbulence` /
`feDisplacementMap`.

Iterations after looking at a contact sheet: 2.
1. Salt Roads had a hard-edged pale wedge and a ghost shape beside the causeway (a sun-reflection ellipse and a centre-line polygon). Both removed; causeway narrowed and its gradient softened; post line recomputed to follow the new edge.
2. Grain reduced by about 20 % on all six; water sheen threshold lowered.

Unresolved: images read as illustration, not photography; Salt Roads sheen streaks are coarse at small sizes.

## Concepts considered and rejected

| Concept | Why rejected |
| --- | --- |
| Contact sheet / darkroom proof (frames with grease-pencil marks, edge numbers) | The most familiar photographer-site trope; would need invented edge text not in `content.json`; nostalgia rather than stillness. |
| Tide table (page ruled as a tide chart, sections rising and falling) | Fits only Salt Roads; five series would be forced into one series' metaphor. |
| Map / survey sheet with coordinates and contour lines | Needs coordinates and labels that are not in the fixed content; contour decoration would be ornament without a job. The surveyor idea survived in a stricter form as the single datum line (v3). |
| Horizontal scroll-snap panorama (one continuous horizon across a sideways strip) | Strongest literal form of the horizon idea, but an inner horizontal scroller is a weaker keyboard and 390 px experience and risks the robustness gates. Replaced by two levelled rows. |
| Seasonal colour shift per series (page background changes per chapter) | Six palettes diluted the brief's restraint, and contrast would need checking six times per text style. |
| Year numerals in outline type laid over the photographs (for v4) | Contrast over variable images could not be guaranteed; replaced by solid numerals on a scrim to black. |
| Scroll-driven timeline marker (for v4) | Would rely on `animation-timeline`, uneven browser support, and adds motion without adding information the static ruler does not already give. |
| Two-line diagonal name in v4 (first name left, surname right) | Built and looked at; pushed the tagline and call to action below the 900 px fold. Kept only under 56rem. |

## Variants

Render-inspect-fix cycles are counted per variant (a cycle = render, look, change). Wall-clock time was not instrumented; the whole brief was produced in one continuous session.

| Variant | Cycles | Changes made after looking / checking |
| --- | --- | --- |
| v1-baseline | 2 | E-mail link tap height was 20 px: made inline-block with padding. Otherwise as first written. |
| v2-refined | 3 | 200 % text at 390 px overflowed (447 px): h1 given `overflow-wrap:anywhere`; then the enquiry panel grid still overflowed: single-column tracks changed to `minmax(0,1fr)` and h2 allowed to wrap. |
| v3-concept-a | 3 | (1) Section spacing was missing (a `.sheet` padding rule overrode it) so captions touched the next rule; (2) full-page capture was 2817 px wide because the full-bleed datum line extended the layout box: `main{overflow-x:clip}` added; (3) selector specificity fix for (1), then mobile hero checked at 2x for the line colour and bubble. |
| v4-concept-b | 2 | Name reduced from a two-line 17.4vw stack to one right-aligned line at 14.6vw on wide screens so tagline and call to action sit in the first 900 px; e-mail no longer breaks mid-word (size and column ratio); About label aligned to the first text line; a stray margin rule removed. |
| v5-ablation-signature | 1 | None (generated from v3; looked at once). |
| v5-ablation-typography | 1 | None (generated from v3; looked at once). |

## Ablation diffs (against v3-concept-a)

**v5-ablation-signature** removes only the signature moment:
- CSS: eight rules removed (`.datum`, `.sight .datum`, `.plate .datum`, `.hook`, `.vial`, `.vial .bubble` animation, `@keyframes settle`, its reduced-motion rule).
- HTML: the line-level SVG (`.hook > .vial`) and seven empty `.datum` spans (hero + six plates) removed.
- Unchanged: all layout (including the horizon-aligned vertical offsets), crops, tokens, typography, text. Line diff: 18 lines (17 removed, 1 blank line left where the CSS block was).

**v5-ablation-typography** replaces only the display typography:
- One line differs: the `:root` declaration. Its 17 `--d-*` tokens take v2-refined's heading values (system sans; h1 `clamp(2.5rem,5vw,4rem)`/650; h2 1.75rem/650; h3 1.25rem/600 upright; lead 1.5rem/500/1.4; e-mail 1.25rem).
- Unchanged: all markup, monospace annotations, body type, colour, the datum line and level.
- Known confound: because the name is smaller it no longer overlaps the hero photograph, and hero top padding (derived from the h1 size) shifts slightly.

## Self-check results (creator's pre-flight, not the acceptance gate)

Run with `generator/self-check.mjs` in Playwright Chromium, all six variants:

- Network requests other than the document: 0.
- `content.json` texts missing (textContent and innerText, whitespace-normalised): 0 of 44.
- One `h1`; `lang="en"`; `title` set; `header`/`main`/`footer` one each; `nav` one (v4: two, the second is the labelled series index); skip link is the first link; no duplicate ids; heading order h1, h2, h3 x6, h2 x3.
- Nav anchors and item anchors present; exactly one `data-cta="primary"` link to `#enquire`; `mailto:` link present.
- SVGs without a text alternative or `aria-hidden`: 0.
- `scrollWidth` at 390 px: 390; at 1440 px: 1440; with root font size 200 %: 390 and 1440.
- Every link reached by Tab shows an outline of at least 2 px (7 or 8 links; 14 in v4).
- Links under 24 px tall at 390 px: 0.
- Reduced motion: 0 running animations, 0 elements with a non-zero transition duration, `scroll-behavior:auto`. Without it, v3 and the typography ablation run exactly one animation.
- Computed text/background contrast for every text element on a solid background: no failures; minimum 5.74 (v1), 5.65 (v2), 7.0 (v3 and ablations), 8.15 (v4).
- Key pairs computed by hand: v3 ink on paper 14.48, muted on paper 7.0, name on darkest hero sky tone about 6.78 (large text), datum line on paper 4.31 (non-text); v4 text on black 16.15, muted 8.15, black on amber 10.42.

Not checked: screen-reader output, real-device rendering, browsers other than
Chromium, per-pixel contrast of text over images, `forced-colors` mode, print.

## Outstanding weaknesses

Listed per variant in `variant.json` (`known_weaknesses`).
