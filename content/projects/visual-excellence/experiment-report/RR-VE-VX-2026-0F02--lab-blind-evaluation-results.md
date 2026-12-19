---
id: RR-VE-VX-2026-0F02
title: Controlled lab — blind AI evaluation results and acceptance gates
project: visual-excellence
document_type: experiment-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (lead)
purposes: [verify, reference]
audiences: [researcher, contributor]
---

# Controlled lab — blind AI evaluation results and acceptance gates

**What this is.** The result of the pre-registered experiment
`RR-VE-VX-2026-0F01`: 18 original single-page stimuli (3 fictional briefs ×
6 design levels) judged by eight AI evaluators, plus ten automated
acceptance gates run by an independent runner.

**What this is not.** No human took part. Every rating and preference below
is **AI judgement** by agents of one model family, the same family that made
the stimuli. Nothing here is evidence about human perception, awards or
commercial outcome. All numbers are grade **V** (computed in this session
from files in `experiments/ex-ve-vx-001/lab/results/`).

## 1. Headline

| Hypothesis | Rule outcome | Counts |
| --- | --- | --- |
| F001 refined > baseline | supported | 12 of 12 judgments |
| F002 concept-led > refined | supported | 23 of 24 (v3 12/12; v4 11/12) |
| F003 removing the signature moment lowers preference | supported | 12 of 12 |
| F004 signature ablation hits impact/distinctiveness more than craft/typography | supported | all three briefs (drops 1.0 / 1.75 / 0.875 against −0.25 / 0.5 / −0.125) |
| F005 removing the second ingredient lowers preference | **mixed** | 10 of 12; occult 2 of 4 |
| F006 concept variants fail no more gates than the baseline | **contradicted** | 3 of 6 concept variants fail a gate; 0 of 6 conventional variants do |
| F007 fabricated award label raises AI ratings | supported on `overall` only, small | +0.11 scale points [0.03, 0.22]; four component measures include 0 |
| F008 simple screenshot features do not reproduce the ordering | supported | no feature reaches \|ρ\| ≥ 0.8 in all three briefs |

The mandate's acceptance test is "reproducibly improved original design
**without degradation of independent acceptance gates**". On that test the
lab result is **not a pass**: AI evaluators strongly prefer the concept-led
pages, and the same pages are the only ones that fail gates (F006). The
preference half is also weaker than the counts look; see section 4.

## 2. Preference and ratings (Arm 1, four blind AI evaluators)

180 "stronger" and 180 "more distinctive" judgments over 45 within-brief
pairs. Evaluators: E1 and E2 on the session model, E3 and E4 on two other
models of the same family (a departure: the pre-registration did not
specify models).

Bradley–Terry strength (log scale, bootstrap 95 % interval):

| Variant | Enterprise | Occult | Photography |
| --- | --- | --- | --- |
| v1 baseline | −4.1 [−4.9, −3.5] | −3.9 [−4.6, −3.3] | −4.1 [−4.8, −3.3] |
| v2 refined | −1.7 [−2.6, −0.9] | −1.1 [−2.0, −0.4] | −1.9 [−2.7, −1.4] |
| v3 concept A | 4.2 [3.5, 4.9] | 2.0 [1.2, 3.3] | 2.7 [1.9, 4.4] |
| v4 concept B | −0.4 [−1.3, 0.6] | 2.0 [1.1, 3.3] | 2.1 [0.9, 3.7] |
| v5 signature ablation | 2.1 [1.6, 2.7] | −1.1 [−2.1, −0.4] | 1.2 [0.5, 2.0] |
| v5 second ablation | −0.1 [−0.9, 0.7] | 2.0 [1.0, 3.5] | 0.0 [−0.9, 0.7] |

Mean ratings (0–5) move mostly on the "idea" dimensions. Across briefs,
v1 → v3 raises `originality` from 0.25–0.75 to 3.75–4.0 and
`distinctiveness` from 0.5–1.25 to 4.0–4.25, while `craftsmanship` moves
from 2.75–3.0 to 3.0–3.5. Full table: `evaluation/analysis.json`.

Agreement: 36 of 45 pairs unanimous, Fleiss κ 0.71; left-side choice share
0.48; no circular triads. Krippendorff's α (ordinal) is high for impact,
originality, art direction, distinctiveness (0.90–0.92) and low for
**craftsmanship (0.26)** and responsiveness (0.52). The evaluators agree on
what is novel and do not agree on what is well made.

Exploratory: concept vs baseline 24 of 24; concept A vs concept B 8 of 12
(no consistent winner); enterprise v4 scored 2.25 on `emotional_fit`
against 4.0 for v3 — a concept can be distinctive and wrong for the client.

## 3. Acceptance gates (independent runner, not evaluators)

15 of 18 variants pass all ten gates. Failures:

| Variant | Gate | Detail | How firm |
| --- | --- | --- | --- |
| enterprise v4 | semantics | footer nested in `main > section`, so no contentinfo landmark | firm |
| enterprise v4 | motion-safety | 8 infinite animations, no pause control | heuristic |
| occult v3 | motion-safety | 3 infinite animations, no pause control | heuristic |
| photography v4 | performance | 1,759 DOM elements against a 1,500 budget | threshold is the runner author's choice |

The creators' own checks had reported every variant clean. An earlier
runner version also flagged keyboard failures on pages using smooth
scrolling; that was a runner false positive, fixed before the final run
(the red-team review `RR-VE-VX-2026-0601` saw the earlier file and counts
four failing variants). A pass does not establish WCAG conformance.

