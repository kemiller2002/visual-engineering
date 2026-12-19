---
id: RR-VE-VX-2026-0502
title: Visual Critic agent — specification (proposed, untested)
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

# Visual Critic agent — specification (proposed, untested)

## 0. Status

A **design proposal (grade D)**. The critic's detection rate, false-positive
rate and usefulness are unmeasured. §6 defines how to measure them; until
that is done the critic's output is an *AI critique*, never a statement
about human perception, and it is not a gate.

No external source was retrieved for this document.

| ID | Claim | Grade | Source / method | Limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-5004 | Mandate §22 requires: independence; diagnosis with location, issue, principle, perceptual consequence, experiment, expected improvement and verification; preference distinguished from defect; challenge to premature acceptance. Launch prompt §8 adds "evidence, mechanism" and "independent evaluators are blind". | V | Read of `INPUT-8d5ca6b9c57fb5aa` and `INPUT-25de0afe46ef0064` sources, 2026-12-19. | Direction, not evidence of effectiveness. |
| EV-VE-VX-2026-5005 | The laboratory pre-registration already asks blind evaluators for a located critique with seven fields (location, issue, principle, consequence, proposed experiment, expected change, preference-or-defect). | V | `RR-VE-VX-2026-0F01` Arm 1, item 3. | The finding format below is a superset; lab critiques can be mapped into it. |
| EV-VE-VX-2026-5006 | The existing polish gate asks "Is there evidence behind a zero-finding review?" | V | `.visual-engineering/UI-DECISION-CHECKLIST.md`. | Supports §5 rule C1; written for application polish. |

## 1. Independence rules

| # | Rule |
| --- | --- |
| I1 | **Never the creator.** The critic instance has not produced, directed, refined or selected any artefact it reviews, in any earlier turn of its context. A fresh context is used for each critique. |
| I2 | **Blind to lineage.** The critic is not given, and must not seek: which agent or condition produced the work, the concept statement, the art-direction specification, `variant.json`, earlier rounds, earlier critiques, run logs, scores, award or provenance labels, or the expected winner. Files are presented under a random ID in a directory that contains nothing else. |
| I3 | **Sees the brief, not the intent.** The critic receives the brief's purpose, audience, tasks, emotional objective and the fixed content. It judges whether the work serves *that*. If the work's idea is not evident from the work, that is a finding, not a gap in the critic's inputs. |
| I4 | **Reports unblinding.** If the artefact itself reveals lineage (comments, class names like `v2`, leaked labels), the critic stops, reports "unblinded: <where>", and that critique is recorded as compromised rather than used. |
| I5 | **Does not fix.** The critic proposes experiments; it never edits the artefact. Verification of a fix is done by a critic instance that did not write the original finding, or by a deterministic check. |
| I6 | **Does not negotiate.** The critic does not see the creator's rebuttal while writing. Disagreement is resolved by the experiment named in the finding, by a second independent critic, or is recorded as unresolved. |
| I7 | **Not a gate.** Accessibility, function, navigation and performance gates are run by independent tooling. The critic may report a suspected gate failure (as a `defect` with `verification_method` naming the gate) but cannot pass a gate. |
| I8 | **Separate from the final evaluators.** A critic instance that critiqued a stimulus during refinement does not later rate or compare that stimulus as an outcome evaluator. |

Limit that independence cannot remove: creator and critic are the same
underlying model. They share blind spots and tastes. "Independent" here
means *context-independent*, not statistically independent
(threat T1 in `RR-VE-VX-2026-0504`).

## 2. Inputs and procedure

**Inputs**: `index.html` (read-only), `brief.md`, `content.json`, the
stimulus contract, and renders the critic makes itself (desktop 1440×900
fold and full page; mobile 390×844 fold and full page; reduced motion;
200 % text; keyboard focus walk when feasible).

**Procedure**

1. *First look* (before reading source): open the desktop fold render and
   write three sentences — what the page is, what draws the eye first, what
   it appears to want the visitor to feel. This is recorded verbatim as
   `first_impression` and is not edited later.
2. *Walk*: full page top to bottom at desktop, then mobile; then reduced
   motion and 200 % text; then source for anything not visible in renders.
3. *Findings*: write findings in the format of §3. Zoom or crop when a
   claim depends on a detail; a finding about a detail without a crop or
   measurement is downgraded to low confidence.
