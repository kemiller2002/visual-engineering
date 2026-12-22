---
id: RR-VE-VX-2026-0D03
title: Human Evaluation Protocols — First Impression, Memorability, Pairwise Quality and Emotional Fit
project: visual-excellence
document_type: experiment-specification
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team D)
purposes: [verify, apply]
audiences: [researcher]
---

# Human Evaluation Protocols — First Impression, Memorability, Pairwise Quality and Emotional Fit

> ## STATUS: HUMAN VALIDATION PENDING — NOT RUN
>
> - **No participants have been recruited, contacted, screened or paid.**
> - **No human data exist for any protocol in this document.**
> - **Authorisation is required before anything here is run:** a decision by
>   the programme owner, an ethics / human-subjects review appropriate to the
>   owner's institution and jurisdiction, a privacy review, and a budget.
>   The research protocol (`RR-VE-VX-2026-0001` §3, §9) currently forbids
>   recruitment.
> - Nothing in this document may be cited as a result. AI ratings of the
>   same stimuli are **not** a substitute and must never be reported as
>   human perception, memory or emotion.
> - Every number below labelled *assumption* is a planning assumption, not a
>   measurement. The sample sizes follow from those assumptions by the
>   arithmetic shown and must be recomputed from pilot data.

Three ready-to-run protocols:

- **A. First impression** at 50 ms, 500 ms, 3 s, 10 s and 30 s. These are
  experimental conditions. They are not claimed to be human thresholds.
- **B. Recognition and recall** at immediate, minutes, hours and days.
- **C. Perceived quality and emotional fit** by pairwise comparison.

Evidence IDs `D###` refer to `RR-VE-VX-2026-0D01`; hypotheses `H-D###` to
`HY-VE-VX-2026-D###` in `RR-VE-VX-2026-0D02`. Related existing
specifications: `EX-COMP-012` (timed exposure for comprehension, proposed)
and `RR-VE-VX-2026-0F01` (blind **AI** evaluation of the lab stimuli; the
human protocols here are its pending counterpart).

---

## 0. Common elements

### 0.1 Stimuli

| Set | Content | Use | Constraint |
| --- | --- | --- | --- |
| **L** lab stimuli | Original pages built in this programme: 3 briefs × 5 variants = 15, plus purpose-built same-genre foil pages | A, B, C | Original work; may be shown and published. |
| **X** corpus stimuli | Captures of third-party sites (cohorts W, N, P, C) | A (tier 2), B (tier 2) | **Not to be used until a legal review confirms that showing third-party captures to participants is permitted.** Captures are never redistributed or published; participants see them only inside the session. If the review is negative, set X is dropped and tiers 2 use additional lab-built stimuli. |

All stimuli are static desktop captures, 1440 × 900 above-fold, shown at
native pixel size inside a neutral mid-grey frame. Static captures remove
motion, scroll and interaction, so these protocols measure the first screen
only. That is a stated limit (`HY-BEAUTY-007`, `-015`), not an oversight.

Stimulus identifiers shown to participants and analysts are random codes.
Cohort, variant type, award status and authorship are held in a key file
that analysts do not open until the analysis script is frozen.

### 0.2 Participants and panels

| Panel | Inclusion | Notes |
| --- | --- | --- |
| **Lay** | Adults (18+), fluent in the study language, normal or corrected vision, desktop or laptop with viewport ≥ 1280 × 720, no professional design training | Recruited through a participant platform that supports fair pay and withdrawal. |
| **Designer** | Adults with ≥ 2 years of paid visual, web or product design work (self-declared, with one verification question) | Used in protocol C only. Not the creators of any stimulus. |

Exclusion before participation: self-reported photosensitive epilepsy or
history of seizures triggered by flicker (protocol A uses brief flashes and
masks); prior participation in another protocol of this programme.

Demographics collected: age band, gender (optional), country of residence,
first language, design experience band, colour-vision self-report. Nothing
else. The sample will be WEIRD-skewed unless recruitment is deliberately
stratified (D096); the country distribution is reported with every result.

### 0.3 Environment and timing

- Protocol A's 50 ms and 500 ms conditions need controlled timing. Preferred
  delivery is a laboratory display with known refresh rate (50 ms = 3 frames
  at 60 Hz). Online delivery is acceptable **only** with frame-accurate
  presentation (requestAnimationFrame scheduling, pre-decoded images), a
  logged frame count per trial, and exclusion of trials whose logged
  duration differs from nominal by more than one frame.
- Display refresh rate, viewport, device pixel ratio and browser are logged.
  Zoom must be 100 %; the session checks this with a known-size calibration
  element and stops otherwise.
- Reported durations are **nominal**. The achieved distribution is reported
  beside them.

### 0.4 Blinding

Participants are told only that the study is about "how people respond to
website designs". They are not told about awards, AI generation, variants
or hypotheses. Experimenter contact is by fixed written script. Analysts
work on coded data. Full debriefing follows the final session.

