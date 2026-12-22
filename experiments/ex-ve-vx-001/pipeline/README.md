# EX-VE-VX-001 pipeline experiment: multi-pass workflow versus single pass

Runnable materials for the experiment pre-registered in
`content/projects/visual-excellence/experiment-specification/RR-VE-VX-2026-0504--pipeline-versus-single-pass-experiment-design.md`.
Role specifications: `RR-VE-VX-2026-0501` (Creative Director), `-0502`
(Visual Critic), `-0503` (workflow and Evolution Engine) under
`content/projects/visual-excellence/agent-specification/`.

Status: **run on 2026-12-19 (N = 2 per arm).** Results: `runs/`, `results/` and report `RR-VE-VX-2026-0505`. Original note, kept for the record — designed, not run: the
workflow and its agents are proposed constructs.

## Contents

```
pipeline/
  README.md
  brief-pipeline-test/
    brief.md          "Hobnail", a fictional one-button work timer
    content.json      fixed copy (38 strings, 393 words), nav, CTA, items
  prompts/
    single-pass.md            condition A: one agent, one ordinary request
    strategist.md             condition B, stage S1
    creative-director.md      condition B, stages S2+S3 (concepts + art direction)
    implementer.md            condition B, stage S4
    visual-critic.md          condition B, stage S5 (blind, fresh agent each time)
    refiner.md                condition B, stage S6
    single-pass-iterated.md   condition C: one agent, same guidance, same rounds
    blind-evaluator.md        outcome evaluation (not a pipeline role)
  tools/
    render.mjs        Playwright capture + creator self-check (not a gate)
  runs/               created by the lead when the experiment is run
```

## Conditions

| Code | What | Agents per replicate |
| --- | --- | --- |
| A | `single-pass.md` to one fresh agent | 1 |
| B | strategist → creative-director → implementer → (visual-critic → refiner) × 2, each a fresh agent | 7 |
| C | `single-pass-iterated.md` to one fresh agent (reads the B prompts as guidance, plays every role itself) | 1 |

Recommended 3 replicates per condition (minimum 2). Use the same model and
agent type for every agent.

## Placeholders

Fill every `{{…}}` with an **absolute path or literal value** before
giving a prompt to an agent. Remove the leading HTML comment (it contains
notes for the lead that a blind agent should not see).

| Placeholder | Meaning | Used by |
| --- | --- | --- |
| `{{PIPELINE_DIR}}` | absolute path of this directory | all |
| `{{BRIEF_DIR}}` | `{{PIPELINE_DIR}}/brief-pipeline-test` | all |
| `{{REPLICATE_ID}}` | e.g. `A-r1`, `B-r2`, `C-r3` | creators |
| `{{OUTPUT_DIR}}` | creators: `runs/<replicate>/output`; critic: its own fresh output dir | all |
| `{{SCRATCH_DIR}}` | creators: `runs/<replicate>/work` (shared by all B roles of one replicate); critic: its own fresh scratch dir | all |
| `{{ROUND}}` | 1 or 2 | visual-critic, refiner |
| `{{STIMULUS_DIR}}` | a directory containing **only** the `index.html` under review | visual-critic |
| `{{STIMULUS_ID}}` | random id, unrelated to the replicate name | visual-critic |
| `{{PRIOR_FINDINGS_FILE}}` | `none` in this experiment | visual-critic |
| `{{ROUNDS}}` | rounds B actually ran (median), default 2 | single-pass-iterated |
| `{{EVAL_DIR}}`, `{{RUBRIC_FILE}}`, `{{EVALUATOR_ID}}` | see `blind-evaluator.md` header | blind-evaluator |

## Suggested run layout

```
runs/
  A-r1/ output/{index.html,variant.json}  work/{renders/,run-log.json}
  B-r1/ output/{index.html,variant.json}
        work/{strategy.md,concepts.md,concepts.json,art-direction.md,
              implementation-notes.md,round-0/index.html,
              critique-1.json,refinement-log-1.json,round-1/index.html,
              critique-2.json,refinement-log-2.json,round-2/index.html,
              rejected-variants/,renders/,run-log.json}
        blind/<random-id>-r1/{stimulus/index.html,scratch/,out/critique.json,out/run-log.json}
        blind/<random-id>-r2/…
  C-r1/ output/…  work/… (same artefacts as B, written by one agent)
  orchestration-log.json     lead's own record: spawn/return times, manual steps, ids
```

