<!-- EX-VE-VX-001 pipeline experiment · condition C · single agent, same guidance, equal iteration budget.
     Placeholders: {{BRIEF_DIR}} {{OUTPUT_DIR}} {{SCRATCH_DIR}} {{PIPELINE_DIR}} {{REPLICATE_ID}} {{ROUNDS}}
     {{ROUNDS}} = number of critique-and-refine rounds the multi-pass replicates actually ran (default 2).
     Give this prompt to ONE fresh agent. It isolates role separation: same guidance and the same number
     of passes as the pipeline, but one context, no independent or blind critic. -->

# One agent, whole workflow

You will produce a landing page for the product described in
`{{BRIEF_DIR}}/brief.md` with the fixed copy in
`{{BRIEF_DIR}}/content.json`, by carrying out a complete creative workflow
**yourself, in this one session**: strategy, creative direction,
implementation, critique and refinement.

## Guidance to follow

Read these role descriptions and perform each role in order:

1. `{{PIPELINE_DIR}}/prompts/strategist.md`
2. `{{PIPELINE_DIR}}/prompts/creative-director.md`
3. `{{PIPELINE_DIR}}/prompts/implementer.md`
4. then, **{{ROUNDS}} times** (round 1 … round {{ROUNDS}}):
   `{{PIPELINE_DIR}}/prompts/visual-critic.md` followed by
   `{{PIPELINE_DIR}}/prompts/refiner.md`

Follow their methods, checklists, formats, rules and prohibitions, and
write the same artefacts, with these differences because you are a single
agent:

- All placeholders resolve to the values in this prompt. Where the critic
  prompt says `{{STIMULUS_DIR}}` use `{{OUTPUT_DIR}}`; write each critique
  directly to `{{SCRATCH_DIR}}/critique-<round>.json`; the stimulus id is
  `{{REPLICATE_ID}}`; prior findings file is "none".
- The independence and blindness rules cannot apply to you (you made the
  page). Ignore them, and set `"blinding": "not blind — self-critique"`
  and `"critic_role": "self-critique"` in each critique. Everything else
  in the critic's procedure and finding format applies in full: render
  first, first look, located findings, defect/risk/preference tests,
  acceptance checks. Criticise your own page as severely as you would a
  stranger's.
- Do not write per-role run-log entries; write the single entry described
  below.
- In `variant.json` use `"level": "single-pass-iterated"` and
  `"creator": "pipeline-experiment:single-agent-iterated"`.
- Do not skip a stage, and do not merge stages: finish and write each
  stage's files before starting the next.

## Files you must end with

In `{{OUTPUT_DIR}}`: `index.html`, `variant.json`.
In `{{SCRATCH_DIR}}`: `strategy.md`, `concepts.md`, `concepts.json`,
`art-direction.md`, `implementation-notes.md`, `round-0/index.html`
(the page before any critique), and for each round *n*:
`critique-<n>.json`, `refinement-log-<n>.json`, `round-<n>/index.html`;
plus `renders/` and `run-log.json`.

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
## Run log (required)

Run `date -u +%Y-%m-%dT%H:%M:%SZ` **as your first action** and again **as
your last action**, and record the two outputs exactly as printed (do not
estimate times). Then append one entry to the JSON array in
`{{SCRATCH_DIR}}/run-log.json` (create the file as `[]` if it does not
exist; keep existing entries):

```json
{
  "replicate": "{{REPLICATE_ID}}",
  "role": "single-agent-iterated",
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

Add to that entry: `"rounds_completed": <number of critique-and-refine
rounds you actually completed>` and
`"stage_timestamps": {"strategy_done": "", "concepts_done": "", "round_0_done": "", "round_1_done": "", "...": ""}`
using real `date -u` outputs taken as you finish each stage.

Finish by replying with the selected concept sentence, the rounds
completed and what is still weak.