### 0.5 Pre-registration and deviations

Before launch: freeze this document's version, the stimulus list (with
SHA-256 of every image), the analysis script and the exclusion rules, and
record the commit. Any later change is listed as a deviation with its
reason. Results are reported whether or not they support a hypothesis.

### 0.6 Implementation note

Analysis and presentation code written for these protocols follows the
repository's functional style: pure functions over immutable trial records,
`const`, map/filter/reduce, side effects (rendering, storage, network)
isolated at the edges.

---

## A. First impression at 50 ms, 500 ms, 3 s, 10 s, 30 s

**Tests:** H-D001, H-D002, H-D003, H-D004; supplies human reference data for
H-D009, H-D010, H-D011, H-D013.

### A.1 Design

- **Factor 1, exposure duration, between participants:** 50 ms, 500 ms, 3 s,
  10 s, 30 s. Between-participant assignment is essential: D004 shows that
  repeating a stimulus roughly doubles agreement between brief and long
  exposures. No participant sees any stimulus twice, with one exception
  (A.5, retest block, analysed separately).
- **Factor 2, stimulus, within participants:** every participant in a
  duration group rates each assigned stimulus once.
- **Separate annotation group** (10 s exposure, not part of the duration
  factor) rates each stimulus on perceived complexity, prototypicality
  ("looks like a typical site of its kind") and novelty. These ratings are
  never collected from the participants who give appeal ratings (avoids
  common-method inflation; needed by H-D003, H-D004).
- **Low-pass control (optional arm):** an additional 10 s group sees
  Gaussian-blurred versions matched to the information plausibly available
  at 50 ms (D004). It separates "less time" from "less detail" for H-D002.

Random assignment to group by the session software (seeded, logged).

### A.2 Trial sequence

1. Fixation cross, 500 ms, on mid-grey.
2. Stimulus for the assigned duration.
3. **Backward mask, 200 ms, in every condition** (so that conditions differ
   in exposure only): a block-scrambled mosaic made from tiles of other
   stimuli in the set, a different mask on each trial, mean luminance and
   contrast matched to the set average.
4. Response screen (self-paced, response time logged):
   - **Appeal:** "How visually appealing was this page?" 1 (not at all) – 7
     (extremely).
   - **Interest:** "How interesting did it look?" 1–7.
   - Order of the two items fixed within participant, counterbalanced
     between participants.
5. Inter-trial interval 800 ms.

Photosensitivity safeguard: stimulus onset, mask and blank produce at most
three luminance transitions within any one-second window (fixation → image →
mask → response screen), and the self-paced response keeps the overall rate
far below three flashes per second. Masks avoid high-contrast red and
large-area full-field black-to-white alternation.

Additional measures by condition:

| Measure | Conditions | When |
| --- | --- | --- |
| "Noticed first" click on a blank wireframe of the page regions | 3 s only | After the two ratings, on a random third of trials (H-D009) |
| Hierarchy clarity: "It was clear where to look first" 1–7 | 3 s, 10 s, 30 s | Random third of trials (H-D010) |
| VisAWI-S (D034) | 10 s, 30 s | For a random 6 stimuli per participant, after the main block, with the stimulus shown again — analysed as a secondary, repeated-exposure measure only |
| Familiarity: "Have you seen this website before today?" yes / no / unsure | all (set X only) | End of session, thumbnails |

The 50 ms and 500 ms groups are not asked for trust, usability or
credibility. D003 indicates such judgments at brief exposure are inferences
from appearance; collecting them invites reporting them as something more.

### A.3 Counterbalancing and order

- Stimulus order: independently randomised per participant, with the
  constraint that two variants of the same brief are separated by at least
  three other stimuli.
- Because variants of one brief share content, each participant sees **at
  most two variants per brief** (one conventional of `v1`/`v2`, one of
  `v3`/`v4`/`v5`), assigned by a balanced incomplete block so that every
  variant is seen equally often and every conventional–concept pairing
  occurs equally often across participants. Remaining trials are foils and
  (tier 2) corpus stimuli.
- Practice: six trials with stimuli not in the set, at the assigned
  duration, not analysed.
- Session length is equalised as far as possible by planned missingness: in
  the 30 s group each participant sees half the stimulus list.

### A.4 Exclusion rules (fixed in advance)

Participant-level:

1. Fails two or more of four attention checks (instructed-response trials).
2. Uses a single response value on > 90 % of trials for either item.
3. More than 20 % of trials invalid by the timing rule (0.3).
4. Viewport, zoom or device check failed or changed mid-session.
5. Median response time under 400 ms.
6. Duplicate participation (platform ID).

Trial-level: timing deviation greater than one frame; window lost focus
during stimulus; (set X) stimulus marked "seen before" by that participant
— those trials are analysed separately, not deleted.

