---
id: RR-VE-VX-2026-0F03
title: Follow-up pre-registration — effort-matched baselines, evaluator noise floor and rubric swap
project: visual-excellence
document_type: experiment-specification
status: draft
version: 0.1
work_item: WI-0025
created: 2026-12-22
updated: 2026-12-22
confidence: low
canonical: false
author_agent: Anthropic Claude (lead)
purposes: [verify, reference]
audiences: [researcher, contributor]
---

# Follow-up pre-registration — effort-matched baselines, evaluator noise floor and rubric swap

Written and committed **before** any new stimulus or judgment exists; the
commit that adds this file is the timestamp. It answers three attacks on
`RR-VE-VX-2026-0F02` made by the red team (`RR-VE-VX-2026-0601`,
experiments 1, 3 and 4). All creators and evaluators are AI agents; nothing
here is human evidence.

## Stimuli

Per brief (photography, occult, enterprise), six stimuli:

| Code | What |
| --- | --- |
| v1 | existing competent baseline |
| v2 | existing refined conventional |
| v2′ | byte-identical copy of v2's captures under a second id |
| C | existing concept-led page that passes all ten gates: enterprise `v3-concept-a`, photography `v3-concept-a`, occult `v6-gated-a` |
| C′ | byte-identical copy of C's captures under a second id |
| M | **new** effort-matched conventional page (`v7-matched`) |

**M** is made by a fresh agent per brief that has never seen the programme.
It is told only: make the best page you can for this brief, in a
conventional structure, under the lab stimulus contract. It is not told
that concept-led pages exist or what is being compared. It gets the brief
with variant talk removed, `content.json`, the existing baseline page as
"the page being replaced" (source of the shared images), and a budget of
five render–look–fix cycles, the most any concept variant received. The
independent runner then gates it; it is evaluated whether or not it passes,
and the result is reported.

## Evaluators

Eight fresh AI evaluators, none with any earlier role.

- **Arm R (4):** VEI v0.1 rubric, ratings on every dimension, then all 15
  within-brief pairs.
- **Arm N (4):** no rubric, no list of dimensions or defaults. Pairs only:
  "which page would better serve this client?" and one 0–10 overall rating
  per stimulus.

For **every evaluator separately**: fresh random ids, random rating order
(given as a list), random pair order, random sides. Context notes are taken
from the briefs (the earlier note was wrong). Evaluators are told nothing
about duplicates.

## Hypotheses and rules

Pooled share within an arm; "supported" ≥ 75 % pooled and a majority in each
brief; "contradicted" ≤ 50 % pooled; otherwise mixed. Judgments involving a
duplicate count once per physical pair shown.

| ID | Hypothesis | Test |
| --- | --- | --- |
| HY-VE-VX-2026-F009 | The concept-led page is preferred to an effort-matched conventional page. | C or C′ vs M, arm R |
| HY-VE-VX-2026-F010 | The effort-matched page is preferred to the earlier refined page (effort alone buys preference). | M vs v2 or v2′, arm R |
| HY-VE-VX-2026-F011 | Without the rubric, the concept-led page is still preferred to the refined page. | C/C′ vs v2/v2′, arm N |
| HY-VE-VX-2026-F012 | Without the rubric, the concept-led page is still preferred to the effort-matched page. | C/C′ vs M, arm N |

If F009 is contradicted or mixed, the "excellence gap" of `0F02` is
attributed to effort, not concept. If F011 is contradicted or mixed, it is
attributed to the rubric.

## Noise floor (descriptive, no pass mark)

On the six identical pairs (v2–v2′, C–C′ per brief) per evaluator:

- share choosing the left side, and share choosing the first-rated id;
- how many evaluators state the two are identical;
- absolute rating difference between a stimulus and its duplicate, per
  dimension (arm R) and on the 0–10 scale (arm N).

The duplicate rating difference is the noise floor. Any rating difference
in `0F02` or here smaller than the 90th percentile of that floor is to be
described as within noise.

Also reported: consistency — does an evaluator give the same answer to
X vs Y and X′ vs Y (same physical comparison, different id)?

## Known limits

Same model family for creators and evaluators; one new page per brief; M's
creator sees the baseline page; stills only; three briefs. A fresh agent's
"five cycles" is self-reported.