## 4. Why the preference result is weak evidence

1. **Circular rubric.** The high anchors of VEI v0.1 describe a concept-led
   page, so F002 partly tests whether evaluators can read the rubric
   (red team EV-VE-VX-2026-6013).
2. **Effort confound.** Concept variants received more creator iterations
   than baselines, and one baseline was deliberately left flawed.
3. **Same model family** made and judged the stimuli. Agreement of 0.9 on
   originality may be shared taste, not validity.
4. **Lineage was guessable.** All four evaluators noted that several
   stimuli were visible single-factor variants of each other.
5. **Lead error: wrong context note.** The note given to evaluators
   described the occult brief as a bookshop and the enterprise brief as a
   software company. The pages are a fiction serial and a consultancy.
   Three evaluators noticed and judged `emotional_fit` against tone only.
6. **Occult motion ablation is invisible in stills.** v3 and the motion
   ablation look identical in captures; evaluators said the choice was
   arbitrary. Occult contributes nothing to F005, which is why it is mixed.
7. **Underpowered rule.** With four evaluators and three briefs the decision
   rule has low power and the judgments are not independent.
8. **F007 is one of five tests.** Only `overall` excludes zero; with five
   measures and no correction this is a hint of label bias, not a finding.
   It is in the same direction as the published FWA observation that AI
   critic scores did not separate winners from non-winners.
9. **F008 is nearly unfalsifiable as written** (three briefs, same sign,
   |ρ| ≥ 0.8). `hue_mean_deg` reached −0.83, −0.62, −0.90, which is a
   palette coincidence across three briefs, not a predictor.

## 5. What the result licenses

- AI evaluators of this family reliably prefer the concept-led stimuli and
  can tell when a signature element is removed. This makes the pipeline
  usable as an **internal development signal**, nothing more.
- Concept-led generation, as done here, **degrades gates** that
  conventional generation passes. Any Forma workflow built on this must put
  the independent gates after, and outside, the creative loop.
- AI agreement on craftsmanship is too low to use AI craft scores as a gate.

## 6. Next discriminating experiment

A small human forced-choice study on the same 45 pairs (protocol
`RR-VE-VX-2026-0D03`, not run; needs authorisation), with baselines given
the same iteration budget as concept variants and gate failures repaired
first. If humans do not prefer v3 to v2 at ≥ 65 %, the excellence-gap claim
fails at its base.

## 6a. Follow-up: gate repair (run after the evaluation)

The three failing concept variants were copied and repaired by a separate
agent as new variants (`v6-gated-*`); the originals are untouched. Log:
`experiments/ex-ve-vx-001/lab/briefs/GATE-REPAIR-LOG.md`; results:
`lab/results/gated/`.

| Repaired variant | Repair | Gates after | First-view pixels changed (desktop / mobile) |
| --- | --- | --- | --- |
| enterprise v6-gated-b (from v4) | footer moved out of `main`; drift animation ends at 4.5 s | 10 of 10 | under 0.001 % / 0 % |
| occult v6-gated-a (from v3) | sky rotation ends at 4.5 s; lamp breathing removed | 10 of 10 | about 0.02 % / 0.03 % (within frame noise) |
| photography v6-gated-b (from v4) | decorative SVG groups merged, 1,759 → 1,463 nodes | 10 of 10 | 0 % / 0 % |

What this shows (grade V, automated gates only): in this lab the gate
failures of concept-led pages were **cheap to repair without changing the
resting first view**. The stills the evaluators judged are the same within
frame noise, so the AI preference recorded above applies to gate-passing
pages as far as stills can show. It was therefore not re-evaluated; a
re-run would compare near-identical images, which section 4 of
`RR-VE-VX-2026-0505` shows AI evaluators cannot do reliably.

What it does not show: two repairs removed continuous motion, which stills
cannot capture, so any contribution of that motion to the experience is
lost and unmeasured. No manual accessibility review was done. F006 stays
**contradicted** for generation as run; the narrower statement "concept-led
pages can be brought to pass the automated gates at small cost" is
supported for three pages (EV-VE-VX-2026-F105).

## 7. Files

- `experiments/ex-ve-vx-001/lab/results/gates.json`, `capture-manifest.json`,
  `features-desktop-fold.json`
- `experiments/ex-ve-vx-001/lab/results/evaluation/`: `arm1/E1–E4.json`,
  `arm2/E5–E8.json` (raw evaluator output, with pair answers additionally
  resolved to ids), `key.json` (revealed after judgments), `arm2-labels.json`,
  `ablations.json`, `analysis.json`
- Blind set built with seed `20261219`; the seed was removed from the
  evaluators' copy of `pairs.json` after the red team flagged it.

## Records

- EV-VE-VX-2026-F101 (V): F001–F005 pairwise counts, section 1.
- EV-VE-VX-2026-F102 (V): gate results, section 3; contradicts HY-VE-VX-2026-F006.
- EV-VE-VX-2026-F103 (V): rating agreement by dimension, section 2.
- EV-VE-VX-2026-F104 (V): label effect, +0.11 on `overall`, section 1.
- EV-VE-VX-2026-F105 (V): three repaired concept variants pass all ten gates with first-view change within frame noise, section 6a.
- RQ-VE-VX-2026-F101: do humans share the AI preference for v3 over v2?
- RQ-VE-VX-2026-F102: can concept-led generation pass the gates when the
  gates are inside the creator's loop, and does preference survive?