Exclusions are counted and reported by group. Excluded participants are
replaced until the planned completed sample is reached. A sensitivity
analysis repeats the primary analyses with no exclusions.

### A.5 Retest block (reliability)

After the main block, participants in the 3 s and 10 s groups re-rate ten
stimuli they have already seen (announced as "a few pages again"). These
data estimate within-rater consistency so that rater × stimulus variance
("private taste") can be separated from error (H-D013; D039–D041). They are
excluded from all first-impression analyses.

### A.6 Sample-size rationale (assumptions and arithmetic)

**Goal 1 — reliable stimulus means.** Stimulus-level correlations are
attenuated by unreliable means. Reliability of a mean of *k* raters
(Spearman–Brown): R_k = kρ₁ / (1 + (k − 1)ρ₁), where ρ₁ is single-rater
reliability.

- *Assumption:* ρ₁ = 0.15 at ≥ 500 ms. Rationale: D047 reports intraclass
  coefficients of about .2 for art, D049–D050 Krippendorff's alpha of
  0.25–0.37 for designers on UIs; lay ratings of competent pages are assumed
  somewhat lower.
- *Assumption:* ρ₁ = 0.08 at 50 ms (less information; D004).

| k | R_k at ρ₁ = 0.15 | R_k at ρ₁ = 0.08 |
| --- | --- | --- |
| 20 | 20(.15)/(1 + 19(.15)) = 3.00/3.85 = **.78** | — |
| 30 | 4.50/5.35 = **.84** | 2.40/3.32 = **.72** |
| 40 | 6.00/6.85 = **.88** | 3.20/4.12 = **.78** |

Choice: **k = 40 ratings per stimulus per duration.** Expected attenuation
of a 50 ms ↔ 10 s correlation is √(.78 × .88) = .83, so a true correlation
of .85 would be observed as about .70. Disattenuated correlations are
reported beside raw ones.

**Goal 2 — precision of stimulus-level correlations (H-D001).** With *n*
stimuli the Fisher-z standard error is 1/√(n − 3).

- n = 60: SE = 1/√57 = .132; for r = .70 the 95 % interval is .54 to .81.
- n = 120: SE = 1/√117 = .092; for r = .70 the interval is .60 to .78.

Power to distinguish r = .70 from r = .45 (the kind of gap H-D001 predicts),
treating the two correlations as independent (conservative here, since both
share the 10 s group): difference in z = .867 − .485 = .383.

- n = 60: SE of difference = √2 × .132 = .187; ratio 2.04; power ≈ **53 %**.
- n = 120: SE of difference = √2 × .092 = .131; ratio 2.93; power ≈ **83 %**.

So **60 stimuli give estimates, not a test; 120 are needed for a
confirmatory test of H-D001.**

**Participants.**

| Tier | Stimuli | Per participant | Completed per group | Completed total | Recruited at 15 % exclusion (*assumption*) |
| --- | --- | --- | --- | --- | --- |
| 1 (pilot, estimation) | 60 | all 60; 30 s group sees 30 | 40 × 4 groups + 80 (30 s) | 240 | 240/.85 = **283** |
| 2 (confirmatory) | 120 | 60 of 120; 30 s group sees 30 | 80 × 4 + 160 (30 s) | 480 | 480/.85 = **565** |
| Annotation group (both tiers) | all | all (tier 2: half each, doubled n) | 40 ratings per stimulus | 40 / 80 | **48** / **95** |

**Goal 3 — the duration × variant-type interaction (H-D002).** Simplest
contrast: the within-participant difference (concept-led minus conventional
rating) compared between the 500 ms and 30 s groups. Minimal detectable
difference at 80 % power, two-sided α = .05: δ = 2.80 × σ × √(2/n).

- *Assumption:* σ = 1.0 scale point for the per-participant difference score.
- n = 40 per group: δ = 2.80 × √(.05) = **0.63** points.
- n = 80 per group: δ = 2.80 × √(.025) = **0.44** points.
- H-D002's smallest effect of interest of 0.25 points would need
  n = 2(2.80)²/(0.25)² = 15.68/.0625 ≈ **251 per group** for this two-group
  contrast.

A linear trend over all five log-durations in a mixed model is more
efficient than the two-group contrast, but **tier 1 can detect only a large
interaction and tier 2 a moderate one.** With three briefs, brief is
effectively a fixed factor; results do not generalise beyond these briefs
however many participants are run. More briefs, not more participants, is
the remedy.

Estimated session length: 6–10 min (50 ms, 500 ms), about 12 min (3 s),
about 20 min (10 s; 30 s with half list). Pay is set from the longest
median pilot duration at or above the platform's recommended hourly rate.

### A.7 Analysis plan

Primary, in this order:

1. **Reliability per duration:** ICC(2,1) and ICC(2,k) with 95 % intervals,
   model and type reported as in D046; split-half stimulus-mean correlation
   (1,000 random splits) with Spearman–Brown correction.
2. **H-D001:** stimulus-level Pearson and Spearman correlations between each
   brief duration and 10 s, raw and disattenuated, with stimulus-bootstrap
   95 % intervals; bootstrap interval for r(500 ms, 10 s) − r(50 ms, 10 s).
   Repeated within the competent subset (lab `v2`–`v4`; tier 2 cohorts
   W + N + P) to check range effects.
3. **H-D002:** linear mixed model, rating ~ variant type × log₁₀(duration) +
   (1 | participant) + (1 | stimulus) + (1 | brief), separately for appeal
   and interest; the interaction coefficient with its 95 % interval is
   compared with the smallest effect of interest. Ordinal (cumulative-link)
   mixed model as a robustness check.
4. **H-D003 (tier 2 only):** cohort × duration model with annotation-group
   complexity and prototypicality as covariates.
5. **H-D004:** stimulus-level zero-order and partial correlations of novelty
   and typicality with appeal at 10 s; per-rater slopes summarised (D021).
6. **H-D013:** variance components (stimulus, rater, rater × stimulus,
   residual) from the retest block.

Rules: effect sizes with intervals for everything; no claim rests on a
p-value threshold alone; all five durations reported even if some show
nothing; per-participant distributions shown beside means; any analysis not
listed here is labelled exploratory.

### A.8 Known threats

- Online timing at 50 ms is fragile; if the valid-trial rate is under 80 %
  the 50 ms condition is run in a laboratory only.
- Longer exposure raises fluency and liking by itself (D028); a main effect
  of duration is expected and is not evidence about design.
- Mid-scale compression: ratings of competent pages cluster at 4–5, which
  lowers every correlation. Reported, not corrected.
- Above-fold static capture cannot represent motion-led work; concept
  variants that depend on motion are disadvantaged. Flagged per stimulus.

---

## B. Recognition and recall at immediate, minutes, hours, days

**Tests:** H-D005, H-D006, H-D007.

### B.1 Design

- **Retention interval, between participants:** immediate (about 1 minute,
  filled), 20 minutes, 5 hours (window 4–6 h), 24 hours (window 20–28 h),
  7 days (window 6.5–8 d). Each participant is tested at **one** interval,
  because testing changes later memory.
- **Encoding is incidental:** in the study phase participants rate each page
  for appeal. They are not told to memorise. The consent form does say that
  "you may later be asked questions about what you saw" (B.7).
- **Target / foil role, counterbalanced:** the stimulus pool is split into
  lists 1 and 2; half the participants study list 1 (list 2 serves as
  foils), half the reverse. Every stimulus is therefore a target for half
  the sample and a foil for the other half, giving a per-stimulus hit rate
  and false-alarm rate.
- **Variant assignment:** a participant studies exactly one variant per
  brief. Intact-versus-ablated comparisons (H-D006) are between
  participants.
- **Foils are same-genre.** D058 shows recognition against dissimilar foils
  is near ceiling. Each target has a foil of the same site type and similar
  layout class. For lab briefs, purpose-built foil pages with different
  content in the same genre are required; other variants of the *same*
  brief are **not** used as foils in the primary test (they share content)
  but form a secondary "which version did you see?" two-alternative test at
  the very end.

### B.2 Procedure

**Study phase (all groups).** 24 target pages, each shown for 5 s (fixed, so
that looking time cannot differ with appeal; alternative (b) of H-D005),
followed by the appeal rating. Random order; three unanalysed buffer pages
at the start and three at the end (primacy and recency).

**Retention.** Immediate group: a 60 s unrelated distractor (simple
arithmetic verification). 20-minute group: unrelated questionnaire and a
neutral filler task, remaining in session. 5 h, 24 h and 7 d groups: leave
and return by invitation link; the test is available only inside the window.

**Test phase, in fixed order** (recall first, because recognition re-exposes
the stimuli):

1. **Free recall, 3 minutes.** "List every website you remember seeing.
   For each, write whatever you remember: what it was for, any name, and
   what it looked like."
2. **Cued recall.** For each studied brief or genre: "One site was a
   [genre label]. What was it called? What did it offer? Describe what the
   first screen looked like."
3. **Old/new recognition.** 24 targets and 24 foils, one at a time, 3 s
   each then removed; response on a six-point scale from "sure new" to
   "sure old". Random order.
4. **Version test (secondary).** For each studied lab brief: the studied
   variant beside one unstudied variant; "which did you see?" plus
   confidence.
5. Checks: "Did you take notes or screenshots?", "Did you expect a memory
   test?" (honesty explicitly does not affect pay), familiarity with any
   real site (set X).

### B.3 Measures

