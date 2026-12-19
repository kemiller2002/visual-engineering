# EX-VE-VX-001 controlled laboratory

Original stimuli for the Engineering Visual Excellence programme (WI-0024).
Protocol: `content/projects/visual-excellence/research-plan/visual-excellence-protocol-v0-1.md` §8.

## Layout

```
lab/
  briefs/<brief>/
    brief.md            purpose, audience, tasks, emotional objective
    content.json        the FIXED content every variant must present
    variants/<variant>/
      index.html        one self-contained file
      variant.json      declared level, concept, traits, ablation lineage
  runner/               capture + acceptance gates (functional-style .mjs)
  results/              machine-readable gate and capture results
  captures/             screenshots of lab stimuli (original work)
```

## Stimulus contract (every variant)

1. **Self-contained**: a single `index.html` with inline CSS, inline SVG and
   (optional) inline JS. No network requests of any kind: no CDN, no web
   fonts, no remote images. System font stacks only (a recorded limitation:
   typeface choice is restricted for every variant equally).
2. **Original assets only**: CSS, inline SVG, canvas/generative graphics made
   for this lab. No third-party imagery, logos, or recreated proprietary
   layouts.
3. **Constant content and function**: every variant of a brief presents all
   text and items in `content.json` (wording unchanged; order may change only
   where the concept requires and `variant.json` says so), the same
   navigation destinations (in-page anchors with the ids listed in
   `content.json`), and the same primary call to action with
   `data-cta="primary"`.
4. **Semantics**: one `<h1>`, landmark elements (`header`, `nav`, `main`,
   `footer`), a skip link, `lang` attribute, `<title>`, text alternatives for
   meaningful graphics (`role="img"` + `aria-label`, or `aria-hidden="true"`
   for decoration).
5. **Robustness**: usable at 390 px wide with no horizontal page scroll,
   at 200 % text size, by keyboard alone with a visible focus indicator, and
   under `prefers-reduced-motion: reduce` (non-essential motion removed).
   Text contrast targets WCAG 2.2 AA (4.5:1 body, 3:1 large).
6. **No evaluation leakage**: the page must not display its variant name,
   level, or any text hinting which variant is "better". (`variant.json`
   carries that; evaluators see random IDs.)
7. **JS**, if any, is functional-style (pure functions, `const`, no shared
   mutable state beyond the DOM edge) and the page must remain readable and
   navigable with JS disabled.

## Variant levels

| Directory | Level | Meaning |
| --- | --- | --- |
| `v1-baseline` | competent baseline | What a competent single pass produces: correct, tidy, conventional. |
| `v2-refined` | refined conventional | Same conventional structure, professionally refined type, spacing, colour, states. |
| `v3-concept-a` | concept-led | An explicit creative concept drives composition, type, colour, imagery and (optional) motion. |
| `v4-concept-b` | ambitious | A substantially different concept with higher creative risk. |
| `v5-ablation-*` | ablation | A concept variant with exactly one named ingredient removed (e.g. signature moment, motion, display typography, composition), everything else identical. |

Higher level is a **design intention**, not a result. Whether it is better
is what the experiment tests; a concept variant that fails an acceptance
gate is a failed variant.

## variant.json

```json
{
  "brief": "photography",
  "variant": "v3-concept-a",
  "level": "concept-led",
  "concept": "one-sentence concept statement",
  "emotional_objective": ["calm", "intimacy"],
  "traits": {"composition": "", "typography": "", "colour": "", "imagery": "", "motion": "", "rhythm": "", "signature_moment": ""},
  "ablation_of": null,
  "ablated_ingredient": null,
  "known_weaknesses": [],
  "creator": "team id",
  "created": "2026-12-19"
}
```
