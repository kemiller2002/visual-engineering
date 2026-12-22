# Creation log — occult brief (team I, 2026-12-19)

Intentions, rejected ideas, and what changed after looking at renders. No
quality claims: evaluation belongs to the blind critics.

## World and content

Chosen: "The Hollow Almanac" (calendar with a missing thirteenth month; an
archive of objects holding lost nights). Reason: gives a concrete,
countable visual fact (13 places, 12 filled) that different art directions
can each interpret, and keeps the tone on curiosity rather than menace.

Rejected world ideas:
- A secret society of candle-lit initiates with ranks and a seal — too close to generic real-world lodge imagery; risk of resembling real organisations' marks.
- A deck of invented fortune cards, one per chapter — would invite imitation of tarot composition, which the brief forbids.
- A haunted lighthouse serial — horror-leaning, weak "order or archive" centre.

## Concepts considered for v3 / v4

| Concept | Outcome | Reason |
| --- | --- | --- |
| "Twelve filled, one left lit" (13-part division with a gap; lamplight through the gap) | **v3** | Direct from the premise; gives composition (13 columns), imagery (wheel) and a signature (beam) from one idea. |
| "Accession ledger" (paper, typewriter, rubric, tally of nights) | **v4** | Opposite route to the same objective: daylight, bureaucratic calm; different composition logic (ledger lines, margin rule), different type voice (mono + huge italic), not dark. |
| "Read by one lamp": page dark except a cursor-following pool of light | Rejected | Needs JS; hides content until revealed (contract forbids reveals that hide content); common trope. |
| Full-page star chart with artefacts as stars on a scroll-drawn constellation line | Rejected | Scroll-driven line needs JS or brittle responsive SVG; content order would depend on a drawing; borrowed-constellation motif kept only inside the wheel. |
| Folded broadsheet / almanac page with multi-column newspaper layout | Rejected | Too near v4's paper idea to be a second concept, and multi-column text is poor at 390 px. |
| Redaction concept (black bars over withheld text) | Rejected | Conflicts with the constant-content rule: every string must stay visible. Survives only as the black "Withheld" stamp in v4. |
| Horizontal-scrolling cabinet of five drawers | Rejected | Breaks ordinary scroll semantics and the 390 px no-horizontal-scroll requirement. |

Rejected within v4: ruled horizontal paper lines behind all text (cannot
hold a baseline grid at 200 % text); vertical title down the margin
(legibility); tally as 13 columns x 28 rows (ring links too small at 390 px,
so it became 13 rows x 28 columns with a taller thirteenth row).

Rejected within v3: a dashed line joining the artefact sigils (responsive
SVG overlay too fragile; replaced by visible column hairlines); twinkling
stars (motion without purpose); opaque backgrounds on artefact entries
(chopped the hairlines into fragments in the first render).

## Render-inspect-fix cycles

Renders: Playwright Chromium at 1440x900 and 390x844 (full page + first
screen), plus 390 px with root font-size 200 %. Screenshots in
`/tmp/claude-0/s/387517298436/scratchpad/lab-occult/` (scratch, not durable).
A cycle = build, render, look at PNGs and/or check output, change.

| Variant | Cycles | Changes made after inspection |
| --- | --- | --- |
| v1-baseline | 2 | Footer email link was 20 px tall → padded to ≥24 px. Otherwise left as first written (including the orphan cell in the card grid). |
| v2-refined | 3 | 200 % text: cards overflowed (462 px) → `min-width:0`, `overflow-wrap`. Footer legal rule was cut short by a paragraph max-width → fixed. Email link target size. |
| v3-concept-a | 5 | Hero text was centring itself (auto margins in a grid item) → full-width wrapper. Beam was a hard-edged flat wedge → Gaussian blur + three-stop falloff. Artefact entries' opaque backgrounds fragmented the column hairlines → removed. Grain filter was a flat black overlay (alpha constant) → alpha taken from noise; overlay changed from fixed to absolute. 13-column grid gaps alone exceeded 390 px at 200 % text → block layout below 62rem/46rem; staircase indent and sigil column capped in vw. Title capped at 17vw. |
| v4-concept-b | 5 | Grain bug as above, then grain strength reduced twice (paper had gone grey). Tally rows taller, marks longer, week-slash steeper. Status column widened (stamps collided with sigils). 200 % text: ticket/button/footer overflow → `minmax(0,1fr)`, wrapping. Ring hit areas raised from 21 px to ~24.6 px at 390 px. Month numerals hidden at 390 px (4.5 px text). Status stamps allowed to wrap on narrow screens. |
| v5-ablation-signature | 2 (looked at first screen at 1440 and automated checks; rebuilt with every v3 cycle) | None of its own; inherits v3 fixes. |
| v5-ablation-motion-or-composition | 1 (automated checks only; static render equals v3) | Moved the artefact-hover sigil colour rule out of v3's motion block so that this ablation removes motion only. |

Failed/abandoned along the way: `Charter`/`Bitstream Charter` in the serif
stack was expected to render (fontconfig lists it) but it is a Type 1 font
Chromium does not load, so the render environment falls back to Liberation
Serif. Left in the stack for other machines; recorded as a limitation.

## Ablation diffs against v3-concept-a (from `diff` on the built files)

- **v5-ablation-signature**: one HTML change — the hero's `<div class="hero-art">…wheel + beam SVG…</div>` is removed and the section gains the inert class `hero-plain` (no CSS targets it). CSS byte-identical. Consequences: the motion keyframes still exist but have no target, so no animation runs; hero layout, text, CTA unchanged.
- **v5-ablation-motion-or-composition**: ablated ingredient = **motion** (v3 has meaningful motion). One CSS change — the whole `@media (prefers-reduced-motion:no-preference){…}` block is absent (smooth scroll, transitions, `sky` rotation of star field and constellation, `lamp-in` and `lamp` beam animations). HTML byte-identical. 10 differing lines in total.

## Self-check results (creator's functional checks, final build)

All six variants: 0 network requests (page file only), 0 console errors,
no `<script>`, scroll width = 390 at 390 px and at 390 px with 200 % root
font size, all `content.json` texts present verbatim in DOM text and in
rendered text (case-insensitive for CSS-uppercased labels), one `h1`,
one each of header/nav/main/footer, skip link to `#main`, `lang="en"`,
all five anchor ids present and linked from the nav, primary CTA
`#begin`, every SVG either labelled or `aria-hidden`, no interactive
target under 24 px at either size, every tab stop shows an outline (v4's
SVG ring links show an ink stroke ring instead), 0 running animations and
0 transitions under `prefers-reduced-motion: reduce`. v3 runs 4 CSS
animations with motion allowed; all others 0.

Contrast (computed from declared colours; v4 against the sampled
grain-darkened paper #dfd7c7 and ticket #d6cdb8): v1 body 14.96, muted
6.61–7.30, button 6.81; v2 body 14.99, muted 7.04–7.63, button 8.36;
v3 body 15.42, soft 10.54, dim 6.86–7.23, button 8.90, title over the
brightest sampled beam area ≥ 8.5; v4 ink 12.15, soft 5.14–5.68, red 5.01–5.40,
reversed button 13.71, red hover button 6.09.

Not checked: real screen readers, real browser zoom, non-Chromium engines,
forced-colours mode, hover states on touch devices.