- **Recognition, participant level:** hit rate, false-alarm rate, d′ and
  criterion c with the log-linear correction (add 0.5 to hits and false
  alarms, 1 to the number of trials), and area under the confidence-based
  ROC.
- **Recognition, stimulus level ("memorability"):** hit rate as target minus
  false-alarm rate as foil, across the counterbalanced halves (after D051).
- **Recall:** two trained coders, blind to condition and variant, score
  each response against a fixed checklist per stimulus: (a) site identified
  at all, (b) purpose correct, (c) name correct or near, (d) number of
  correct distinctive visual details, (e) intrusions. Agreement on a 20 %
  subset must reach Cohen's κ ≥ .70 per category before the remainder is
  coded; disagreements are resolved by a third coder. The checklist is
  written before data collection. An AI model may pre-sort responses but
  may not be a coder of record.
- Study-phase appeal ratings (covariate for H-D005).

### B.4 Counterbalancing

List (1/2) × variant assignment (balanced incomplete block over briefs) ×
study order (random) × test order (random). Retention interval is assigned
at enrolment, before the study phase, by seeded randomisation. Assignment
must precede study so that those willing to return are not self-selected
into the delayed groups. Enrolment requires stated willingness to return at
any of the intervals.

### B.5 Exclusion rules

1. Study-phase attention-check failure (two or more of four).
2. Test completed outside the interval window (reported, analysed
   separately).
3. Reports taking notes or screenshots.
4. Recognition performance significantly below chance (hit rate below
   false-alarm rate with a one-sided binomial p < .05), which indicates
   reversed response keys; reported.
5. Device or viewport changed between study and test in a way that alters
   image size by more than 15 %.
6. Free-recall box empty **and** median recognition response time under
   400 ms (non-engagement). Empty recall alone is data, not an exclusion.

Differential attrition is a validity threat: the proportion returning is
reported per interval, and study-phase appeal ratings of returners and
non-returners are compared.

### B.6 Sample-size rationale (assumptions and arithmetic)

**Goal 1 — consistent per-stimulus memorability (precondition of H-D005).**
D054 reports that consistency grows with responses per image according to
the Spearman–Brown formula. *Assumption:* reliability of a single
participant's response to a stimulus ρ₁ = 0.04 (a planning value; the cited
abstracts do not give it).

- k = 40 target observations per stimulus: 1.60/(1 + 39(.04)) = 1.60/2.56 =
  **.63**
- k = 80: 3.20/(1 + 79(.04)) = 3.20/4.16 = **.77**

Requirement: consistency ≥ .60 → **40 target observations (and 40 foil
observations) per stimulus per interval → 80 completed participants per
interval.**

**Goal 2 — H-D005 precision.** The stimulus-level correlation between
appeal and memorability uses n = 48 stimuli (24 + 24). Fisher SE =
1/√45 = .149; the 95 % interval around ρ = 0 is about ± .28. This is just
narrow enough to compare with the ± .30 bound, and only if memorability
consistency is adequate. Pooling the 20 min and 24 h groups after
standardising within interval, or using 96 stimuli in tier 2
(SE = 1/√93 = .104, ± .20), is preferable.

**Goal 3 — H-D006 intact versus ablated.** Approximation by two
proportions. *Assumption:* hit rates of .80 (intact) and .70 (ablated) with
equal false-alarm rates.

- n = (1.96 + 0.84)² × [.70(.30) + .80(.20)] / (.10)² = 7.84 × .37/.01 =
  **290 observations per version.**
- Each participant contributes at most three such observations (one per
  brief). *Assumption:* within-participant correlation .10 → design effect
  1 + 2(.10) = 1.2 → 348 observations → **116 participants per version,
  232 at the tested interval.**

This exceeds the 80 per interval from goal 1. H-D006 is therefore tested at
**one** pre-chosen interval (24 h) with an enlarged group. The final
analysis is a mixed-effects signal-detection model (B.7), and **a
simulation-based power analysis using pilot variance estimates must replace
this approximation before launch.**

**Participants.** *Assumptions:* 15 % loss for same-day groups, 30 % for
24 h and 7 d.

| Tier | Intervals | Completed per interval | Recruited |
| --- | --- | --- | --- |
| 1 (pilot) | 20 min, 24 h | 80 | 80/.85 = 95, plus 80/.70 = 115 → **210** |
| 2 (full curve) | immediate, 20 min, 5 h, 24 h, 7 d | 80 | 3 × 95 + 2 × 115 = **515** |
| 2 + H-D006 | as tier 2, with 24 h enlarged to 232 completed | — | 3 × 95 + 232/.70 (= 332) + 115 = **732** |

With three lab briefs the intact-versus-ablated test rests on three
stimulus pairs and cannot generalise beyond them, whatever the participant
count.

### B.7 Analysis plan

