---
id: RR-VE-VX-2026-0504
title: Pipeline versus single-pass — pre-registered experiment design
project: visual-excellence
document_type: experiment-specification
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team L)
purposes: [verify]
audiences: [researcher]
---

# Pipeline versus single-pass — pre-registered experiment design

Written before any pipeline or control run exists. The author of this
design has not run the experiment and has seen no stimulus for this brief.
The lead should set `status: frozen-before-results` when committing this
file before the first run; any later change is a reported deviation.

## 1. Question

Does the multi-pass creative workflow of `RR-VE-VX-2026-0503` (strategist →
creative director → implementer → blind critic → refiner) produce a better
page than a single capable agent asked once — and if it does, is the gain
due to the *structure* (separate roles, concept-first, independent blind
critique) or merely to the extra passes and guidance it consumes?

## 2. What this experiment can and cannot show

- All creators, critics and evaluators are AI agents of one model family.
  Outcomes are **exploratory AI judgments**, not human perception or
  preference. A result here licenses a human validation study; it does not
  replace one (pending, requires authorization).
- One brief, a handful of replicates. No generalisation across briefs,
  models or prompt wordings is possible. Results are descriptive; no
  significance claims.
- It tests the **minimal** workflow form. It does not test separate
  art-direction specialists, CD review rounds, or the Design Evolution
  Engine.

## 3. Conditions

| Code | Condition | Agents per replicate | Prompt(s) |
| --- | --- | --- | --- |
| **A** | Single-pass control. One fresh agent, one request written as a capable user would write it, free to check and fix its own work. No imposed structure. | 1 | `prompts/single-pass.md` |
| **B** | Multi-pass pipeline (minimal form). Strategist → Creative Director (concepts + art direction) → Implementer → [blind Visual Critic → Refiner] × R, every role a fresh agent. | 3 + 2R (7 at R = 2) | `strategist.md`, `creative-director.md`, `implementer.md`, `visual-critic.md`, `refiner.md` |
| **C** | Equal-budget single agent. One fresh agent performs the same stages with the **same guidance files** and the **same number of critique-and-refine rounds** as B, in one context, critiquing its own work (not blind, not independent). | 1 | `prompts/single-pass-iterated.md` |

Prompts live in `experiments/ex-ve-vx-001/pipeline/prompts/`.

What each contrast isolates:

| Contrast | Difference between arms | Reading if the first arm wins |
| --- | --- | --- |
| B vs A | structure + guidance + passes | The pipeline beats the ordinary ask (cause not isolated). |
| C vs A | guidance + passes, one agent | Guidance and iteration help without role separation. |
| **B vs C** | role separation, fresh contexts, independent blind critic — at equal guidance and rounds | Structure itself adds value. **This is the contrast that justifies orchestration.** |

### 3.1 Replicates

**Recommended N = 3 per condition; minimum N = 2.** Agent invocations for
creation: A = N, B = 7N, C = N → 27 at N = 3 (18 at N = 2), plus 4 blind
evaluators and the specificity scorer. N = 3 is recommended because with
N = 2 a single unusual replicate decides every between-condition result
and between-replicate diversity rests on one pair per condition. N > 3 is
better but was judged not worth the cost before a first signal exists. If
resources force N = 2, say so; the decision rules below are written to
work for either N.

Replicates are fully independent: each B replicate has its own strategist
and creative director (a shared strategy would make B replicates
correlated and understate its variance).

### 3.2 Refinement rounds

R = 2 planned for B. A B replicate may stop after round 1 if the round-1
refiner kept no change and the critic's verdict was not `not-ready`
(workflow early stop). C is run **after** B and is given
`{{ROUNDS}}` = the median number of rounds B replicates actually ran.

## 4. Held constant