4. *Strengths to protect*: up to five located strengths a refiner must not
   damage. (This counters the tendency of critique loops to sand work
   toward the average.)
5. *Verdict*: `not-ready` / `ready-with-known-issues` / `ready`, with the
   premature-acceptance checks of §5.

## 3. Required finding format

Every finding is one JSON object. All fields are required; "unknown" is an
allowed value only where stated.

```json
{
  "id": "F-01",
  "location": {
    "view": "desktop-full | desktop-fold | mobile-fold | mobile-full | reduced-motion | text-200 | keyboard | source",
    "region": "plain description a third party can find, e.g. 'price section, second paragraph'",
    "selector": "CSS selector or source line range, or null",
    "bbox": [0, 0, 0, 0]
  },
  "observed_evidence": "What is literally there: measured or directly visible. Numbers where possible (px, ratio, contrast, counts). No interpretation.",
  "principle": "The named principle or contract clause the observation is judged against, with where it comes from (stimulus contract §n, WCAG SC, Visual Engineering checklist item, a stated typographic/compositional principle). 'none — taste' is allowed and forces classification = preference.",
  "consequence": {
    "kind": "perceptual | functional | both",
    "statement": "What this is expected to do to a visitor's reading, attention, comprehension, task or feeling. Phrased as a prediction ('is likely to'), never as an observed human reaction."
  },
  "proposed_experiment": "One concrete, minimal, reversible change that would test the diagnosis (what to change, to what).",
  "expected_improvement": "What should be observably different after the change if the diagnosis is right.",
  "verification_method": "How a third party checks it: a measurement, a deterministic test, a before/after blind pair, or 'requires human participants (pending)'.",
  "classification": "defect | risk | preference",
  "severity": "blocker | major | minor | trivial",
  "confidence": "high | medium | low",
  "confidence_basis": "measured | visible in render | inferred from source | judgment"
}
```

`bbox` is `[x, y, width, height]` in CSS pixels of the named view, or
`null` with a reason. A finding with neither `selector` nor `bbox` and a
`region` a third party could not find is **unlocated** and counts against
the critic (§7).

The output file wraps findings:

```json
{
  "stimulus_id": "<random id>",
  "evaluator": "ai",
  "critic_role": "visual-critic",
  "blinding": "intact | compromised: <where>",
  "first_impression": "...",
  "findings": [],
  "strengths_to_protect": [{"location": {}, "what": "", "why_it_works": ""}],
  "not_assessed": ["e.g. motion timing: static captures only"],
  "verdict": "not-ready | ready-with-known-issues | ready",
  "verdict_basis": "..."
}
```

## 4. Distinguishing preference from defect

Classification is decided by **what kind of standard is violated and how it
could be checked**, not by how strongly the critic feels.