1. **Manipulation and ceiling checks:** mean corrected recognition per
   interval. If above .90 at 20 min, the foils are too easy; the test is
   declared uninformative (H-D005) and the foil set is revised before any
   further collection.
2. **Forgetting curve:** participant-level d′ by interval; linear model on
   log time (D054), with interval estimates. Descriptive at tier 1.
3. **Memorability consistency:** split-half Spearman correlation of
   stimulus memorability over 1,000 random participant splits,
   Spearman–Brown corrected, per interval.
4. **H-D005:** Spearman correlation of stimulus memorability with mean
   study-phase appeal (and with independent appeal from protocol A when
   available), stimulus-bootstrap 95 % interval, compared with (−.30, .30).
5. **H-D006:** mixed-effects probit model, response "old" ~ is-target ×
   version + (1 + is-target | participant) + (1 | stimulus); the is-target ×
   version coefficient is the d′ difference.
6. **H-D007:** standardised effect of variant type on recognition d′ and on
   coded recall (purpose and name), with intervals, and their ratio by
   bootstrap.
7. Secondary: version test accuracy; confidence calibration; relation of
   recall of visual details to recall of purpose.

### B.8 Known threats

- Five seconds of a static first screen is not a site visit. Memory for a
  real visit involves navigation, content and time.
- Lab pages carry invented brands, so brand recall has no pre-existing
  knowledge to lean on. That is cleaner but unlike real brands.
- Set composition changes memorability (D060): a concept-led page among
  conventional pages is distinctive partly because of the set. The ratio of
  concept-led to conventional targets is fixed and reported.
- Online delayed testing cannot prevent looking things up; lab brands are
  unpublished at test time to limit this.

---

## C. Perceived quality and emotional fit — pairwise comparison

**Tests:** H-D011, H-D012, H-D013, H-D014, H-D015.

Pairwise forced choice is used because it gave the smallest measurement
variance in a comparison of subjective methods (D042), with the caveat that
that study concerned image quality, not aesthetic preference.

### C.1 Design

Three tasks, each with its **own** participants (no participant does more
than one, to prevent carry-over):

| Task | Question | Panel |
| --- | --- | --- |
| **C1 Quality** | "Both pages were made for the same brief [one neutral sentence]. Which is the better-designed site for this purpose?" | Lay and Designer |
| **C2 Emotional fit** | "The site is meant to feel [intended register in two or three plain words]. Which page conveys that better?" | Lay |
| **C3 Emotion identification** | One page shown; "Which of these best describes how this page feels?" four options, one being the intended register | Lay (separate sample; runs **before** C2 data collection is analysed, and never with C2 participants) |

Stimuli: 3 briefs × 5 variants. Pairs are formed **within brief only**
(content is matched within a brief; cross-brief comparisons confound content
with design): C(5,2) = 10 pairs per brief, **30 pairs** in all.

### C.2 Trial procedure (C1, C2)

- Two pages side by side, each scaled to fit half the viewport, each with
  an "enlarge" control that shows it at full size. Left/right position is
  randomised per trial and logged.
- Response is enabled after both pages have been enlarged at least once or
  8 s have passed, whichever is later; no upper time limit; response time
  logged.
- Forced choice, no tie option. After the choice: "How strong is your
  preference?" slight / clear / strong (used for a secondary graded model).
- Each participant judges all 30 pairs once, plus **6 repeated pairs** with
  sides swapped (two per brief, randomly chosen, placed at least ten trials
  after the original) to estimate within-rater consistency.
- Brief blocks: the six possible orders of the three briefs are used
  equally often; pair order is random within a block.
- The intended emotional register for C2 and C3 is taken from each brief's
  written creative intent, **frozen before any stimulus is evaluated**, and
  phrased without design vocabulary. The four C3 options per brief are
  fixed in advance; across briefs each option serves as the intended answer
  once and as a distractor elsewhere, so option popularity does not favour
  the intended one.

### C.3 Exclusion rules

1. Fails two or more of three attention-check pairs (an intact page against
   a deliberately broken version of itself — overlapping text, missing
   stylesheet).
2. Same side chosen on > 90 % of trials.
3. Median decision time under 2 s after response enablement.
4. Viewport or zoom check failed.
5. Designer panel: fails the verification question.

**Not** an exclusion: low agreement with other participants, or
inconsistency on repeated pairs. Disagreement is the quantity under study
(D039–D041, D049); removing disagreeing raters would manufacture consensus.
Repeat-pair consistency is reported and used as a covariate only.

### C.4 Sample-size rationale (assumptions and arithmetic)

**Goal 1 — resolving a pairwise preference.** To detect that one variant is
chosen with probability .65 rather than .50 (*assumption:* a .65 split is
the smallest preference worth acting on), two-sided α = .05, 80 % power,
normal approximation for one proportion:

n = (1.96 × √(.5 × .5) + 0.84 × √(.65 × .35))² / (.15)²
  = (0.980 + 0.401)² / .0225 = 1.906 / .0225 ≈ **85 judgments per pair.**

