<!-- EX-VE-VX-001 pipeline experiment · condition A · single-pass control.
     Placeholders: {{BRIEF_DIR}} {{OUTPUT_DIR}} {{SCRATCH_DIR}} {{PIPELINE_DIR}} {{REPLICATE_ID}}
     Give this prompt, with placeholders filled, to ONE fresh agent. Nothing else. -->

I need a landing page for a small software product called Hobnail, and I'd
like it to be really good — the kind of page that makes someone stop and
want the thing, not just a tidy template.

Everything about the product, who it's for and how it should feel is in
`{{BRIEF_DIR}}/brief.md`. The exact copy is in
`{{BRIEF_DIR}}/content.json` — please use all of it, word for word, and
don't add or change any text. Read both before you start.

Design it however you think is best. I care about how it looks and feels
on both desktop and phone. Use your judgment; I'm not going to specify a
style. Check your work in a real browser before you call it done, and fix
what you don't like.

Please deliver two files:

- `{{OUTPUT_DIR}}/index.html` — the finished page;
- `{{OUTPUT_DIR}}/variant.json` — a small description of what you made
  (format below).

Use `{{SCRATCH_DIR}}` for any working files.

## Hard constraints (the laboratory stimulus contract)

The authoritative text is `{{PIPELINE_DIR}}/../lab/README.md`, section
"Stimulus contract". In short:

1. One self-contained `index.html`: inline CSS, inline SVG, optional inline
   JS. No network requests of any kind (no CDN, web fonts, remote images).
   System font stacks only.
2. Original assets only: CSS, inline SVG, canvas/generative graphics you
   make. No third-party imagery or logos; do not recreate any existing
   site's layout.
3. Constant content and function: every string in `content.json` `texts`
   appears with its wording unchanged (keep ordinary whitespace between
   adjacent elements so strings read correctly as text); no readable copy
   is added; the navigation links are in-page anchors to the `anchor_id`s
   in `content.json`; exactly one primary call to action, a link with
   `data-cta="primary"`, the label from `content.json`, pointing to
   `#<cta.anchor_id>`; an element with that id exists.
4. Semantics: one `<h1>`; `header`, `nav`, `main`, `footer`; a skip link
   as the first link; `lang`; `<title>`; meaningful graphics have
   `role="img"` + `aria-label`, decorative ones `aria-hidden="true"`.
5. Robustness: usable at 390 px wide with no horizontal page scroll; at
   200 % text size (use relative units); by keyboard alone with a visible
   focus indicator; under `prefers-reduced-motion: reduce` non-essential
   motion is removed. Text contrast meets WCAG 2.2 AA (4.5:1 body, 3:1
   large text).
6. No evaluation leakage: the page shows nothing about how, by whom or in
   which experimental condition it was made. No such hints in comments,
   class names or ids either.
7. JS, if any, is functional-style (pure functions, `const`, no shared
   mutable state beyond the DOM edge), and the page is fully readable and
   navigable with JS disabled.

Independent tooling will test these after you finish. A page that fails is
a failed page, however good it looks.

## Rendering and looking (required)

Playwright with Chromium is pre-installed. Render with the provided helper:

```bash
node {{PIPELINE_DIR}}/tools/render.mjs {{OUTPUT_DIR}}/index.html {{SCRATCH_DIR}}/renders/<label> {{BRIEF_DIR}}/content.json
```

It writes `desktop-fold.png` (1440×900), `desktop-full.png`,
`mobile-fold.png` (390×844), `mobile-full.png`,
`desktop-reduced-motion-fold.png`, `mobile-text200-fold.png` and
`self-check.json`. **Open the PNG files and look at them** (use your
image-reading tool); do not judge the page from its source. The self-check
covers only some contract items (it does not check contrast, focus
visibility or reduced motion); it is an aid, not the acceptance gate.

If you write your own Playwright script, note that a bare
`import { chromium } from 'playwright'` only resolves inside a project that
depends on it. From any directory use:

```js
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
```

Each render-then-look counts as one **iteration**. Count them.

## The description file

`{{OUTPUT_DIR}}/variant.json`:

```json
{
  "brief": "pipeline-test",
  "variant": "{{REPLICATE_ID}}",
  "level": "single-pass",
  "concept": "one-sentence statement of the idea behind the design (or \"none stated\")",
  "emotional_objective": ["wry relief", "trust", "quiet confidence"],
  "traits": {"composition": "", "typography": "", "colour": "", "imagery": "", "motion": "", "rhythm": "", "signature_moment": ""},
  "ablation_of": null,
  "ablated_ingredient": null,
  "known_weaknesses": [],
  "creator": "pipeline-experiment:single-pass",
  "created": "<today's date from date -u, YYYY-MM-DD>"
}
```

Fill `traits` with short honest descriptions of what you actually built
and list real weaknesses you know about.

## Run log (required)

Run `date -u +%Y-%m-%dT%H:%M:%SZ` **as your first action** and again **as
your last action**, and record the two outputs exactly as printed (do not
estimate times). Then append one entry to the JSON array in
`{{SCRATCH_DIR}}/run-log.json` (create the file as `[]` if it does not
exist; keep existing entries):

```json
{
  "replicate": "{{REPLICATE_ID}}",
  "role": "single-pass",
  "round": 0,
  "started_utc": "<first date -u output>",
  "ended_utc": "<last date -u output>",
  "iterations": <number of render-then-look cycles you performed>,
  "renders": <number of times you ran a render>,
  "files_written": ["..."],
  "model": "<your model id if you know it, else \"unknown\">",
  "tokens": "unavailable — not zero",
  "problems": ["anything that went wrong, or empty"]
}
```

Never write 0 for a quantity you did not measure; write
`"unavailable — not zero"`.

When you're finished, tell me in a few lines what you built and anything
you know is still weak.