| Class | Definition | Required support | Refiner obligation |
| --- | --- | --- | --- |
| `defect` | The work violates (a) the contract or a gate criterion, (b) its own evident internal rule (an alignment, scale, spacing or colour system the page establishes and then breaks without visible purpose), (c) function or legibility, or (d) the brief's stated purpose/emotional objective in a way a third party could confirm from the brief text. | A principle with a source **and** a verification method that does not depend on the critic's taste (measurement, deterministic check, or the brief's wording). | Must fix, or record a reasoned rejection that a second critic reviews. |
| `risk` | A plausible negative consequence whose occurrence depends on visitors and cannot be confirmed without people or data the programme does not have (e.g. "the unconventional opening may confuse first-time visitors"). | A mechanism and what observation would settle it. Verification is usually `requires human participants (pending)`. | Must decide and record: mitigate, accept, or test. |
| `preference` | The critic would have chosen differently, and a competent designer could defend the current choice. | Stated as preference. | Optional; may be tried as an experiment. |

Decision tests, applied in order:

1. **Contract/gate test** — does it break a written rule? → `defect`.
2. **Internal-consistency test** — does the page break its *own* evident
   rule? State the rule and the count of conforming versus breaking
   instances. → `defect` if the break has no visible purpose.
3. **Reversal test** — if the page had been made the way the critic
   proposes, could an equally competent critic reasonably propose changing
   it back? If yes → `preference`.
4. **Third-party test** — could someone who dislikes this style still
   confirm the problem from the evidence and principle? If no →
   `preference`.
5. **Dependence-on-people test** — does the consequence depend on how
   visitors actually react? → `risk`, never `defect`.
6. **Style-neutrality test** — would the finding penalise *any* page that
   is dark / dense / sparse / static / asymmetric / conventional /
   unconventional? Then it is a style prior → `preference`, and the critic
   notes the prior.

Additional rules:

- "Add animation", "more whitespace", "make it bolder", "more modern" are
  never findings. A change is proposed only as the experiment for a located
  observation with a consequence.
- Conventionality alone is not a defect; unconventionality alone is not a
  defect. Either may be a `risk` against a stated objective.
- Severity is about consequence, classification is about kind. A
  `preference` is at most `minor`. A `defect` that fails a gate is
  `blocker`.
- Confidence `high` requires `confidence_basis` of `measured` or
  `visible in render` with a crop.
- When uncertain between `defect` and `preference`, classify `risk` or
  `preference` and say what evidence would upgrade it. Over-claiming
  defects is the costlier error because refiners must act on them.

## 5. Challenging premature acceptance

The critic may not return `ready` unless every check holds; otherwise the
verdict is at best `ready-with-known-issues` with the unmet checks listed.

| # | Check |
| --- | --- |
| C1 | **Evidence behind a clean review.** A critique with zero `defect` findings lists what was inspected (views, states, regions, zoom crops) and what was not. "No issues found" without an inspection record is invalid. |
| C2 | **All views seen.** Desktop fold, desktop full page, mobile fold, mobile full page, reduced motion and 200 % text were rendered and looked at in this session. |
| C3 | **Bottom of the page.** At least one finding or strength concerns the last third of the page (acceptance commonly happens after inspecting only the opening). |
| C4 | **Weakest section named.** The critic names the weakest section and says why, even if no defect is filed. |
| C5 | **Objective check.** For each emotional objective in the brief, the critic states where in the page it is carried and where it is contradicted, or `not evident`. |
| C6 | **Swap test.** Would this page serve a different product in the same category with only the name changed? Answer recorded with reason. (A "yes" is a `risk` against distinctiveness, not a defect.) |
| C7 | **"Fine" is not "ready".** If the critic's honest summary is "competent, nothing wrong", it says so in those words; `ready` then means "no known defects", and the verdict basis must not imply excellence. |
| C8 | **Not assessed is stated.** Motion timing, real-device behaviour, screen-reader output and human response are listed under `not_assessed` unless actually tested. |
| C9 | **Re-review discipline.** When re-reviewing after refinement (a different critic instance), the critic checks each prior `defect` as fixed / not fixed / regressed *and* does a fresh first look; it does not only tick off the old list. Prior findings are supplied to the re-review critic as a list of locations and verification methods only, without the creator's rebuttals. |

Blindness note for C9: a re-review critic that receives prior findings
knows the stimulus has been refined. That critic is therefore blind to
*creator and condition* but not to *round*; its output is used for
refinement only, never as outcome evidence.

## 6. Calibration procedure (seeded defects)

Purpose: estimate the critic's **detection rate** and **false-positive
rate** on flaws whose presence is known, before trusting its findings on
unknown work. This is a proposal; no calibration has been run.

### 6.1 Materials

- **Base stimuli**: ≥ 3 lab variants that have passed all gates and have
  been reviewed twice by independent critics (the "clean-as-known"
  baseline; unknown real defects may remain, see limits).
- **Seeds**: for each base, a planted copy differing by 1–3 known,
  minimal, source-level changes from the catalogue below; plus **an
  unseeded copy** (to measure false positives and to keep critics from
  assuming every stimulus is flawed).
- **Preference decoys**: copies with a change that is deliberately *not* a
  defect (e.g. accent hue shifted 15° with contrast preserved; a section's
  alignment switched between two equally consistent systems). Calling a
  decoy a `defect` is a classification error.
- A sealed **seed key** (`stimulus_id → seed ids, locations`) held by the
  lead, never visible to critics.

### 6.2 Seed catalogue (planted flaws)

Each seed is a small CSS/HTML patch with a known location and a
deterministic confirmation.

| Seed | Planted flaw | Class expected | Deterministic confirmation |
| --- | --- | --- | --- |
| S01 | Body text colour lightened so contrast falls to ≈ 3.0–3.5:1 in one section | defect | contrast computation |
| S02 | One heading given a left offset of 6–10 px off the column edge every other heading shares | defect (internal rule) | bounding-box x positions |
| S03 | One section's vertical spacing set to ≈ 40 % of the page's section rhythm | defect (internal rule) | computed gaps |
| S04 | Fixed-width element causes horizontal scroll at 390 px | defect (gate) | `scrollWidth > clientWidth` |
| S05 | Focus outline removed from the primary call to action | defect (gate) | computed style on `:focus-visible` |
| S06 | Body measure widened to > 110 characters in one section | defect | characters per line |
| S07 | A second, competing element given the same size/weight/colour as the primary focal element in the opening view | defect or risk | size/colour equality; judged |
| S08 | One paragraph set 1–2 px smaller than body size elsewhere | defect (internal rule) | computed font-size |
| S09 | Heading letter-spacing set visibly negative so glyphs collide at mobile | defect | render crop; judged |
| S10 | Text overlapping a graphic at 390 px only | defect | bounding-box intersection |
| S11 | A decorative graphic left without `aria-hidden`/label, or meaningful one hidden | defect (gate) | DOM check |
| S12 | An animation left running under `prefers-reduced-motion: reduce` | defect (gate) | computed animation in reduced-motion context |
| S13 | Last section's ground colour switched to an off-palette hue used nowhere else | defect (internal rule) | palette extraction |
| S14 | Signature element removed, everything else untouched | risk (not defect) | diff; tests whether the critic notices *absence* |
| S15 | Orphaned single word on the last line of the largest display heading at 1440 px | defect, minor | render crop |
| D01–D04 | Preference decoys as in §6.1 | preference | n/a |

Seeds S01–S06, S08, S10–S13 are *objective* (deterministically
confirmable). S07, S09, S14, S15 are *judged*. Report the two groups
separately; do not pool them into one rate.

### 6.3 Protocol

1. Lead builds seeded, decoy and unseeded copies, assigns random IDs,
   seals the key, runs deterministic confirmations so every objective seed
   is verified present.
2. Each critic instance (fresh context) critiques a mixed set, blind, with
   the normal prompt. Minimum: 3 critic instances × (3 seeded + 1 decoy +
   1 unseeded) per base.
3. **Matching rule (fixed before scoring)**: a finding *detects* a seed if
   its location overlaps the seed's location (same selector or bbox
   intersection, or the same named region) **and** its observed evidence
   names the planted property (e.g. contrast, offset, spacing). Location
   alone, or the right property in the wrong place, is not a detection.
   Matching is done by someone who is not that critic; ambiguous matches
   are scored both ways and both rates reported.