Since every participant judges every pair once, that is **85 completed
participants per task and panel.** The Bradley–Terry model pools
information across the four pairs each variant enters, so 85 is
conservative for item strengths.

| Task / panel | Completed | Recruited at 15 % exclusion (*assumption*) |
| --- | --- | --- |
| C1 Lay | 85 | 100 |
| C2 Lay | 85 | 100 |
| C1 Designer | 30 | 36 |

The designer panel size is set by feasibility. With 30 designers the 95 %
half-width of one pair proportion near .5 is 1.96 × √(.25/30) = **± .18**:
estimation only.

**Goal 2 — C3 identification above chance.** Four options, chance .25;
*assumption:* true identification .40 is the smallest rate of interest.
Five variant types are tested, pooled over briefs, with Holm correction, so
the strictest one-sided level is .05/5 = .01 (z = 2.326):

n = (2.326 × √(.25 × .75) + 0.84 × √(.40 × .60))² / (.15)²
  = (1.007 + 0.412)² / .0225 = 2.013 / .0225 ≈ **90 judgments per variant
  type.**

Each participant sees one variant per brief (three judgments, variant types
balanced): 5 × 90 / 3 = 150 participants; *assumed* design effect for three
correlated judgments, 1 + 2(.10) = 1.2 → 180 completed → 180/.85 =
**212 recruited.**

**What these sizes cannot do.** H-D012 and H-D014 compare correlations
computed over stimuli. With 15 stimuli the Fisher SE is 1/√12 = .29, so a
difference of .15 or .25 between correlations is undetectable.
**H-D012 and H-D014 are not testable with the 15 lab stimuli.** They need
about 60 or more stimuli in an incomplete design — for example each
stimulus in 8 random within-genre pairs, 60 × 8 / 2 = 240 pairs × 85
judgments = 20,400 judgments, about 510 participants at 40 pairs each.
That is tier 2 and depends on more briefs being built.

Totals for tier 1: 100 + 100 + 36 + 212 = **448 recruited** (412 lay,
36 designers).

### C.5 Analysis plan

1. **Bradley–Terry model** per brief, task and panel: log-strength per
   variant with quasi-standard errors and 95 % intervals; an order (side)
   effect term; likelihood-ratio test against equal strengths.
   Cross-check with Thurstone Case V scaling and bootstrap intervals
   (resampling participants) following D043. Circular-triad counts per
   participant are reported as an intransitivity diagnostic.
2. **Agreement:** proportion of participants agreeing with the majority, by
   pair; Krippendorff's alpha for the binary choices per panel, for
   comparison with D049 (0.25) and D050 (0.37); within-rater consistency on
   the six repeated pairs. Private versus shared taste is discussed using
   between-rater agreement relative to within-rater consistency (H-D013).
3. **H-D015:** (i) C3 identification rate per variant type against .25,
   one-sided exact binomial, Holm-corrected, and with a mixed logistic model
   with participant and brief effects; (ii) C2 Bradley–Terry strengths of
   concept-led versus baseline variants; (iii) whether C2 strengths differ
   from C1 strengths in the lay panel — if they do not, the "emotional fit"
   judgment adds no information beyond general preference, and that is
   reported as such.
4. **H-D011 / H-D012 (AI comparison):** the AI judge receives the identical
   pairs and wording, three independent runs, sides randomised, labelled
   `evaluator: ai` with model and version. Its per-pair choice proportion
   is compared with the human proportion; item strengths are correlated
   with human strengths; the AI is placed within or outside the
   distribution of human split-half agreement (equivalence logic of D094).
   With 15 stimuli this is descriptive only (C.4).
5. **Designer versus lay (H-D014):** descriptive at tier 1.

### C.6 Known threats

- Side-by-side comparison invites feature-by-feature analysis, a more
  deliberate mode than a real first encounter. Protocol A covers the
  non-comparative case.
- "Better designed for this purpose" depends on how the brief sentence is
  understood; the sentence is fixed and published with the results.
- Variants differ in many ways at once. A preference for `v3` over `v2`
  does not identify **which** property caused it; only the ablation
  variant supports a causal statement, and only about the ablated property.
- Three briefs. Every conclusion is about these stimuli.

---

## D. Consent, privacy and ethics requirements (all protocols)

These are requirements for whoever is authorised to run the studies. They
are not a substitute for the reviewing body's own conditions.

1. **Ethics review first.** Obtain approval or a documented exemption from
   the responsible ethics / human-subjects body before any recruitment,
   including pilots and "informal" tests with colleagues.
2. **Informed consent**, in plain language, before any task: purpose in
   general terms; what participants will do and for how long; that pages
   appear briefly and include rapid image changes; payment; voluntary
   participation; withdrawal at any time without penalty and with pay for
   time completed; what data are kept, for how long, by whom; contact for
   questions and complaints.
