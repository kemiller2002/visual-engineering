# Gate repair log (v6-gated variants)

2026-12-19. Three stimuli that failed acceptance gates were copied to new
sibling directories and repaired with the smallest change that passes the
gate honestly. No existing file was modified; the committed `results/` and
`captures/` were not touched. Source `level` values are kept. AI-made repairs
(Anthropic Claude subagent); gate passes are automated checks, not WCAG
conformance (see `runner/README.md`).

Runner command (repo root), final run, all three variants:

```sh
node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs --variant v6-gated-a --variant v6-gated-b \
  --results <scratch>/gated/results --captures <scratch>/gated/captures --scratch <scratch>/gated/scratch
```

`<scratch>` = `/tmp/claude-0/s/387517298436/scratchpad` (session-local, not durable).

## Summary

| Repaired variant | Source | Failed before | After | DOM elements |
| --- | --- | --- | --- | --- |
| `enterprise/variants/v6-gated-b` | `v4-concept-b` | `semantics`, `motion-safety` | 10/10 pass | 189 |
| `occult/variants/v6-gated-a` | `v3-concept-a` | `motion-safety` | 10/10 pass | 296 |
| `photography/variants/v6-gated-b` | `v4-concept-b` | `performance` (1759 > 1500) | 10/10 pass | 1463 |

Pixel difference = share of pixels whose largest channel difference exceeds
8/255, repaired capture against the committed capture of the source
(`lab/captures/<brief>/<source>/`). "Original re-run" is the unmodified source
captured again in the same session, i.e. the noise floor of the method.

| Variant | State | Repaired vs committed | Original re-run vs committed |
| --- | --- | --- | --- |
| enterprise | desktop-fold | 0.0000 % and 0.0001 % (two runs) | 0.0000 % |
| enterprise | mobile-fold | 0.0000 % (both runs) | 0.0747 % |
| occult | desktop-fold | 0.0247 % and 0.0185 % (two runs) | 0.0265 % |
| occult | mobile-fold | 0.0340 % and 0.0325 % (two runs) | 0.0316 % |
| photography | desktop-fold | 0.0000 % (byte-equal pixels) | 0.0000 % |
| photography | mobile-fold | 0.0000 % (byte-equal pixels) | 0.0000 % |

Enterprise and occult are animated at capture time (1.5 s after load), so
their fold captures differ by frame; the repaired pages are within the
original's own run-to-run variation. Photography is static and deterministic.

## enterprise / v6-gated-b (from v4-concept-b)

Before: `semantics` fail (footer landmarks 0: `<footer>` nested in
`main > section#book`); `motion-safety` fail (8 infinite `drift` animations,
70-133 s, fold pixels changing after 5.5 s, no pause control). After: all ten
pass (footer landmarks 1; 0 animations running after 5.5 s, pixels stable).

Changes:

1. `<footer class="bed">` moved, markup and text unchanged, from inside
   `section#book` to a direct child of `<body>` after `</main>`.
2. `.bed` rule gains `background:var(--bed)` (the footer no longer sits on the
   `.b-book` band).
3. `.st-loose{animation:drift calc(70s + var(--i)*9s) linear infinite}` →
   `.st-loose{animation:drift 4.5s linear 1 forwards}`.
4. `@keyframes drift{to{stroke-dashoffset:-1200}}` →
   `{to{stroke-dashoffset:calc(-5400px/(70 + var(--i)*9))}}`: each line moves
   at its original speed for 4.5 s, then holds.

Finite motion was chosen over a pause control because a control would add a
visible element to the first view. Cost: the declared trait "loose dashes
drift very slowly (70 s+ per cycle)" is now a 4.5 s settle; the copied
`traits.motion` text in `variant.json` still describes the original and is
corrected only by the `repairs` field.

Full-page captures (taken later, after the scripted scroll): 0.45 % desktop,
0.06 % mobile, all in the hero field (original still drifting, repair at
rest); original re-run 0.08 % / 0.16 %. The footer region shows no difference.

Runner iterations: 1 to pass (re-run once unchanged in the final run).

## occult / v6-gated-a (from v3-concept-a)

Before: `motion-safety` fail (3 infinite animations: `lamp` 9 s, `sky` 420 s
and 300 s; no pause control). After: all ten pass.

Changes (all inside the `prefers-reduced-motion: no-preference` block):

