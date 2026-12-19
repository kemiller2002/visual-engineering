---
id: RR-VE-VX-2026-0505
title: Multi-pass creative pipeline versus single pass — results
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

# Multi-pass creative pipeline versus single pass — results

**What this is.** The outcome of the experiment designed in
`RR-VE-VX-2026-0504`: one fictional brief ("Hobnail", a one-button work
timer), three ways of producing the page, two replicates each.

- **A** — single pass: one agent, one prompt.
- **B** — multi-pass: strategist → creative director → implementer →
  (blind critic → refiner) × 2, seven separate agents.
- **C** — one agent given the same guidance as B and two self-critique
  rounds (the equal-guidance control).

**What this is not.** No human took part. Preferences are **AI judgement**
by four evaluators of the same model family that made the pages. N = 2 per
arm on one brief. All numbers are grade **V** (computed this session from
`experiments/ex-ve-vx-001/pipeline/results/`).

## 1. Headline: the multi-pass pipeline lost

| Contrast (final pages, 16 judgments each) | Chosen as stronger | Chosen as more distinctive |
| --- | --- | --- |
| B over A | **0 of 16** | 0 of 16 |
| B over C | **0 of 16** | 0 of 16 |
| C over A | 5 of 16 | 0 of 16 |

Every evaluator preferred both single-pass pages and both single-agent
iterated pages to both multi-pass pages, on every judgment. The hypothesis
that the specialised multi-agent pipeline produces stronger work than a
single pass (HY-VE-VX-2026-5001) is **contradicted** at the AI-evaluator
level. The single pass was also the cheapest arm.

Mean ratings point the same way: `craftsmanship` A 2.5 and 3.0, C 3.0 and
3.0, B 2.25 and **1.25**; `distinctiveness` A 3.75 and 3.75, C 3.0 and 3.0,
B 2.5 and 2.25. Evaluators reported more visible defects on B-r2 (mean 3.25)
than on any other page.

Rating agreement between evaluators was near zero on every dimension
(Krippendorff's α between −0.08 and 0.13) even though their pairwise choices
were unanimous on the contrasts above. Ten pages of similar quality give
little range for a 0–5 scale; the forced choices are the usable signal.

## 2. Acceptance gates

All ten pages (six finals, four pre-refinement snapshots) pass the nine
substantive gates of the independent runner. Every page shows a `contract`
failure that is an artefact of the lead renaming folders for the runner
(`variant.json` says `A-r1`, the folder was `A-r1-final`); the network,
single-file and leak checks inside that gate all pass.

One unresolved disagreement: an evaluator described B-r2 as "bleeding off
the right edge on mobile", while the runner's 390 px reflow gate passes it.
Either the gate misses clipped content or the evaluator misread a design
choice. Not investigated.

## 3. Refinement could not be measured

The design compares each final page with its own pre-refinement snapshot.
Evaluators chose the final in 15 of 16 such judgments (B 8 of 8, C 7 of 8).
**This is not evidence that refinement helped.**

- For B-r2 all three capture files are byte-identical before and after
  refinement; for B-r1 two of three are. The refiners' changes affect only
  enlarged-text and tablet states, which the captures do not show.
- By chance (1 in 16) the random id of every final sorts alphabetically
  before its snapshot, and the prompt has evaluators rate in alphabetical
  order. Choosing "the first one seen" reproduces the result exactly.

So four AI evaluators gave a unanimous preference between two identical
images. That is a direct measurement of evaluator tie-breaking bias and a
flaw in the lead's blind-set construction (ids should be re-randomised per
evaluator).

## 4. Diversity

| Pair of finals | Mean similarity (0 = unrelated, 4 = same design) |
| --- | --- |
| A vs A | 2.75 |
| B vs B | 3.0 |
| C vs C | 1.0 |
| A vs B | 1.0 |
| A vs C, B vs C | 1.63 |

Both single passes produced the same idea (a receipt hanging from a slot).
Both multi-pass creative directors rejected that idea and then both chose
the same alternative (the day drawn to scale). The divergence rule moved
the convergence point; it did not remove it. The single-agent arm split:
one replicate took each idea. The red-team review reads all six as one
concept family (a Tuesday receipt in ink on paper with one red button).

## 5. Cost

| Arm | Agents per replicate | Wall clock per replicate | Render-and-look cycles |
| --- | --- | --- | --- |
| A | 1 | about 3.5 min | 2 and 3 |
| B | 7 | about 25 min including hand-offs | not summed across stages |
| C | 1 | about 14 min | 14 and 13 |

Token counts: C used about 225,000 and 216,000 subagent tokens (reported by
the harness). Figures for A and B were reported at the time but were not
retained after a context reset, so they are **unavailable — not zero**.

## 6. Critique quality (not scored)

The planned specificity scoring of critiques was not run. Observations only:
all four blind critiques returned "ready with known issues" with 4–5 located
findings; refiners kept 3 + 3 and 3 + 2 changes and preserved rejected
variants. The critics were not fully blind: their working path named the
arm and replicate, and each critique still recorded blinding as intact
(red team EV-VE-VX-2026-6001).

## 7. Why this may be wrong

1. N = 2 and one brief. With two replicates, a complete sweep like 0 of 16
   needs only that both B pages be weaker than both A pages; it is two
   pages against two pages, judged four times.
2. Both B replicates chose the same concept. The result may be about that
   concept (thin timeline, large empty areas) and not about the process.
3. The same model family made and judged the work, and it may favour its
   own first idea.
4. B's implementers worked from an art-direction document written by a
   different agent; hand-off loss is a plausible mechanism and is itself a
   property of multi-agent pipelines.
5. The stills do not show the states the B refiners improved.

## 8. What the result licenses

- Do **not** build the seven-agent pipeline into Forma Studio on current
  evidence. Requirements that assume it (in `RR-VE-VX-2026-0503` and
  `RR-VE-VX-2026-0C02`) should be marked "experiment first".
- Generating several single passes and choosing among them is the cheaper
  candidate. It needs a selection step, and section 3 shows AI selection
  is unreliable between near-equal candidates.
- A pipeline's first job should be to force *different* ideas across runs;
  neither arm achieved that.

## 9. Next discriminating experiment

Three briefs × three replicates of A and of "best of three A" against B,
with ids re-randomised per evaluator, a scrolled and enlarged-text capture
set, and a concept seed that forbids the previous run's idea. If B still
loses to plain A, drop it.

## 10. Files

- `experiments/ex-ve-vx-001/pipeline/runs/{A,B,C}-r{1,2}/` — every stage artefact
- `pipeline/results/gates.json`, `capture-manifest.json`, `captures/`
- `pipeline/results/evaluation/evaluation-P1..P4.json`, `key.json`, `analysis.json`
- `pipeline/tools/analyze-pipeline.mjs`

## Records

- EV-VE-VX-2026-5101 (V): B chosen over A in 0 of 16 and over C in 0 of 16 judgments; contradicts HY-VE-VX-2026-5001.
- EV-VE-VX-2026-5102 (V): four AI evaluators unanimously preferred one of two byte-identical capture sets (B-r2), following id order.
- EV-VE-VX-2026-5103 (V): replicates within A and within B rated 2.75 and 3.0 of 4 for similarity.
- RQ-VE-VX-2026-5101: does any prompt or process change make independent runs produce different ideas for one brief?
- RQ-VE-VX-2026-5102: why did the reflow gate pass a page an evaluator saw as clipped on mobile?