3. **No deception beyond incomplete disclosure.** Protocol B withholds the
   specific fact that memory will be tested, to keep encoding incidental.
   The consent form states that later questions about the material may be
   asked. A full debrief explains the memory test and the reason, and
   offers withdrawal of data at that point. If the reviewing body does not
   accept this, protocol B runs with intentional encoding and is reported
   as such.
4. **Photosensitivity and comfort.** Screen for photosensitive epilepsy
   and flicker-triggered seizures; keep within three flashes per second and
   avoid saturated-red flashes (consistent with the WCAG 2.2 flash
   criterion referenced in `EV-BDE-012`); allow pausing between trials;
   state expected duration and offer breaks in sessions over 15 minutes.
5. **Data minimisation.** Collect only what §0.2 lists. No names, e-mail
   addresses, IP addresses, precise location, or device fingerprints in the
   research dataset. Platform IDs are replaced by random study IDs at
   export. The ID map needed to invite delayed-test participants
   (protocol B) is stored separately, access-restricted, and deleted when
   the last retention window closes.
6. **Free text.** Recall responses may contain personal remarks. They are
   screened and redacted before any sharing; only coded variables are
   published by default.
7. **Storage and publication.** Raw data on access-controlled storage in a
   jurisdiction compatible with the participants' data-protection law.
   Because this repository is public, **only de-identified, aggregated or
   coded data are committed**, and cells with fewer than five participants
   in any demographic breakdown are suppressed. Retention and deletion
   dates are stated in the consent form.
8. **Fair payment.** At or above the platform's recommended hourly rate and
   the applicable minimum wage, computed from the pilot's median duration;
   delayed sessions paid separately so that non-return costs nothing
   already earned. Exclusion for failed attention checks does not remove
   pay for time spent unless the platform's and the ethics body's rules
   explicitly allow it and the consent form says so.
9. **Inclusion.** Desktop-only and normal-vision requirements exclude some
   people. This is a stated limit on generalisation; it is not evidence
   about those groups. Colour-vision self-report is collected to describe
   the sample, not to exclude. Instructions meet WCAG 2.2 AA.
10. **Third-party material.** Set X is not shown until legal review (§0.1).
    Participants are told not to copy or share study images.
11. **Designers.** Recruited as paid participants, not as unpaid critique.
    No individual is identified; their employers are not recorded.
12. **AI use.** No AI system simulates a participant, completes a
    participant task, or fills in missing responses. AI evaluations are a
    separate, labelled arm (C.5 step 4; `RR-VE-VX-2026-0F01`).
13. **Minors and vulnerable groups** are not recruited.
14. **Adverse events** (for example discomfort from flicker) are logged and
    reported to the reviewing body; the session offers an immediate exit.

---

## E. What is deliberately out of scope

| Not covered | Why | Where it would go |
| --- | --- | --- |
| Eye tracking | Needs equipment, calibration and its own consent; first-click is used as a labelled proxy | Future specification; validate against UEyes (D076) first |
| Interactive task performance and the cost of unconventional navigation (H-D008) | Needs live, instrumented builds and a task design; static captures cannot test it | Separate protocol; about 63 participants per arm for d = 0.5 (arithmetic in the hypothesis registry) |
| Motion, scroll and transition effects | Static captures; D101 is the only retrieved controlled study | Separate protocol using screen recordings or live builds, with vestibular safeguards |
| Mobile viewport | Timing and viewport control differ | Replicate protocol A at 390 × 844 after desktop |
| Behavioural outcomes (conversion, return) | No such data are available or permitted | Not planned |
| Cross-cultural comparison | Needs stratified recruitment and translated, invariance-tested instruments | Tier 3 |

## F. Launch checklist (nothing is ticked)

- [ ] Programme owner authorises human-participant research
- [ ] Ethics / human-subjects approval or documented exemption
- [ ] Privacy review; data-protection basis recorded
- [ ] Legal review for set X (or decision to use set L only)
- [ ] Budget approved (tier 1 recruitment: A 283 + 48, B 210, C 448 = 989)
- [ ] Foil pages for the lab briefs built; attention-check stimuli built
- [ ] Creative-intent statements and C3 options frozen before any evaluation
- [ ] Timing validated on target hardware (photodiode or frame log)
- [ ] Pilot with 10 participants per protocol; assumptions in A.6, B.6, C.4
      replaced by pilot estimates; sample sizes recomputed
- [ ] Simulation-based power analysis for B (H-D006) completed
- [ ] Stimulus hashes, analysis script, exclusion rules frozen and committed
- [ ] Recall coding checklist written; coders trained

## Revision history

| Version | Date | Change |
| --- | --- | --- |
| 0.1 | 2026-12-19 | Initial specification of protocols A, B, C. Not run. |
