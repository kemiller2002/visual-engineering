---
id: RR-VE-VX-2026-0503
title: Creative workflow and bounded Design Evolution Engine — specification (proposed constructs)
project: visual-excellence
document_type: agent-specification
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team L)
purposes: [apply, verify]
audiences: [researcher, practitioner, contributor]
---

# Creative workflow and bounded Design Evolution Engine

## 0. Status: proposed constructs, not proven systems

Everything in this document is a **proposal (grade D) or hypothesis
(grade H)**. The multi-pass workflow, the "Design Genetics" trait
representation and the Design Evolution Engine have **not** been shown to
produce better work than a single capable agent. The workflow's central
claim is tested by `RR-VE-VX-2026-0504`; the Evolution Engine is **not**
tested by that experiment and has never been run. The mandate itself
describes these as "proposed research constructs, not proven systems";
this document keeps that status.

No external source was retrieved. Recalled items are marked R and are
leads only.

| ID | Claim | Grade | Source / method |
| --- | --- | --- | --- |
| EV-VE-VX-2026-5007 | Mandate §20 lists the methodology stages and states "Concept precedes component selection"; §23 defines the Evolution Engine (different concepts, blind evaluation, refine/recombine traits, preserve rejected iterations, bounded search, maintain diversity, avoid optimising solely to a score); launch prompt §8 names the roles. | V | Read of both intake sources, 2026-12-19. |
| EV-VE-VX-2026-5008 | The VEI v0.1 rubric declares itself "unvalidated; no human reliability data", defines no composite by default, and makes gates independent of scores. | V | `machine-readable/vei-rubric-v0-1.json`. |
| EV-VE-VX-2026-5009 | Goodhart's law (a measure that becomes a target loses its value as a measure) and reports that LLM judges favour LLM-typical or own-model outputs. | R | Not retrieved in this session. Motivation for §5 only; not evidence that the guards work. |

## 1. Principles

1. **Concept precedes component selection.** No stage before
   Implementation chooses components, templates or a section pattern.
   Implementation chooses them as consequences of the art-direction
   specification.
2. **Creators never evaluate; evaluators never create.** Roles that judge
   are in fresh contexts and blind to lineage.
3. **Gates are independent of taste.** Accessibility, function, navigation
   and performance are checked by tooling, cannot be traded for visual
   merit, and are never an input to any selection score.
4. **Every stage leaves an artefact and a cost record.** Including what was
   rejected and why.
5. **Bounded.** Every loop has a round limit and a budget; stopping without
   improvement is a valid, reportable outcome.
6. **The floor remains.** The Visual Engineering context
   (`.visual-engineering/*`) applies to every stage; this workflow adds
   concept formation and independent critique above it, and does not
   relax it.

## 2. The workflow

```
S0 Intake ─▶ S1 Strategy ─▶ S2 Creative direction ─▶ S3 Art direction
        ─▶ S4 Implementation ─▶ S5 Independent critique ─▶ S6 Refinement ─┐
                                      ▲                                   │
                                      └────────── (≤ R rounds) ───────────┘
        ─▶ S7 Acceptance gates ─▶ S8 Blind evaluation ─▶ S9 Human checkpoint (pending) ─▶ S10 Record
```

Each stage: owner, entry criteria, work, artefacts, exit criteria. "Lead"
is the orchestrating agent or person; it does not create or judge designs.

### S0 Intake

| | |
| --- | --- |
| Owner | Lead |
| Entry | A request exists. |
| Work | Fix the brief, the content and function that must not change, the constraint contract, the budget (rounds, agents, time), and who may accept. |
| Artefacts | `brief.md`, `content.json`, contract reference, `budget.json`. |
| Exit | Content is frozen; budget and acceptance authority are written down. |

### S1 Strategy — Strategist

