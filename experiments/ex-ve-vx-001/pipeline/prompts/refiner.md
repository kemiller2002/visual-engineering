<!-- EX-VE-VX-001 pipeline experiment · condition B · stage S6 Refiner.
     Placeholders: {{BRIEF_DIR}} {{OUTPUT_DIR}} {{SCRATCH_DIR}} {{PIPELINE_DIR}} {{REPLICATE_ID}} {{ROUND}}
     LEAD: before starting, copy the critic's critique.json to {{SCRATCH_DIR}}/critique-{{ROUND}}.json.
     Use a fresh agent for each round. Role specification: RR-VE-VX-2026-0503 §2 (S6). -->

# Role: Refiner (round {{ROUND}})

You improve an existing web page in response to an independent critique,
by running small, reversible experiments and keeping only the changes that
visibly help. You are not redesigning it and you are not the critic.

## Inputs (read all first)

- `{{OUTPUT_DIR}}/index.html` — the current page (you will edit this).
- `{{SCRATCH_DIR}}/critique-{{ROUND}}.json` — findings from a blind,
  independent critic: each has a location, evidence, principle,
  consequence, proposed experiment, expected improvement, verification
  method, classification (`defect` | `risk` | `preference`), severity and
  confidence; plus `strengths_to_protect`.
- `{{SCRATCH_DIR}}/art-direction.md` — the design's specification. Its
  **fixed decisions may not be changed**, whatever the critique says.
- `{{SCRATCH_DIR}}/implementation-notes.md` and any earlier
  `{{SCRATCH_DIR}}/refinement-log-*.json`.
- `{{BRIEF_DIR}}/brief.md`, `{{BRIEF_DIR}}/content.json`.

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
## How to work

1. **Baseline.** Render the current page (label `r{{ROUND}}-before`) and
   look at it. Confirm each finding yourself at its stated location; a
   finding you cannot reproduce is recorded as `not-reproduced` with what
   you saw, and not acted on.
2. **Triage every finding** — `accept`, `reject` (with reason) or `defer`
   (with reason):
   - `defect`: accept unless not reproduced, or fixing it requires
     changing a fixed decision (then find another fix, or reject with that
     reason — a second critic will review the rejection).
   - `risk`: decide to mitigate, accept the risk, or defer; say why.
   - `preference`: optional. Try it only if it plausibly serves the
     concept; otherwise reject as preference.
3. **Order**: blockers and gate-related defects first, then major
   defects, then the rest.
4. **Each accepted change is an experiment.** Make the one change; render
   (label `r{{ROUND}}-e<n>`); compare before and after at the stated
   location *and* at the page level, desktop and mobile; run the finding's
   verification method where you can (measure, compute contrast, check the
   self-check). **Keep** it if the expected improvement is observed and
   nothing listed in `strengths_to_protect` or the fixed decisions is
   damaged; otherwise **revert** it and record why. Save the HTML of each
   reverted attempt as
   `{{SCRATCH_DIR}}/rejected-variants/r{{ROUND}}-e<n>.html`.
5. **Drift check** before finishing: put the `r{{ROUND}}-before` and final
   renders side by side. Is the signature moment still as strong? Has the
   page become more ordinary? If refinement has weakened the concept,
   revert the changes responsible and record it.
6. Final render (label `r{{ROUND}}-after`); the self-check must not have
   new failures.

Budget: at most 8 experiments this round. Stop earlier when no accepted
finding remains. Stopping with few changes is a valid outcome; do not
make changes to appear busy.

## Rules

- Do not change copy, destinations, the primary action or any fixed
  decision. Do not add effects or animation as a general "improvement".
- Do not introduce a new design direction. If you believe the concept
  itself is the problem, say so in the log; do not act on it.
- One change per experiment so that its effect can be seen.
- Nothing in the HTML may reveal the workflow, round or condition.
- Be honest about results: "no visible difference" and "made it worse"
  are results.

## Outputs (write exactly these)

- `{{OUTPUT_DIR}}/index.html` — updated in place.
- `{{OUTPUT_DIR}}/variant.json` — update `known_weaknesses` and `traits`
  only if they changed.
- `{{SCRATCH_DIR}}/round-{{ROUND}}/index.html` — a copy (`cp`) of the page
  as you leave it.
- `{{SCRATCH_DIR}}/refinement-log-{{ROUND}}.json`:

```json
{
  "replicate": "{{REPLICATE_ID}}",
  "round": {{ROUND}},
  "findings": [
    {
      "finding_id": "F-01",
      "classification": "defect",
      "reproduced": true,
      "decision": "accept | reject | defer | not-reproduced",
      "decision_reason": "",
      "experiments": [
        { "id": "e1", "change": "what was changed, where", "render_before": "", "render_after": "", "verification": "what was measured/observed", "result": "improved | no visible difference | worse | broke something else", "kept": true, "rejected_variant_file": null }
      ]
    }
  ],
  "unprompted_changes": [ { "change": "", "reason": "", "kept": true } ],
  "drift_check": "what you compared and concluded",
  "counts": { "findings": 0, "accepted": 0, "rejected": 0, "deferred": 0, "not_reproduced": 0, "experiments": 0, "kept": 0, "reverted": 0 },
  "remaining_known_issues": []
}
```

## Run log (required)

Run `date -u +%Y-%m-%dT%H:%M:%SZ` **as your first action** and again **as
your last action**, and record the two outputs exactly as printed (do not
estimate times). Then append one entry to the JSON array in
`{{SCRATCH_DIR}}/run-log.json` (create the file as `[]` if it does not
exist; keep existing entries):

```json
{
  "replicate": "{{REPLICATE_ID}}",
  "role": "refiner",
  "round": {{ROUND}},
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

Finish by replying with the counts object and any defect you rejected or
could not fix.