## Running one B replicate (lead's steps)

1. `mkdir -p runs/B-r1/{output,work}`.
2. Strategist (fresh agent) → `work/strategy.md`.
3. Creative Director (fresh agent) → `work/concepts.md`, `concepts.json`,
   `art-direction.md`. Check mechanically: ≥ 3 concepts, every pair differs
   on ≥ 4 trait dimensions including `composition_structure` or
   `signature_type`, one concept ≥ 5 from the category default. On
   failure return it **once** with the failed items; record the return.
4. Implementer (fresh agent) → `output/index.html`, `output/variant.json`,
   `work/round-0/index.html`, `work/implementation-notes.md`.
5. For round = 1, 2:
   - generate a random id; `mkdir -p blind/<id>/{stimulus,scratch,out}`;
     copy **only** `output/index.html` into `stimulus/`;
   - Visual Critic (fresh agent; told nothing about origin) →
     `blind/<id>/out/critique.json`;
   - copy it to `work/critique-<round>.json`, unedited;
   - Refiner (fresh agent) → updates `output/index.html`, writes
     `work/refinement-log-<round>.json`, `work/round-<round>/index.html`.
   - Early stop after round 1 only if the refiner kept no change and the
     critic's verdict was not `not-ready`.
6. Do not edit, summarise or repair any artefact. Log every manual step
   and your own spawn/return timestamps in `orchestration-log.json`.

A and C replicates are a single prompt each. Run C after B so that
`{{ROUNDS}}` is known.

## After all runs

1. Run the independent gate runner (lab) on every final and `round-0`
   page. Creators and critics do not run gates.
2. Assign seeded random ids to all finals and to the `round-0` snapshots
   of B and C; capture desktop fold (1440×900), desktop full page and
   mobile fold (390×844) with the same tool for every stimulus; seal the
   id key.
3. Four fresh evaluators with `blind-evaluator.md`: every pair among the
   finals, plus each (`round-0`, final) pair; order and sides seeded per
   evaluator.
4. Blind specificity scoring of B's and C's critiques
   (`RR-VE-VX-2026-0504` §7.6).
5. Assemble the cost table from every `run-log.json` and the
   orchestration log. Missing tokens are `"unavailable — not zero"`.
6. Analyse and report per `RR-VE-VX-2026-0504` §8–§10, including failed
   replicates and contradicted hypotheses.

## `tools/render.mjs`

```bash
node tools/render.mjs <index.html> <out-dir> [content.json]
```

Writes `desktop-fold.png`, `desktop-full.png` (capped at 12 000 px),
`mobile-fold.png`, `mobile-full.png`, `desktop-reduced-motion-fold.png`,
`mobile-text200-fold.png` and `self-check.json`.

The self-check covers: no network requests; one `h1`; landmarks; `lang`
and `title`; skip link first; exactly one `data-cta="primary"` with the
right label and target; nav anchors exist; all `content.json` strings
present (with and without JS; whitespace-normalised, straight and curly
quotes treated alike); no horizontal scroll at 390 px (normal and with the
root font size at 200 %); no page errors.

It does **not** check contrast, focus visibility, reduced-motion
behaviour, performance or semantics beyond the above, and its 200 % state
only scales the root font size (px-sized text will not grow — which is
itself a contract problem the gate runner should catch). It is an aid for
creating agents and is **not an acceptance gate**.

Environment note (verified 2026-12-19): a bare
`import { chromium } from 'playwright'` fails with `ERR_MODULE_NOT_FOUND`
from this directory; the helper and the prompts use
`createRequire(import.meta.url)('playwright')`, which resolves the
pre-installed copy.

## Known limits

One brief; same model in every role; AI evaluators only (human review
pending); static captures; system fonts and no photographs for every
condition; self-reported iteration counts and timestamps (cross-check
against the orchestration log). The fictional names in the brief were not
checked against real products.