| | |
| --- | --- |
| Entry | S0 exit. |
| Work | From the brief only (no invented research): audience and their context of arrival; the page's job; personality in observable terms; emotional objective and feelings to avoid; the category's conventions and what they are for; the opportunity (what the default page fails to say about this subject); non-negotiables; content inventory with the weight each item deserves. Unknowns are listed as unknowns. |
| Artefacts | `strategy.md`. |
| Exit | Each emotional objective has a plain-language meaning for this subject; the category default is described; no visual decisions have been made; every claim about the audience is traceable to the brief or marked as assumption. |
| Prohibited | Layout, colour, type or component suggestions. |

### S2 Creative direction — Creative Director (`RR-VE-VX-2026-0501`)

| | |
| --- | --- |
| Entry | `strategy.md` accepted. |
| Work | Intent; ≥ 3 competing concepts; divergence check; generic-ness check on paper; selection with rejected record (or hand the population to the Evolution Engine, §4). |
| Artefacts | `concepts.md`, `concepts.json`. |
| Exit | Acceptance criteria A1–A7, A9 of `RR-VE-VX-2026-0501` §8, checked by someone other than the CD. |

### S3 Art direction — specialists (or the CD in the minimal form)

| | |
| --- | --- |
| Entry | A selected concept (or each surviving concept, in the Evolution Engine). |
| Work | Develop composition, typography, colour, imagery, motion, narrative/pacing and the signature moment into an implementable specification. In the full form these are separate specialist agents working from the concept record, followed by a CD reconciliation pass that removes conflicts (the specialists do not see each other's drafts until reconciliation). In the minimal form the CD writes the whole specification. |
| Artefacts | `art-direction.md` with fixed and open decisions; specialist drafts kept. |
| Exit | Criterion A8 of `RR-VE-VX-2026-0501`; the signature moment is written as an acceptance test; every motion has a reduced-motion substitute; nothing requires breaking the contract. Still no component list. |
| Note | Whether separate specialists add anything over one art-direction author is unknown (HY-VE-VX-2026-5013). The pipeline experiment uses the minimal form to bound cost. |

### S4 Implementation — Implementer

| | |
| --- | --- |
| Entry | `art-direction.md` accepted. |
| Work | Build the specified design within the contract. **This is where components and techniques are chosen.** Render at all contract viewports and states, look at the renders, correct. Record departures from the specification and why. |
| Artefacts | `index.html`, `variant.json`, renders, self-check output, `implementation-notes.md`, snapshot `round-0/`. |
| Exit | Self-check passes or failures are listed; every "may not change" decision is implemented or explicitly reported as not achieved; the implementer has looked at desktop and mobile renders. |
| Prohibited | Replacing the concept with a familiar pattern because it is easier; silent departures. |

### S5 Independent critique — Visual Critic (`RR-VE-VX-2026-0502`)

| | |
| --- | --- |
| Entry | A build exists; it has been copied to a blind directory under a random ID with no lineage. |
| Work | Blind critique in the located-finding format. In parallel and separately, the CD writes a fidelity review (`RR-VE-VX-2026-0501` §6) — the CD review is direction, not evaluation. |
| Artefacts | `critique-<round>.json`, `cd-review-<round>.md`. |
| Exit | Critique passes the format check (all fields, blinding intact, premature-acceptance checks C1–C8). |

### S6 Refinement — Refiner

| | |
| --- | --- |
| Entry | Critique and CD review for the round. |
| Work | Triage every finding (accept / reject with reason / defer). Each accepted change is run as an **experiment**: change, render, compare before/after, keep or revert. Defects are fixed first. Changes that damage a listed strength or a "may not change" decision are reverted. |
| Artefacts | Updated `index.html`, `refinement-log-<round>.json` (finding → decision → change → observed result → kept/reverted), snapshot `round-<n>/`, rejected variants kept. |
| Exit | Every `defect` is fixed or has a recorded rejection; the round budget is not exceeded. Loop to S5 with a **new** critic instance, at most `R` rounds (default `R = 2`). |
| Stop early | No `defect` findings remain and the critic's verdict is not `not-ready`; or a round produced no kept change. |

### S7 Acceptance gates — independent tooling

| | |
| --- | --- |
| Entry | Refinement stopped. |
| Work | Run the gate runner: accessibility, functional completion, navigation, performance, contract conformance. No agent that created or critiqued the work runs or interprets the gates. |
| Artefacts | Machine-readable gate results. |
| Exit | Pass, or fail recorded. **A failed gate is a failed variant**; one repair round is allowed, after which the result stands. Visual merit cannot offset a failure. |

### S8 Blind evaluation — independent evaluators

| | |
| --- | --- |
| Entry | Gate results exist (failed variants are still evaluated but reported with the failure). |
| Work | Evaluators who took no earlier part compare candidates pairwise and rate VEI dimensions separately, blind, randomised order and side. |
| Artefacts | Ratings, pairwise choices, evaluator critiques, all labelled `evaluator: ai` unless human. |
| Exit | Results reported with disagreement. No composite score unless its weights and a sensitivity analysis are stated. |

### S9 Human-judgment checkpoint — **pending**

No stage above contains a human. Until an authorised human review exists,
the workflow's output is "accepted by gates, preferred by AI evaluators",
which is a weaker statement than "good". The record for every run carries
`human_review: pending` and the question a human should answer (is the
selected design better than the control; is anything embarrassing or
derivative). Recruitment of participants requires authorization and is out
of scope here.

### S10 Record

Prompts, inputs, model/runtime identity (`unknown` where unavailable),
per-stage cost (agents, iterations, wall-clock, tokens or
`unavailable — not zero`), output hashes, rejected concepts and variants
with reasons, deviations from this workflow.

### 2.1 Acceptance definition

A design is **accepted** only if: all gates pass (S7); no unresolved
`defect` from the last critique; the CD confirms the signature moment
acceptance test on the final render; blind evaluation (S8) does not rank
it below its own pre-refinement snapshot; and the human checkpoint is
either done or explicitly recorded as pending. Acceptance is a statement
about process completion, not about excellence.

### 2.2 Minimal and full forms

| Form | Stages | Agent invocations (R = 2) | Use |
| --- | --- | --- | --- |
| Minimal | S1, S2+S3 by CD, S4, (S5, S6) × R | 1 + 1 + 1 + 2 × (critic + refiner) = 7, plus optional CD reviews | Pipeline experiment; routine work. |
| Full | S1, S2, S3 with 3–6 specialists + reconciliation, S4, (S5 + CD review, S6) × R | ≈ 14–17 | Only if specialists are shown to help. |

### 2.3 Known ways this workflow could be worse than one good pass

- More hand-offs lose information; the implementer may build a description
  rather than a picture.
- Critique loops regress work toward the conventional mean.
- A weak concept, faithfully executed and polished, stays weak; the
  workflow has no proof that its concepts are better than a single agent's
  implicit one.
- It costs several times more (see `RR-VE-VX-2026-0504` cost analysis).
- All roles are one model; "independent" critique may only restate the
  creator's own blind spots.

## 3. Design Genetics as used here

"Design Genetics" is a **metaphor for bookkeeping**, not a theory of
design. A candidate design is described by a *trait vector* (the 12
dimensions of `RR-VE-VX-2026-0501` §4.3, to be replaced by the programme's
trait registry when available) plus its concept sentence. Traits are
**abstract and transferable** (e.g. `pacing: single-climax-then-rest`);
they are never a description from which a specific third-party work could
be reconstructed.

What the metaphor is allowed to do: make "different" checkable, record
lineage, and state recombination rules. What it must not be taken to
imply: that traits are independent, additive or heritable in effect. The
mandate (§5) explicitly raises "why individually good elements may form an
ordinary whole"; trait interactions are expected, which is why
recombination below is constrained and why its value is a hypothesis.

## 4. The bounded Design Evolution Engine (experimental)

A procedure for exploring several concepts under blind selection while
keeping them different. It wraps stages S2–S8.

### 4.1 Definitions and default parameters

| Parameter | Default | Hard cap |
| --- | --- | --- |
| Population size `P` (built candidates per generation) | 4 | 6 |
| Generations `G` | 2 | 3 |
| Survivors per generation `K` | 2 | 3 |
| Refinement rounds per candidate per generation | 1 | 2 |
| Total candidate builds | ≤ 8 | 12 |
| Total agent invocations (all roles, evaluators included) | budget set in `budget.json` before start | 60 |
| Blind evaluators per generation (selection panel) | 3 | — |
| Hold-out evaluators (final only) | 3 | — |

The engine **halts** when any cap is reached, whatever the state.

### 4.2 Generation 0 — a population of substantially different concepts

1. S1 once. S2 produces ≥ `P` concepts (not 3) with trait vectors.
2. **Population diversity constraint**: every pair in the population
   differs on ≥ 4 trait dimensions including `composition_structure` or
   `signature_type` (as RQ-VE-VX-2026-5003), **and** across the population
   at least 3 distinct values appear on each of `composition_structure`,
   `colour_strategy`/`value_key` (combined), and `signature_type`.
3. One candidate is the **conventional anchor**: the best version of the
   category default, built with the same care. It is the yardstick: if
   concepts do not beat the anchor, that is the finding.
4. S3–S4 for each candidate, by implementers that do not see each other's
   work. One critique/refinement round each (S5–S6). Gates (S7).

### 4.3 Blind evaluation

Selection-panel evaluators (fresh contexts, blind to lineage, concept,
generation and creator) do, per generation:

- all pairwise forced choices "which is the stronger piece of design for
  this brief", order and side randomised per evaluator;
- VEI dimension ratings, dimensions kept separate, no composite;
- pairwise "how similar are these two as designs" 0–4 (used for realised
  diversity, not for merit).

Gate results are **not** shown to evaluators and are **not** part of any
score: a candidate failing a gate after its one repair round is
ineligible, full stop.

### 4.4 Selection that preserves diversity

Let merit be the pooled pairwise win share (or Bradley–Terry strength)
from the selection panel. Survivors are chosen **greedily under a
diversity constraint**, not by top-K:

1. Remove gate-failed candidates.
2. Survivor 1 = highest merit.
3. Survivor *n* = highest-merit remaining candidate that (a) differs from
   **every** already-chosen survivor on ≥ 4 declared trait dimensions
   including `composition_structure` or `signature_type`, **and** (b) has
   mean realised similarity to each chosen survivor ≤ 2 on the 0–4 scale.
   If the declared and realised measures disagree, the realised (rendered)
   measure governs.
4. If no remaining candidate satisfies (3), the slot stays empty and is
   filled in the next generation by a **fresh** concept (immigration), not
   by a near-duplicate.
5. **Dissent slot** (when `K ≥ 3`): one survivor may be the candidate with
   the highest evaluator *disagreement* (largest spread of pairwise
   outcomes) provided it won at least one third of its comparisons. Strong
   disagreement can mark work that is distinctive rather than poor;
   whether that is true is unknown (HY-VE-VX-2026-5014).
6. The conventional anchor is always carried forward unchanged as a
   reference (it does not consume a survivor slot and is not recombined).

Every non-survivor is written to the rejected record (§4.8).

### 4.5 Next generation: refine, recombine, immigrate

The next generation's `P` candidates are composed of:

| Kind | Count (P = 4, K = 2) | Rule |
| --- | --- | --- |
| Refined survivor | 2 | S5–S6 round on each survivor (new critic instance). |
| Recombinant | ≤ 1 | Per §4.6. |
| Immigrant | ≥ 1 | A new concept from the CD that differs from all survivors on ≥ 4 dimensions. Guarantees the population cannot collapse to one lineage. |

### 4.6 Recombination rules

Recombination is a **directed design act by the CD**, not a mechanical
splice.

- **R1 One governing idea.** The child has exactly one concept sentence,
  inherited from one parent (the *concept parent*) or newly written. Two
  concept sentences are never merged.
- **R2 Transfer by trait group, not by fragment.** Traits move in coupled
  groups, because they interact: *structure* (`composition_structure`,
  `density`, `pacing`), *voice* (`type_voice`, `type_scale_contrast`),
  *surface* (`colour_strategy`, `value_key`, `materiality`), *image*
  (`imagery_mode`, `signature_type`), *behaviour* (`motion_role`). At most
  **two** groups are taken from the donor parent; the rest stay with the
  concept parent.
- **R3 Only evidenced traits are donated.** A donor group is eligible only
  if blind evaluation or critique located a strength in it (a
  `strengths_to_protect` entry, or a VEI dimension on which the donor
  out-rated the concept parent for a majority of panel evaluators).
- **R4 Re-justification.** The CD writes why the donated group serves the
  child's concept sentence. If it cannot, the recombination is abandoned
  and recorded.
- **R5 The signature is not averaged.** The child has one signature
  moment; it is the concept parent's unless the `image` group was donated.
- **R6 Abstract traits only.** What is transferred is the trait
  description, re-implemented. No copying of a third-party work's
  diagnostic features; within the lab, source may be reused between
  original candidates.
- **R7 A recombinant must remain distinct**: ≥ 3 trait dimensions different
  from each parent, otherwise it is a refinement and is recorded as one.
- **R8 Lineage recorded**: parents, donated groups, justification.

Cross-domain recombination (mandate §16) enters as an **immigrant** whose
concept draws an abstract trait from another discipline, recorded with the
domain.

### 4.7 Stopping rules

Stop at the first of:

1. `G` generations completed.
2. Budget cap reached (builds or agent invocations).
3. **No improvement**: the best candidate of generation *g* does not beat
   the best of generation *g − 1* in a direct blind pairwise comparison by
   a majority of the selection panel.
4. **Anchor wins**: the conventional anchor is the pooled-merit leader in
   two consecutive generations. Outcome recorded: "concept-led exploration
   did not beat the conventional design on this brief".
5. **Diversity collapse**: fewer than 2 candidates satisfy the diversity
   constraint and no immigrant is admissible within budget.
6. **Gate collapse**: more than half the population fails gates in a
   generation (the direction is costing robustness).
7. Human checkpoint says stop.

The final selection is made by **hold-out evaluators** (§5), not the
selection panel.

### 4.8 Mandatory record of rejected candidates

Nothing is deleted. `evolution-log.json` holds, per candidate: id, parent
ids, generation, kind (initial / refined / recombinant / immigrant /
anchor), concept sentence, trait vector, source hash, capture paths, gate
results, panel results (per evaluator), realised-similarity results,
selection outcome, and for every rejected candidate a `rejection` object:

```json
{
  "stage": "concept | gate | selection | recombination-abandoned | stopping-rule",
  "reason": "plain statement",
  "evidence": "ids of critiques / pair results / gate results",
  "decided_by": "rule §4.4(3) | gate runner | CD | lead",
  "would_reconsider_if": "what evidence would change this"
}
```

Abandoned recombinations and concepts rejected on paper are recorded in
the same structure. A run whose record is incomplete is not reported as a
result.

### 4.9 Budget cap and cost accounting

`budget.json` is written before generation 0: caps on builds, agent
invocations, rounds and wall-clock. Every invocation appends
`{role, candidate, generation, started_utc, ended_utc, iterations, tokens}`
with tokens `"unavailable — not zero"` where the runtime does not report
them. The report states cost beside every outcome, and compares against
the cheapest alternative (a single pass and an equal-budget single agent,
as in `RR-VE-VX-2026-0504`).

## 5. Guards against optimising to the index (Goodhart)

The engine selects on evaluator judgments. Selection pressure on any
measure invites designs that please the measure. The guards:

| # | Guard | Mechanism |
| --- | --- | --- |
| GH1 | **Hold-out evaluators.** | A second panel that takes no part in any generation's selection and whose results are never fed back. It judges only at the end: final candidates versus the generation-0 population and the conventional anchor. The claim "the engine improved the design" requires the hold-out panel to prefer the final candidate to its generation-0 ancestor and to the anchor. If the selection panel shows improvement and the hold-out panel does not, the result is reported as **overfitting to the selection panel**. |
| GH2 | **Rubric not shown to creators.** | Creators, CD and refiners never see VEI dimension names, anchors, ratings or pairwise outcomes — only located critique findings. They cannot aim at the rubric text. |
| GH3 | **No composite, no single target.** | Selection uses pairwise preference under a diversity constraint; VEI dimension ratings are descriptive. No weighted sum is optimised. |
| GH4 | **Gate independence.** | Gates are run by tooling, are pass/fail eligibility conditions, never enter merit, cannot be offset, and their criteria are not tuned by anyone inside the loop. |
| GH5 | **Deterministic features are not targets.** | Screenshot features (whitespace ratio, colour entropy, edge density, etc.) are logged for analysis and never used for selection or shown to creators. |
| GH6 | **Diversity constraint and immigration.** | §4.4–4.5: selection cannot converge on one evaluator-pleasing look within a run. |
| GH7 | **Conventional anchor.** | Always present; exploration is compared with the best ordinary answer rather than with its own earlier attempts only. |
| GH8 | **Evaluator rotation.** | Fresh selection-panel instances each generation, so candidates are not tuned to one evaluator's stated reasons. (All instances share a model: rotation reduces context carry-over, not model bias.) |
| GH9 | **Mechanical-reward prohibition.** | Evaluator and critic prompts carry the VEI prohibitions: animation, negative space, novelty and complexity are never rewarded mechanically; conventional and static work can win. |
| GH10 | **Human-judgment checkpoints — pending.** | (a) Before the final claim, a human with design judgment reviews the final candidate, the anchor and the rejected record, blind to which is which. (b) A human spot-checks one selection decision per run. Both are **marked pending** in every run record until an authorised review exists; no engine result is described as validated before then. |
| GH11 | **Drift audit across runs.** | After several runs on different briefs, compare final candidates' trait vectors and realised similarity. If runs converge on the same traits regardless of brief, the engine is optimising to evaluator taste (homogenisation), and that is reported as a failure of the construct. |
| GH12 | **Label-bias awareness.** | Evaluators never see provenance, generation number or "refined" labels (lab hypothesis HY-VE-VX-2026-F007 tests label effects on AI raters). |

What the guards cannot do: hold-out evaluators of the same model family
share the selection panel's biases, so GH1 detects overfitting to *panel
instances and their context*, not to *the model's taste*. Only GH10 (humans)
or a different model family addresses that, and both are pending.

## 6. Requirements (traceable, all proposed)

| ID | Requirement | Acceptance test | Hypothesis / evidence | Priority |
| --- | --- | --- | --- | --- |
| RQ-VE-VX-2026-5010 | A workflow run records an artefact and cost entry for every stage S0–S10. | Record validator finds all artefacts and a cost entry per invocation. | D | must |
| RQ-VE-VX-2026-5011 | No artefact produced before S4 names a component, template or section pattern as the design. | Vocabulary scan + reader on `strategy.md`, `concepts.md`, `art-direction.md`. | HY-5012 | must |
| RQ-VE-VX-2026-5012 | Critics and evaluators receive stimuli only under random IDs in directories without lineage. | Directory listing check; critic unblinding reports. | EV-5004 | must |
| RQ-VE-VX-2026-5013 | Gate results are produced by tooling not invoked by creator or critic and are excluded from merit. | Run log shows runner invocation by lead; selection code takes no gate score input other than eligibility. | EV-5008 | must |
| RQ-VE-VX-2026-5014 | Refinement is bounded (default 2 rounds) and each kept change has a before/after render. | `refinement-log` entries. | D | must |
| RQ-VE-VX-2026-5015 | Evolution selection applies the diversity constraint of §4.4 and records rejected candidates per §4.8. | `evolution-log.json` validator. | HY-5014 | must (engine) |
| RQ-VE-VX-2026-5016 | Final engine claims use hold-out evaluators and carry `human_review: pending` until reviewed. | Report check. | GH1, GH10 | must (engine) |
| RQ-VE-VX-2026-5017 | A run halts at its budget cap. | Invocation count ≤ cap in log. | D | must |

Tooling implications for Forma Studio (side-by-side variants, blind IDs,
lineage, rejected-variant history) belong to the Forma requirements owned
by another team; this document only states the workflow's needs.

## 7. Hypotheses

**HY-VE-VX-2026-5012** — Fixing a concept before any component is chosen
yields pages that blind evaluators rate higher on `art_direction` and
`distinctiveness` than pages built component-first from the same content.
- *Alternative explanations*: the concept-first condition simply receives
  more deliberate thought (compute), not a better order of work; evaluators
  reward visible "idea-ness" irrespective of quality.
- *Falsification test*: `RR-VE-VX-2026-0504` B vs C (equal iteration
  budget): contradicted if B is not preferred to C and does not out-rate it
  on those two dimensions.
- *Status*: untested. *Evidence*: none.

**HY-VE-VX-2026-5013** — Separate art-direction specialists add measurable
quality over a single art-direction author at the same total budget.
- *Alternative explanations*: specialist drafts conflict and reconciliation
  averages them; more hand-offs lose the picture.
- *Falsification test*: full versus minimal form on one brief at matched
  invocations; blind pairwise.
- *Status*: untested; not covered by any planned experiment.

**HY-VE-VX-2026-5014** — Diversity-constrained selection ends with a
final candidate that hold-out evaluators prefer at least as often as the
final candidate of plain top-K selection, while keeping greater realised
diversity among survivors.
- *Alternative explanations*: the constraint keeps weak candidates alive
  and wastes budget; realised diversity is palette-deep.
- *Falsification test*: two engine runs on one brief differing only in the
  selection rule; hold-out pairwise and similarity ratings.
- *Status*: untested; engine never run.

**HY-VE-VX-2026-5015** — Recombinants produced under rules R1–R8 are
preferred to their concept parent no more often than refined survivors are
preferred to theirs (i.e. recombination has **no** advantage over plain
refinement). Stated as a sceptical null on purpose.
- *Alternative explanations if recombinants do win*: they simply receive an
  extra design pass.
- *Falsification test*: engine runs; compare parent-versus-child win
  shares for recombinants and refined survivors by hold-out evaluators.
- *Status*: untested.

**HY-VE-VX-2026-5016** — Improvement measured by the selection panel
exceeds improvement measured by hold-out evaluators (evidence of
optimising to the panel).
- *Falsification test*: no gap between panels across runs.
- *Status*: untested.

## 8. Outstanding questions

- Does any of this survive human judgment? (U — pending authorization.)
- Is evaluator disagreement a signal of distinctiveness or of poor work?
  (U — §4.4 dissent slot is a guess.)
- What is the smallest workflow that keeps the benefit, if there is one?
  The experiment's arm C (one agent, same guidance, same iterations) is
  the first probe.
- Can a different model family serve as hold-out evaluator within current
  constraints? (U — not available to this team.)
- Trait groups in R2 are asserted couplings; the lab ablations
  (`v5-ablation-*`) may show which ingredients actually interact.