| Factor | Value |
| --- | --- |
| Brief and content | `experiments/ex-ve-vx-001/pipeline/brief-pipeline-test/` (`brief.md`, `content.json`): "Hobnail", a fictional one-button work timer. New for this experiment; no agent has a lab variant to reuse. |
| Output contract | Lab stimulus contract (`experiments/ex-ve-vx-001/lab/README.md`): one self-contained `index.html` + `variant.json`. Same contract text embedded in every creating prompt. |
| Model and runtime | The same model, agent type, tools and permissions for every role in every condition. Model id recorded (`unknown` if the runtime does not expose it). |
| Tools | File access, shell, Playwright via `pipeline/tools/render.mjs` — identical for all conditions. |
| Reference material | None in any condition (no reference sites; no web access needed). Agents must not read lab variants, other replicates or other conditions' directories. |
| Capture | Same capture procedure and viewports for every stimulus, made by the lead, not by creators. |
| Evaluation | Same evaluators, same instructions, blind, randomised. |

Not held constant, by design: number of agents, structure, and (A versus
B/C) guidance and passes. Not controllable: stochastic variation between
agents; exact compute.

## 5. Budget rule and cost recording

### 5.1 Comparable-budget rule

- **B vs C (the equal-budget comparison)**: matched on guidance (same
  files) and on critique-and-refine rounds. After the runs, cost is
  compared; C is considered **budget-matched** if its total wall-clock is
  between 0.5× and 2× the median B replicate total, and (where tokens are
  available) its tokens likewise. Outside that band the B-vs-C result is
  reported with the label "budget not matched (C used ×k of B)" and
  interpreted accordingly: if C used *less* and still was not beaten, that
  counts against the pipeline; if C used less and lost, the comparison is
  inconclusive about structure.
