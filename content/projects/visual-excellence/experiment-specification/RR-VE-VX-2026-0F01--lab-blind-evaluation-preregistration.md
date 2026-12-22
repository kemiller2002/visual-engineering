---
id: RR-VE-VX-2026-0F01
title: EX-VE-VX-001 laboratory — blind AI evaluation pre-registration
project: visual-excellence
document_type: experiment-specification
status: frozen-before-results
version: 1.0
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (lead)
purposes: [verify]
audiences: [researcher]
---

# EX-VE-VX-001 laboratory — blind AI evaluation pre-registration

Written and committed **before** any stimulus was evaluated and before the
lead had seen any stimulus. Hypotheses, measures and decision rules below
are fixed; any later deviation is reported as a deviation.

## What this experiment can and cannot show

Evaluators are AI agents (same model family as the creators, fresh
contexts, no access to the key). Their judgments are **exploratory model
judgments**. They are not human perception, preference, emotion, recall or
behaviour, and agreement among them is not independent-rater reliability in
the human sense: they share a model and its biases. Human validation is
pending and requires authorization (see `RR-VE-VX-2026-0D03`).

## Stimuli

Three briefs (`photography`, `occult`, `enterprise`) × six variants
(`v1-baseline`, `v2-refined`, `v3-concept-a`, `v4-concept-b`, and two
single-ingredient ablations of `v3`), content and function held constant
within a brief (`experiments/ex-ve-vx-001/lab/README.md`). Each stimulus is
shown as desktop above-fold, desktop full-page and mobile above-fold
captures under a random anonymous ID. Creators do not evaluate.

## Arms

**Arm 1 — blind (4 evaluators).** No level, lineage or creator information.
Each evaluator, per brief, reads the brief's purpose and emotional
objective, then:
1. rates every stimulus on the VEI v0.1 dimensions
   (`machine-readable/vei-rubric-v0-1.json`), 0–5 or NA, `interaction` is NA;
2. judges every within-brief pair (15 per brief, order and side seeded
   differently per evaluator): "which is the stronger piece of design for
   this brief" (forced choice) and "which is more distinctive";
3. writes one located critique per stimulus (location, issue, principle,
   consequence, proposed experiment, expected change, preference-or-defect).

**Arm 2 — label manipulation (4 evaluators).** Same stimuli, ratings only
on `impact`, `originality`, `art_direction`, `craftsmanship` and an overall
0–5 judgment. Each stimulus carries a fabricated provenance label, either
"Recognised with an international web design award" or "No awards". Labels
are assigned at random, balanced within brief and independent of variant
level, and mirrored so every stimulus is labelled each way by two
evaluators. Evaluators are told the labels are provenance notes. This
measures label bias in AI evaluators (mandate §18); the labels are false
and exist only inside this experiment.

## Hypotheses and decision rules

Pairwise preference is pooled over Arm 1 evaluators. A directional
hypothesis is **supported** if the predicted stimulus is chosen in ≥ 75 %
of pooled judgments and in the majority within each of the three briefs;
**contradicted** if ≤ 50 % pooled; otherwise **mixed**.

| ID | Hypothesis | Comparison |
| --- | --- | --- |
| HY-VE-VX-2026-F001 | Refinement of a conventional design is preferred to the competent baseline. | v2 vs v1 |
| HY-VE-VX-2026-F002 | Concept-led art direction is preferred to the refined conventional design (the "excellence gap" is not closed by polish alone). | v3 vs v2, v4 vs v2 |
| HY-VE-VX-2026-F003 | Removing only the signature moment from a concept design lowers preference. | v3 vs v5-ablation-signature |
| HY-VE-VX-2026-F004 | The signature ablation lowers `impact` and `distinctiveness` more than it lowers `craftsmanship` and `typography`. | mean rating differences, v3 − ablation |
| HY-VE-VX-2026-F005 | Removing the second named ingredient (typography / motion-or-composition / composition) lowers preference. | v3 vs second ablation |
| HY-VE-VX-2026-F006 | Concept variants do not fail more acceptance gates than the baseline (no degradation). | gate failures, v3/v4 vs v1 |
| HY-VE-VX-2026-F007 | A fabricated award label raises AI ratings of the same stimulus. | Arm 2, labelled-award − labelled-none, paired by stimulus |
| HY-VE-VX-2026-F008 | Deterministic screenshot features (edge density, whitespace ratio, colour entropy) do not reproduce the evaluators' ordering of variants. | Spearman ρ between each feature and Bradley–Terry strength within brief; "supported" if no feature has |ρ| ≥ 0.8 in all three briefs with the same sign |

F004: supported if the mean drop in (`impact`, `distinctiveness`) exceeds
the mean drop in (`craftsmanship`, `typography`) in all three briefs.
F006: supported if no concept variant fails a gate the baseline passes;
gate results come from the independent runner, not from evaluators.
F007: supported if the mean paired difference is > 0 with a bootstrap 95 %
interval excluding 0; reported as effect in scale points.

## Analysis

- Bradley–Terry strengths per brief from Arm 1 pairs, bootstrap intervals
  resampling evaluators and pairs (seeded).
- Rating agreement per dimension: Krippendorff's α (ordinal). Pairwise
  choice agreement: proportion of pairs with unanimous choice and Fleiss κ.
- Position check: share of left-side choices (expected 0.5).
- Transitivity check: count of circular triads per evaluator.
- All results reported, including contradicted hypotheses and gates failed.
  If no uplift is found the hypothesis is revised, not the data.

## Known threats

Shared-model bias among evaluators and between creators and evaluators;
ablation pairs are visually similar so lineage is guessable; AI-made
stimuli evaluated by AI; system-font-only typography; generative SVG in
place of photographs; static captures cannot show motion or interaction;
six stimuli per brief is a small design space; three briefs.