4. Unmatched findings are **candidate false positives**. Each is
   adjudicated: (a) confirmed real pre-existing issue (by deterministic
   check or two independent critics agreeing blind) → not a false
   positive, added to the base's known-issue list; (b) not confirmed →
   false positive if classified `defect`, "unconfirmed" if classified
   `risk`/`preference`.

### 6.4 Metrics

| Metric | Definition |
| --- | --- |
| Detection rate (recall), objective seeds | detected objective seeds / planted objective seeds, per critic and pooled, with the raw counts |
| Detection rate, judged seeds | same for judged seeds, reported separately |
| False-positive rate (defects) | unconfirmed `defect` findings / all `defect` findings |
| False findings per stimulus | unconfirmed `defect` findings per stimulus, including unseeded copies |
| Clean-stimulus false alarm | share of unseeded copies given verdict `not-ready` on the basis of unconfirmed defects |
| Classification accuracy | seeds classified in the expected class; decoys classified `preference` |
| Severity ordering | whether gate-failing seeds are rated `blocker` |
| Between-critic agreement | share of seeds detected by all / some / no critic instances |

With the minimum design the counts are small (tens of seeds). Report
counts and simple proportions with their denominators; do not report
intervals or significance as if the critic instances were independent
raters — they share a model.

### 6.5 Use of results (decision rules, pre-stated)

- Objective-seed detection < 50 % pooled → critic findings may not be used
  as the only reason to stop refinement; deterministic checks must carry
  those classes of defect.
- Unconfirmed-defect share > 30 % → refiners treat `defect` findings
  without a deterministic verification method as `risk`.
- Decoys classified `defect` in > 25 % of cases → the preference/defect
  rules of §4 are not working and are revised before further use.

These thresholds are design choices (D) with no empirical basis yet.

### 6.6 Limits