- **B vs A** is unequal by construction (B has ≥ 7 agent invocations to
  A's 1). It is reported only together with the cost ratio and the two
  cost-normalised comparisons of §7.4.
- Agents cannot be held to a time limit reliably; no agent is told to
  hurry or to use up time.

### 5.2 Cost record (per replicate)

From each agent's `run-log.json` entry and the lead's own orchestration
log:

| Quantity | Source | If missing |
| --- | --- | --- |
| Agent invocations | lead's log | — |
| Iterations (render-then-look cycles), per role and total | `run-log.json` (self-reported) | `"unavailable — not zero"` |
| Critique-refine rounds completed | artefacts present | — |
| Wall-clock per role: `started_utc`, `ended_utc` from `date -u` | `run-log.json`; cross-checked against the lead's own spawn/return timestamps | `"unavailable — not zero"` |
| Total wall-clock = sum of role durations (not elapsed calendar time, so queueing does not count) | computed | — |
| Tokens per agent | runtime/harness usage report if one exists | `"unavailable — not zero"` — never 0, never estimated |
| Experiments run / kept / reverted (B, C) | `refinement-log-*.json` | — |
| Rework: findings rejected, not reproduced; fixed decisions not achieved | logs, `implementation-notes.md` | — |
| Output hash | SHA-256 of `index.html` and of each `round-*/index.html` | — |
| Orchestration overhead | lead's count of manual steps per replicate | — |

Self-reported timestamps and iteration counts can be wrong; the lead's
independent spawn/return times are the check, and any discrepancy
> 20 % is reported.

## 6. Procedure

1. Freeze this document, the prompts, the brief and `tools/render.mjs`
   (record their SHA-256).
2. Create one directory per replicate (`runs/A-r1` … see pipeline
   `README.md`). Run A and B replicates (any order, may be parallel).
   Each agent is fresh and receives only its prompt with placeholders
   filled.
3. For B, between stages the lead only moves files: copies the current
   `index.html` alone into a blind directory under a random id for the
   critic; copies `critique.json` back as `critique-<round>.json`. The
   lead does not edit, summarise or filter any artefact. Critics are fresh
   agents each round.
4. Run C replicates with `{{ROUNDS}}` from §3.2.
5. The lead does **not** repair outputs. A replicate that produced no
   valid `index.html` is a failed replicate, kept in the denominator, and
   may be supplemented (not replaced) by one extra replicate that is
   labelled as such.
6. Run the independent gate runner on every final and every `round-0`
   page. Creators and critics do not run it.
7. Assign seeded random ids to all stimuli (finals of A, B, C; `round-0`
   snapshots of B and C); capture desktop fold, desktop full page and
   mobile fold; seal the key.
8. Blind evaluation (§7) by evaluators with no earlier role, using
   `prompts/blind-evaluator.md`.
9. Blind specificity scoring of critiques (§7.5).
10. Unseal; analyse per §8; report everything, including failed
    replicates, contradicted hypotheses and deviations.

## 7. Outcome measures

All AI ratings are labelled `evaluator: ai`.

### 7.1 O1 — Blind pairwise preference (primary)

Four fresh evaluators. Each judges every pair among the 3N final stimuli
(36 pairs at N = 3; 15 at N = 2), order and side seeded per evaluator:
"which is the stronger piece of design for this brief" (forced choice),
"which is more distinctive" (forced choice), similarity 0–4. Between
conditions X and Y there are N² pairs × 4 evaluators (36 judgments at
N = 3, 16 at N = 2).

### 7.2 O2 — VEI dimension ratings

Each evaluator rates each final stimulus on the VEI v0.1 dimensions
(`interaction` = NA). Reported per dimension as per-condition medians and
ranges with evaluator disagreement. No composite.

### 7.3 O3 — Gates

Pass/fail per gate per stimulus from the independent runner
(accessibility, functional completion, navigation, performance, contract
conformance including "all `content.json` strings present" and "no network
requests"). Not shown to evaluators. A stimulus failing a gate has no
unqualified result: it stays in the preference analysis, flagged, and the
primary comparisons are also reported with gate-failed stimuli counted as
losses in every pair against a gate-passing stimulus.

### 7.4 Cost-normalised comparisons

- **O-cost-1 — Best-of-A.** The cheapest rival to a pipeline is "ask
  several times and pick". Identify the A replicate with the highest
  pooled win share against all other finals (selection by the same panel
  favours A slightly, which is conservative for the pipeline claim).
  Report, for each B replicate, the pooled choice share against that best
  A. An A-sample of N costs N invocations against one B replicate's 7.
- **O-cost-2 — Preference per unit cost.** Report B's pooled win share
  against A and against C beside the cost ratios (invocations, iterations,
  total wall-clock, tokens or "unavailable — not zero"). No single
  quotient is treated as a finding; the table is.
- **O-cost-3 — Equal-budget contrast.** B vs C under §5.1.

### 7.5 O4 — Diversity between replicates

Within each condition, over its N finals: (a) mean blind similarity rating
(0–4) over within-condition pairs, per evaluator; (b) number of distinct
`about` descriptions as grouped by a blind third party; (c) number of
distinct selected `composition_structure` × `signature_type` values
declared in `concepts.json` (B, C) — self-declared, weak; (d) deterministic
screenshot features from the lab extractor if available (descriptive
only). A pipeline that makes every replicate the same page is
homogenising, whatever its preference score.

### 7.6 O5 — Critique specificity

Compare B's blind independent critiques with C's self-critiques (same
format). A blind scorer (fresh agent; `critic_role`, `blinding` and ids
stripped; order shuffled) scores every finding for SP1 located, SP2
evidence, SP4 verifiable, SP5 actionable, SP6 stimulus-specific
(`RR-VE-VX-2026-0502` §7), and the lead runs the deterministic checks
named in findings for SP7 confirmed share. Also reported: findings per
critique by class; refiner outcomes per finding (accepted, not reproduced,
kept, reverted) → SP9 fix yield.

### 7.7 O6 — Refinement effect

Each evaluator also judges, for every B and C replicate, the pair
(`round-0` snapshot, final) with the same "stronger" question (2N extra
pairs). These lineage pairs are visually close, so an evaluator can guess
they are versions of one design but not which is later.

### 7.8 Manipulation checks

- Did B and C actually produce ≥ 3 concepts passing the divergence check?
  (from `concepts.json`)
- `defaults_tripped` counts per stimulus from evaluators (was A in fact
  more default?).
- Did critics report unblinding?
- Did any A agent spontaneously iterate as much as B/C? (iterations in
  `run-log.json`)

## 8. Hypotheses and decision rules

**Common rule for directional preference hypotheses** (same thresholds as
the lab pre-registration `RR-VE-VX-2026-0F01`): let *p* be the pooled share
of "stronger" choices for the predicted condition over all
between-condition judgments. **Supported** if *p* ≥ 75 % **and** at least 3
of 4 evaluators individually choose the predicted condition in a majority
of their judgments **and** the result is not carried by one replicate: at
least 2 replicates of the predicted condition each win a majority of their
own pooled judgments in that contrast.
**Contradicted** if *p* ≤ 50 %. Otherwise **mixed**. Results are reported
both with all stimuli and with gate-failed stimuli counted as losses.

| ID | Hypothesis | Measure |
| --- | --- | --- |
| HY-VE-VX-2026-5001 | Pipeline output (B) is preferred to single-pass output (A). | O1, B vs A, common rule |
| HY-VE-VX-2026-5002 | Pipeline output (B) is preferred to equal-budget single-agent output (C). | O1, B vs C, common rule |
| HY-VE-VX-2026-5003 | Equal-budget single-agent output (C) is preferred to single-pass output (A). | O1, C vs A, common rule |
| HY-VE-VX-2026-5004 | The pipeline does not degrade robustness: B fails no more gates than A. | O3 |
| HY-VE-VX-2026-5005 | B's replicates are more different from one another than A's (no homogenisation). | O4(a) |
| HY-VE-VX-2026-5006 | Critique-driven refinement improves a page: B finals are preferred to their own `round-0` snapshots. | O6 |
| HY-VE-VX-2026-5007 | Blind independent critiques (B) are more specific than self-critiques (C). | O5 |

Each hypothesis in full:

**HY-VE-VX-2026-5001 — B preferred to A.**
- *Alternative explanations*: B simply received more compute and guidance;
  same-model evaluators prefer pages that display a visible "concept"
  whatever their quality; the control prompt under-asks.
- *Falsification*: common rule; contradicted at *p* ≤ 50 %.
- *Status*: untested. *Evidence*: none.

**HY-VE-VX-2026-5002 — B preferred to C.**
- *Alternative explanations if supported*: C's single context degrades
  over a long session (a context-length effect, not a role effect); C
  agents skip or shorten stages. *If contradicted*: independence between
  instances of one model is too weak to matter.
- *Falsification*: common rule. This is the decisive test of structure.
- *Status*: untested.

**HY-VE-VX-2026-5003 — C preferred to A.**
- *Alternative explanations*: more passes alone, with any guidance.
- *Falsification*: common rule.
- *Status*: untested.

**HY-VE-VX-2026-5004 — No gate degradation.**
- *Decision*: supported if the number of B finals failing ≥ 1 gate is ≤
  the number of A finals failing ≥ 1 gate, and no B final fails a gate
  that every A final passes; contradicted otherwise. Reported per gate.
- *Alternative explanations*: gate differences reflect the concept's
  ambition rather than the process; the critic catches contract defects
  (which would favour B).
- *Status*: untested.

**HY-VE-VX-2026-5005 — Diversity.**
- *Decision*: supported if mean within-condition similarity is lower for B
  than for A by ≥ 0.5 scale points pooled and lower for at least 3 of 4
  evaluators; contradicted if B's pooled mean is ≥ A's; else mixed. At
  N = 2 this rests on one pair per condition and is reported as
  "insufficient" rather than supported.
- *Alternative explanations*: the divergence requirement makes each CD
  explore but all CDs then select the same favourite; evaluators equate
  palette difference with design difference.
- *Status*: untested.

**HY-VE-VX-2026-5006 — Refinement effect.**
- *Decision*: supported if B finals are chosen over their `round-0`
  snapshots in ≥ 75 % of pooled judgments (4N judgments) and in a majority
  for at least ⌈N × 2/3⌉ replicates; contradicted at ≤ 50 %; else mixed.
  The same statistic is reported for C. Gate results before and after are
  reported beside it (a refinement may fix gates without changing
  preference, which is still a benefit).
- *Alternative explanations*: evaluators prefer whichever version has
  fewer visible defects, which is a craft effect and says nothing about
  concept; critique sands work toward the mean and same-model evaluators
  like the mean.
- *Status*: untested.

**HY-VE-VX-2026-5007 — Critique specificity.**
- *Decision*: supported if B's critiques have a higher share than C's on
  at least 3 of SP1, SP2, SP4, SP6 (pooled over findings) **and** B's SP7
  confirmed share is not lower than C's; contradicted if C is higher on at
  least 3 of the 4; else mixed.
- *Alternative explanations*: a self-critic knows the source and so
  locates more easily (favours C); a self-critic avoids naming its own
  defects (favours B on count, not specificity); the scorer shares the
  model.
- *Status*: untested.

Secondary, descriptive (no decision rule beyond the one stated in the
source document): HY-VE-VX-2026-5012 (`RR-VE-VX-2026-0503`) — B out-rates C
on `art_direction` and `distinctiveness`; taken as supported only if the
mean difference is > 0 for at least 3 of 4 evaluators on both dimensions
*and* HY-5002 is not contradicted.

## 9. What would falsify "the pipeline is worth its cost"

The claim under test: *the multi-pass pipeline should be adopted over
simpler alternatives for expressive pages.* Pre-stated verdicts:

| Result | Verdict |
| --- | --- |
| HY-5001 contradicted or mixed | **Falsified.** The pipeline does not reliably beat one ordinary request at ≥ 7× the invocations. |
| HY-5001 supported, HY-5002 contradicted (B ≤ 50 % against C) | **Falsified as a pipeline.** The benefit comes from guidance and iteration; one agent with the same guidance is as good or better and far simpler to run. Recommend C. |
| HY-5001 supported, HY-5002 mixed | **Not demonstrated.** Default to the simpler arm (C); the structure has not earned its orchestration cost. |
| HY-5004 contradicted | **Falsified for use without repair**, whatever the preference result: a page that fails gates is a failed page. |
| Best-of-A (O-cost-1) is chosen over at least ⌈N × 2/3⌉ of the B replicates in pooled judgments | **Counts against.** Sampling single passes and selecting is a cheaper route to the same or better result (selection itself needs an evaluation step, which must be costed). |
| HY-5005 contradicted (B replicates more alike than A's) | **Qualified.** Any preference gain comes with homogenisation, which the mandate rules out as success ("no sameness"). |
| HY-5001, HY-5002 and HY-5004 supported, Best-of-A does not beat B, HY-5005 not contradicted | **Supported at AI-evaluator level only**, for one brief; proceed to replication on other briefs and to human validation. Not a proven result. |

A null or negative result is a finding and is reported as such; the
hypothesis is revised, not the data. No extra replicates are added after
seeing results in order to reach a threshold; any added replicate is
reported separately.

## 10. Analysis

- Pooled choice shares with raw counts for every contrast; per-evaluator
  and per-replicate breakdowns.
- Bradley–Terry strengths over the 3N finals with seeded bootstrap
  intervals resampling evaluators and pairs (reuse
  `experiments/ex-ve-vx-001/analysis/stats.mjs` where it applies);
  intervals are descriptive.
- Evaluator agreement: share of pairs with unanimous choice; ordinal
  agreement on ratings (Krippendorff's α) — interpreted as same-model
  consistency, not independent-rater reliability.
- Position check (share of left choices) and circular-triad count per
  evaluator.
- Cost table per replicate and per condition (median, range), missing
  values shown as "unavailable — not zero".
- Rejected concepts, reverted experiments and rejected findings are
  listed in the report, not summarised away.

## 11. Threats to validity

| # | Threat | Consequence | Mitigation / residual |
| --- | --- | --- | --- |
| T1 | **One model plays every role**, including critic and evaluators. | "Independent" critique shares the creator's blind spots; evaluators may prefer their own family's typical output or reward visible conformity to guidance written by the same model. | Fresh contexts; blinding; evaluator prompt forbids mechanical rewards. **Residual and serious**: only human or other-model evaluation addresses it (pending). |
| T2 | **Small N**, one brief. | A single replicate can decide a contrast; no generalisation. | Replicate-level condition in the decision rule; raw counts; replication on other briefs proposed. |
| T3 | **The pipeline gets more compute by construction.** | B > A may be compute, not method. | Arm C (equal rounds, same guidance); Best-of-A; cost table beside every result. |
| T4 | Guidance asymmetry: the pipeline prompts contain design advice (generic-ness checklist, divergence) that A lacks. | B > A may be "better prompt", not "pipeline". | C receives the identical guidance files; C vs A estimates the guidance + iteration effect. |
| T5 | Circularity between guidance and evaluation: the generic-ness checklist and the VEI anchors express similar values. | Pages built to avoid "defaults" are scored by evaluators asked about "originality". | Creators never see the rubric; primary outcome is forced-choice preference for the brief, not a rubric score; `defaults_tripped` is a manipulation check, not an outcome. Residual. |
| T6 | Budget matching is imperfect; timestamps and iteration counts are self-reported. | Equal-budget claim may be wrong. | §5.1 band and labelling; lead's independent timestamps. |
| T7 | C may not faithfully execute all stages in one context (skips, shortened critique). | B vs C then compares pipeline with a degraded process. | Required artefact list is checked; missing stages reported; C's own run log has stage timestamps. |
| T8 | Lead involvement in B (file moves, placeholder filling). | Lead could leak or tidy. | Lead moves files only; every manual step logged. |
| T9 | Critic blindness is partial: page content may reveal process; re-review critics know a prior review existed if given prior findings. | Leniency or anchoring. | Critics report unblinding; in this experiment `{{PRIOR_FINDINGS_FILE}}` is "none" in every round, so round-2 critics are fully fresh. |
| T10 | Static captures. | Motion and interaction, which a pipeline might add or remove, are invisible to evaluators; a motion-led concept is under-credited and a motion defect unseen. | Gates cover reduced motion; `interaction` = NA; stated limit. |
| T11 | Contract limits (system fonts, no photographs). | Compresses the achievable range for every arm; may under- or over-state differences relative to real projects. | Equal for all arms; stated. |
| T12 | The single-pass prompt may not represent "a typical capable user". | A weak control inflates B and C; a strong one deflates them. | Prompt is fixed and published; it asks for excellent work, requires browser checking, and includes the full contract. A different control wording is a different experiment. |
| T13 | Lineage pairs (O6) are near-duplicates. | Evaluators recognise versions. | They cannot tell which is later; reported as a limit. |
| T14 | Fictional-brief effect and footer disclosure ("fictional product made for a design study"). | Same for all arms. | Stated. |
| T15 | Novelty reward: evaluators may favour whichever arm looks least conventional. | Pipeline could win by being odd. | Forced-choice question is "stronger for this brief"; gate results reported; human checkpoint pending. Residual. |
| T16 | Failed or invalid replicates. | Survivorship if dropped. | Kept in the denominator (§6.5). |

## 12. Known deviations from the full workflow (declared now)

1. Art-direction specialists are collapsed into the Creative Director
   (minimal form).
2. No Creative Director review during refinement; the refiner is bound by
   the specification's fixed decisions instead.
3. The CD selects the concept itself (no blind selection among built
   concepts); the Evolution Engine is not exercised.
4. Implementation uses plain HTML/CSS/SVG under the lab contract, not
   Forma.
5. Human-judgment checkpoint: **pending**.

## 13. Follow-ups proposed (not part of this experiment)

- Replicate on the three lab briefs.
- Human or other-model-family evaluation of the same stimuli.
- An arm isolating blind independent critique only (single agent builds,
  blind critic critiques, same agent refines).
- A "guidance only, one pass" arm to split guidance from iteration.
- Full form (specialists) versus minimal form (HY-VE-VX-2026-5013).
- A first bounded Evolution Engine run with hold-out evaluators.

## 14. Evidence available at design time

| ID | Claim | Grade | Source / method | Limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-500A | In this environment a bare ESM `import { chromium } from 'playwright'` fails with `ERR_MODULE_NOT_FOUND` from a directory outside a dependent project (tested from the session scratch directory and from `experiments/ex-ve-vx-001/`); `createRequire(import.meta.url)('playwright')` resolves and launches Chromium (reported version 158.0.8127.88). | V | Executed 2026-12-19. | Environment-specific. Prompts and `tools/render.mjs` therefore use `createRequire`. |
| EV-VE-VX-2026-500B | `pipeline/tools/render.mjs` produced six captures and a `self-check.json` for a scratch probe page, and correctly reported a deliberately missing content string. | V | Executed 2026-12-19 on a probe page in the scratch directory (not a stimulus). | One probe; contrast, focus and reduced-motion behaviour are not checked by the helper; its 200 % text state scales the root font size, which does not enlarge px-sized text. |
| EV-VE-VX-2026-500C | `brief-pipeline-test/content.json` parses, has 38 strings and 393 words. | V | Counted by script, 2026-12-19. | Product and company names not checked against real trademarks (U). |