1. `.wh-sky`: `animation:sky 420s linear infinite` →
   `animation:sky 4.5s linear 1 forwards;--turn:3.857deg` (360° × 4.5/420).
2. `.wh-core`: `animation:sky 300s linear infinite reverse` →
   `animation:sky 4.5s linear 1 forwards;--turn:-5.4deg` (−360° × 4.5/300).
3. `@keyframes sky{to{transform:rotate(360deg)}}` →
   `{to{transform:rotate(var(--turn))}}`.
4. `.wh-light`: `animation:lamp-in 2.6s ease-out both,lamp 9s ease-in-out 2.6s infinite alternate`
   → `animation:lamp-in 2.6s ease-out both`; unused `@keyframes lamp` deleted.

The first 2.6 s are the original motion frame for frame; the wheel rotation
stops after 4.5 s (3.9° and 5.4° turned) and the beam rests at opacity 1
instead of breathing between 1 and .72. Cost: the continuous part of the
motion trait is gone. Full-page desktop capture differs 3.20 % (original
re-run 0.06 %): the original beam is mid-breath (dimmer) when that capture is
taken; mobile full-page 0.07 %.

Runner iterations: 1 to pass (re-run once unchanged in the final run).

## photography / v6-gated-b (from v4-concept-b)

Before: `performance` fail, `dom-node-count` 1759 > 1500 (all other
performance checks pass). After: all ten pass, 1463 elements.

Rule applied (pure-function Python, regex over the inline SVG): a `<g>` whose
attributes are only `fill`/`opacity`/`transform`/`filter` and whose children
are only `<rect>`, `<polygon>` or `<circle>` with geometry (plus optional
`rotate()`) and no paint of their own becomes one `<path>` carrying the
group's attributes. Child rotations are applied to coordinates (0.01 unit
rounding); all subpaths are wound clockwise so nonzero fill cannot cancel.
Because such a group already composites as one unit, the painted shape is
the same union.

- Six scene SVGs (`div.scene`): rule applied to every matching group (Burn
  Scar trunks and branches, Quiet Machinery turbines and blocks, Snow Fences).
- Six hero slit SVGs (`nav.slits`): rule applied only to groups with exactly
  one child (34 far trunks of Burn Scar).

Why the asymmetry: three runner iterations on this variant.

| Iteration | Merge scope | Elements | Gates | desktop-fold | mobile-fold |
| --- | --- | --- | --- | --- | --- |
| 1 | all matching groups, slits and scenes | 1235 | 10/10 | 0.7709 % | 0.3667 % |
| 2 | single-child groups + the four fence groups | 1477 | 10/10 | 0.5419 % | 0.3366 % |
| 3 (kept) | scenes: all; slits: single-child only | 1463 | 10/10 | 0.0000 % | 0.0000 % |

In iterations 1-2 the differences were low-level noise over the whole fold
(about 46 % of pixels differed by at least 1/255, including text edges and
photographs whose markup was untouched): introducing a multi-contour path in
the first view makes this headless Chromium rasterise the view with different
anti-aliasing. Single-child collapses alone are pixel-identical but leave 1691
elements. Keeping multi-shape merges out of the first view gives a pixel-equal
fold. The same anti-aliasing-level difference now appears only in the scenes
further down: full-page JPEG 0.30 % desktop, 0.10 % mobile (original re-run
0.00 %); a side-by-side crop of the fences shows no visible change.

No CSS, text, id, gradient, filter, mask or clip-path changed. Star circles
(individual opacities) and groups with self-painted children were left alone.

## Not done / limits

- No pause/play control was added anywhere; continuous ambient motion was
  made finite instead, which removes part of two declared motion traits.
- Only the runner's automated gates were run; no manual accessibility review,
  no other browser, no 320 px check.
- Pixel comparison covers the two fold states requested (plus full-page JPEGs
  as context, which include JPEG noise); hover, focus and scrolled states were
  not compared.
- The committed `lab/results/gates.json`, `capture-manifest.json` and
  `lab/captures/` do not include the v6 variants; the passing results exist
  only in the session scratch directory and must be regenerated by a lab run
  to become durable. No Praxis work-item, provenance or registry step was run.
- The merge script lives only in the session scratch directory
  (`<scratch>/gated/merge_shapes.py`); the rule above is its full specification.