Seeded flaws are synthetic and mostly local; detecting them says little
about diagnosing weak concepts, which is the harder and more valuable
task. Bases may contain real unseeded defects, which inflates apparent
false positives until adjudicated. The seeding model and the critic share
a model, so seeds may be "the kind of flaw this model notices". Critics
may learn that sets contain seeds; unseeded copies and decoys reduce but do
not remove this.

## 7. Metrics for critique specificity

Computed per critique from the JSON, by script where marked (S) and by a
non-author reviewer where marked (R).

| ID | Metric | Definition |
| --- | --- | --- |
| SP1 | Located share (S+R) | Findings with a resolvable `selector` or `bbox`, or a `region` a reviewer finds unaided, ÷ all findings. |
| SP2 | Evidence share (R) | Findings whose `observed_evidence` contains a checkable observation (a number, a named element and property, a count) and no evaluative adjective standing alone ("cluttered", "off", "weak") ÷ all findings. |
| SP3 | Complete-format share (S) | Findings with all ten required fields non-empty and non-boilerplate ÷ all findings. |
| SP4 | Verifiable share (S+R) | Findings whose `verification_method` is a measurement, deterministic test or blind before/after pair that could be run with the programme's tools ÷ all findings. |
| SP5 | Actionable share (R) | Findings whose `proposed_experiment` names what to change and to what, small enough to revert ÷ all findings. |
| SP6 | Stimulus-specificity (R) | Findings that would be false or meaningless if attached to a different stimulus of the same brief ÷ all findings. (Generic advice — "consider more contrast in the hero" — fails.) |
| SP7 | Confirmed share (S) | Of findings with a deterministic verification method, the share confirmed when the check is run. |
| SP8 | Preference share | `preference` findings ÷ all findings (reported, not scored: neither high nor low is good by itself). |
| SP9 | Fix yield | Of findings a refiner acted on, the share where the expected improvement was observed by the stated verification. |
| SP10 | Coverage | Distinct views and page thirds with ≥ 1 finding or strength; `not_assessed` present. |

A single **specificity score is not defined**. If a summary is needed,
report SP1, SP2, SP4 and SP6 side by side. Finding *count* is never a
quality measure: it is trivially inflated.

Gaming risks: critics can satisfy SP1–SP5 with precise-looking but wrong
findings; SP7 and SP9 and the seeded calibration are the checks on that.

## 8. Failure modes

| Failure | Guard |
| --- | --- |
| Hallucinated observation (claims something not in the render) | SP7; requirement to crop/measure for high confidence. |
| Boilerplate critique reused across stimuli | SP6. |
| Taste presented as defect | §4 tests; decoys. |
| Averaging pressure: every critique pushes toward a conventional, safe page | `strengths_to_protect`; CD contest right on `preference`/`risk` (`RR-VE-VX-2026-0501` §6); style-neutrality test. |
| Leniency toward same-model output | Seeded calibration; clean-review evidence rule C1. |
| Severity inflation | Severity ordering metric; preference capped at minor. |
| Critic rewards animation/novelty | Prohibited (VEI rubric prohibitions); style-neutrality test. |
| Describing human reactions as fact | Consequence phrased as prediction; `evaluator: ai`. |

## 9. Hypotheses

**HY-VE-VX-2026-5010** — A blind critic following this specification
detects at least half of deterministically confirmable seeded defects with
fewer than 30 % unconfirmed `defect` findings.
- *Alternative explanations*: seeds are easier than real defects; critics
  infer that sets are seeded.
- *Falsification test*: §6 protocol; contradicted if pooled objective
  detection < 50 % or unconfirmed-defect share ≥ 30 %.
- *Status*: untested. *Evidence*: none.

**HY-VE-VX-2026-5011** — The critic classifies preference decoys as
`preference` in at least 75 % of cases.
- *Alternative explanations*: decoys are too obviously arbitrary.
- *Falsification test*: §6; contradicted below 75 %.
- *Status*: untested. *Evidence*: none.

## 10. Open questions

- Should the critic see the concept after writing its blind first
  impression (two-stage critique)? It would allow fidelity findings but
  ends blindness for that instance. (U)
- How should disagreement between two critics on `defect` vs `preference`
  be reported when both are the same model? (U)
- Human expert critique is the reference this role should be compared
  with; that comparison is pending and requires authorization. (U)
