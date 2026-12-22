---
id: RR-VE-VX-2026-0D02
title: Perception Hypotheses for the Visual Excellence Programme (WP3)
project: visual-excellence
document_type: hypothesis-registry
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team D)
purposes: [verify]
audiences: [researcher]
---

# Perception Hypotheses for the Visual Excellence Programme (WP3)

Falsifiable hypotheses derived from the literature in
`RR-VE-VX-2026-0D01` (evidence IDs `EV-VE-VX-2026-D###`, abbreviated `D###`
below). They cover first impression, memorability, the novelty–usability
trade, saliency as a hierarchy proxy, rater agreement, and AI-judge validity.

**Every hypothesis here is `untested`.** All require human participants,
which this programme has not recruited and is not authorised to recruit
(protocol `RR-VE-VX-2026-0001` §3, §9). The protocols that would test them
are specified, not run, in `RR-VE-VX-2026-0D03`. AI evaluation cannot change
the status of any hypothesis about human perception, memory or emotion; it
can only change the status of H-D011 and H-D012, and only once human data
exist to compare against.

## Conventions

- Thresholds are stated **before** data. They are design choices (grade D),
  set from the cited literature and from what would change a programme
  decision. They are not known effect sizes.
- "Stimulus-level" means statistics over per-stimulus means; "rater-level"
  means statistics over individual judgments. The literature mostly reports
  the former, which overstates how well one person's reaction is predicted
  (D039–D041).
- Cohort codes (W, N, P, C, G, L) and lab variants (`v1-baseline` …
  `v5-ablation-*`) follow the protocol.
- Relationship to `HYREG-BDE-001`: each hypothesis names the `HY-BEAUTY`
  record it sharpens. None replaces one.

## Summary

| ID | Short name | Sharpens | Status |
| --- | --- | --- | --- |
| HY-VE-VX-2026-D001 | 500 ms is informative; 50 ms much less so without repetition | HY-BEAUTY-007, -017 | untested |
| HY-VE-VX-2026-D002 | Exposure duration × distinctiveness interaction | HY-BEAUTY-002, -014 | untested |
| HY-VE-VX-2026-D003 | Brief exposure favours prototypical, low-complexity pages | HY-BEAUTY-013 | untested |
| HY-VE-VX-2026-D004 | Novelty and typicality suppress each other for websites | HY-BEAUTY-002 | untested |
| HY-VE-VX-2026-D005 | Appeal does not predict recognition memory | — (new) | untested |
| HY-VE-VX-2026-D006 | Distinctive signature moments raise delayed recognition | — (new) | untested |
| HY-VE-VX-2026-D007 | Image recognition and brand/purpose recall dissociate | — (new) | untested |
| HY-VE-VX-2026-D008 | The cost of unconventional navigation is front-loaded | HY-BEAUTY-006 | untested |
| HY-VE-VX-2026-D009 | UI-trained saliency predicts first attention; classic saliency does not | — (new) | untested |
| HY-VE-VX-2026-D010 | Predicted-attention concentration tracks rated hierarchy clarity | — (new) | untested |
| HY-VE-VX-2026-D011 | AI-judge agreement with humans is dimension-specific | — (new) | untested |
| HY-VE-VX-2026-D012 | AI judges sit closer to designers than to laypeople | HY-BEAUTY-008 | untested |
| HY-VE-VX-2026-D013 | Single-rater agreement on website quality is poor | HY-BEAUTY-008 | untested |
| HY-VE-VX-2026-D014 | Designers tie quality to originality more than laypeople | HY-BEAUTY-008 | untested |
| HY-VE-VX-2026-D015 | Intended emotion is received above chance, more so for concept-led work | HY-BEAUTY-016 | untested |

---

## First impression

### HY-VE-VX-2026-D001 — 500 ms is informative; 50 ms is much less so without repetition

- **Statement:** For contemporary website above-fold captures, with each
  participant seeing each stimulus **once** at one duration, the
  stimulus-level correlation of appeal ratings between the 500 ms and 10 s
  groups is at least .70, and the correlation between the 50 ms and 10 s
  groups is at least .20 lower than that.
- **Basis:** D001, D002 (high agreement with repetition); D004 (between-subject
  agreement at 50 ms much lower; 500 ms ↔ 10 s robust).
- **Alternative explanations:** (a) the original claim is right and 50 ms
  suffices even without repetition; (b) agreement at every duration is driven
  by a few obviously poor stimuli (range effect), so within a set of
  competent sites all correlations collapse; (c) mask or display timing
  differences rather than perception; (d) modern sites differ mainly in
  detail and typography, which need high spatial frequencies, so even 500 ms
  falls short.
- **Falsification test:** between-subject duration groups in D03 protocol A.
  Falsified if r(50 ms, 10 s) ≥ r(500 ms, 10 s) − .10 with the bootstrap 95 %
  interval of the difference excluding .20; or if r(500 ms, 10 s) < .50.
  Alternative (b) is checked by repeating the analysis within cohort P+W only.
- **Required sample / measurement:** ≥ 60 stimuli; ≥ 30 raters per stimulus
  per duration; calibrated display timing; single-item appeal rating.
- **Status:** untested. **Evidence:** D001–D006.

### HY-VE-VX-2026-D002 — Exposure duration × distinctiveness interaction

- **Statement:** The appeal and interest advantage of concept-led variants
  (`v3`, `v4`) over the refined conventional variant (`v2`) of the same brief
  increases with exposure duration from 500 ms to 30 s. At 500 ms the
  conventional variant is rated equal or higher on appeal.
- **Basis:** D017 (interest arises through disfluency reduction, which takes
  time); D027 (atypical designs gain with exposure); D006 (prototypicality
  favoured at a glance); D028 (duration raises fluency).
- **Alternative explanations:** (a) longer exposure raises all ratings
  equally (D028) — a main effect, not an interaction; (b) concept-led variants
  simply contain more detail that only becomes visible later, a
  spatial-frequency account rather than an interest account; (c) the
  interaction exists for "interest" but not "appeal".
- **Falsification test:** mixed model of rating on variant type × log
  duration with random effects for participant, brief and stimulus.
  Falsified if the interaction coefficient's 95 % interval lies entirely
  below the smallest effect of interest (0.25 scale points on a 7-point scale
  between 500 ms and 30 s) or is negative. (b) is separated from the interest
  account by comparing appeal and interest ratings and by the low-pass
  control condition in protocol A.
- **Required sample / measurement:** 3 briefs × ≥ 4 variants; durations as a
  between-subject factor; appeal and interest as separate items.
- **Status:** untested. **Evidence:** D006, D017, D027, D028, D029.
- **Programme consequence:** if true, any evaluation of ambitious work at a
  single brief exposure is biased against it.

### HY-VE-VX-2026-D003 — Brief exposure favours prototypical, low-complexity pages

- **Statement:** At 50 ms and 500 ms, rated appeal decreases with rated
  visual complexity and increases with rated prototypicality across the
  corpus, and the award cohorts (W, N) show **no** appeal advantage over
  professional controls (P) at these durations; any award advantage appears
  only at ≥ 3 s.
- **Basis:** D006, D024 (inverse linear complexity–appeal for webpages), D007.
- **Alternative explanations:** (a) award sites are also lower in complexity
  and win at all durations; (b) award sites win at all durations through
  image quality alone (a low-frequency cue available at 50 ms); (c) no
  cohort difference at any duration, because lay appeal does not track jury
  criteria (D047).
- **Falsification test:** cohort × duration model with complexity and
  prototypicality ratings (from a separate rater group) as covariates.
  Falsified if W+N exceed P on appeal at 50 ms or 500 ms with a standardised
  difference ≥ 0.3 whose interval excludes 0. Outcome (c) is recorded as a
  distinct result, not as support.
- **Required sample / measurement:** real-site corpus with a family-safe
  split; captures are not redistributable, so stimuli are shown under the
  protocol's third-party-content rules (D03 §0.1).
- **Status:** untested. **Evidence:** D006, D007, D024, D047.

### HY-VE-VX-2026-D004 — Novelty and typicality suppress each other for websites

- **Statement:** Across website stimuli, the zero-order correlations of
  rated novelty and of rated typicality with appeal are each smaller in
  magnitude than their partial correlations controlling for the other, and
  both partial correlations are positive.
- **Basis:** D018 (three studies on consumer products).
- **Alternative explanations:** (a) for websites typicality dominates and
  novelty has no positive partial effect (consistent with D006); (b) novelty
  is confounded with production budget and image quality; (c) individual
  raters split into novelty-seekers and typicality-seekers (D021), so the
  pooled pattern hides opposite slopes.
- **Falsification test:** falsified if the partial correlation of novelty
  with appeal, controlling typicality, has a 95 % interval entirely ≤ 0.
  (c) is tested by per-rater slopes; (b) by the lab stimuli, where content
  and assets are held constant.
- **Required sample / measurement:** novelty, typicality and appeal from
  **different** rater groups to avoid common-method inflation; ≥ 60 stimuli.
- **Status:** untested. **Evidence:** D006, D018, D019, D021, D030.

---

## Memorability

### HY-VE-VX-2026-D005 — Appeal does not predict recognition memory

- **Statement:** Across website stimuli, stimulus-level appeal and
  stimulus-level recognition memorability (corrected hit rate against
  same-genre foils, 10–20 minute delay) correlate with |ρ| < .30.
- **Basis:** D051 (ρ = −0.36 for photographs), D052 ("little to no
  correlation").
- **Alternative explanations:** (a) negative, as for photographs; (b)
  positive for designed pages because attractive pages get longer voluntary
  looking — excluded here by fixing exposure; (c) a ceiling in recognition
  hides any relation (D058).
- **Falsification test:** falsified if the 95 % interval for ρ lies entirely
  outside (−.30, .30). A negative ρ beyond −.30 is recorded as "contradicted
  in the direction of D051", a positive one as "contradicted, appeal aids
  memory". If mean corrected recognition exceeds .90 the test is declared
  uninformative and foils are made harder.
- **Required sample / measurement:** ≥ 60 targets; split-half consistency of
  memorability ≥ .60 as a precondition (D054 arithmetic in D03 §B.6); appeal
  from an independent rater group.
- **Status:** untested. **Evidence:** D051, D052, D058.
- **Programme consequence:** a Visual Excellence Index must not derive its
  memorability dimension from aesthetic ratings.

### HY-VE-VX-2026-D006 — Distinctive signature moments raise delayed recognition

- **Statement:** For lab stimuli, the concept variant with its signature
  opening composition intact is recognised better after 24 hours than its
  ablation (`v5-ablation-*`, signature element removed, all else equal), by
  at least 0.3 in d′.
- **Basis:** D055 (unique visualization types more memorable), D057
  (embellished charts recalled better after weeks), D102 (argument).
- **Alternative explanations:** (a) any added imagery raises memorability
  regardless of concept (D055's "human recognisable object" effect); (b)
  the ablated version is simply closer to the foils; (c) the effect is
  present immediately but gone by 24 hours; (d) semantic content, not visual
  form, carries memory (D059), so ablating a visual element changes nothing.
- **Falsification test:** within-brief comparison, between participants
  (nobody sees both versions). Falsified if the d′ difference interval lies
  below 0.3 and includes 0. (a) is addressed by a second ablation that
  replaces the signature element with generic imagery of equal area.
- **Required sample / measurement:** protocol B; foils from the same brief
  genre; delayed session completion ≥ 70 %.
- **Status:** untested. **Evidence:** D055, D057, D059, D061, D102.

### HY-VE-VX-2026-D007 — Image recognition and brand/purpose recall dissociate

- **Statement:** Variant type affects screenshot recognition more than it
  affects cued recall of what the site was for and who it belonged to: the
  standardised effect of concept-led versus baseline on recognition d′ is at
  least twice its standardised effect on coded free/cued recall of name and
  purpose.
- **Basis:** D056 (recognition and recall are distinct; titles and text carry
  the message), D059 (semantics dominate memorability), D062 (salient yet
  unprocessed).
- **Alternative explanations:** (a) distinctive visuals improve both
  equally; (b) distinctive visuals **reduce** recall of name and purpose by
  drawing attention from text (a "vampire effect"; no retrieved evidence,
  grade H); (c) recall is at floor for all variants after brief exposure.
- **Falsification test:** falsified if the recall effect is ≥ 75 % of the
  recognition effect in standardised units. Outcome (b) is reported
  separately as a negative recall effect whose interval excludes 0.
- **Required sample / measurement:** protocol B with recall **before**
  recognition; two independent coders, Cohen's κ ≥ .70 on a 20 % subset
  before coding the rest.
- **Status:** untested. **Evidence:** D056, D059, D062.

---

## Novelty versus usability

### HY-VE-VX-2026-D008 — The cost of unconventional navigation is front-loaded

- **Statement:** On first use, a variant with non-standard or hidden
  navigation shows longer time to first successful navigation and lower
  first-task success than its conventional counterpart; by the third task
  within the same site the difference in task time is within ±10 %.
- **Basis:** D098 (initial cost, rapid adaptation), D100 (hidden navigation
  reduces use and discoverability), D085 (location expectations).
- **Alternative explanations:** (a) the cost persists (D100 measured single
  tasks); (b) no cost at all for some conventions (D099); (c) adaptation is
  site-specific and does not transfer, so every visitor pays the cost once.
- **Falsification test:** unmoderated task study with three sequential
  tasks per site. Falsified if the first-task difference interval includes 0
  (no front-loaded cost), or if the third-task difference still exceeds
  +10 % with an interval excluding 0 (cost persists).
- **Required sample / measurement:** this needs an interactive task study,
  which is **outside** the three protocols in D03; it is listed there as
  future work. Roughly 63 participants per arm would detect d = 0.5 at 80 %
  power, two-sided α = .05 (standard two-sample approximation
  n ≈ 2(1.96 + 0.84)²/d² = 15.7/0.25 ≈ 63).
- **Status:** untested. **Evidence:** D085, D097–D100.
- **Programme consequence:** for single-visit campaign sites the first-task
  cost is the whole cost; "users adapt" is not a defence there.

---

## Saliency as a hierarchy proxy

### HY-VE-VX-2026-D009 — UI-trained saliency predicts first attention; classic saliency does not

- **Statement:** On programme stimuli, a UI-trained saliency or importance
  model's top-ranked region matches the region humans report or click as
  "what I noticed first" at a rate at least 20 percentage points above a
  classic bottom-up saliency model, and the UI-trained model's hit rate is
  lower on concept-led variants than on conventional ones.
- **Basis:** D075 (classic models weak; training on UI data helps), D076,
  D078–D079 (task and expectation), D081.
- **Alternative explanations:** (a) both models are near a centre/top-left
  baseline and neither adds information; (b) self-reported "noticed first"
  is itself unreliable and reflects what is nameable; (c) the models
  transfer well to art-directed pages because large imagery dominates both.
- **Falsification test:** compare model top-k region hit rates with a
  position-only baseline (top-left / centre prior). Falsified if the
  UI-trained model does not beat the position-only baseline by ≥ 10 points,
  or does not beat the classic model by ≥ 20 points.
- **Required sample / measurement:** first-click or "noticed first" probe
  after a 3 s exposure (protocol A adds this as an optional measure);
  ≥ 30 responses per stimulus. First-click is a proxy for attention, **not**
  eye tracking; eye tracking would need separate equipment and consent.
- **Status:** untested. **Evidence:** D074–D081.

### HY-VE-VX-2026-D010 — Predicted-attention concentration tracks rated hierarchy clarity

- **Statement:** Entropy of the predicted attention map (UI-trained model)
  correlates negatively with human ratings of "it is clear where to look
  first", ρ ≤ −.30 at stimulus level.
- **Basis:** D082 (measured-gaze entropy correlated r = −0.65 with rated
  aesthetics on 40 pages).
- **Alternative explanations:** (a) the D082 relation holds for measured
  gaze but not predicted maps; (b) entropy merely tracks element count
  (complexity), adding nothing beyond D032 features; (c) low entropy also
  characterises empty or broken pages.
- **Falsification test:** falsified if the interval for ρ includes 0, or if
  the partial correlation controlling element count and edge density has an
  interval including 0 (then the proxy is redundant with complexity).
- **Required sample / measurement:** hierarchy-clarity item from humans;
  the feature is deterministic and can be computed now, but its **validity**
  cannot be assessed without the human ratings.
- **Status:** untested. **Evidence:** D032, D075, D082.

---

## AI-judge validity and rater agreement

### HY-VE-VX-2026-D011 — AI-judge agreement with humans is dimension-specific

- **Statement:** A current multimodal model's ratings of programme stimuli
  agree with the mean of a lay human panel within the human split-half
  margin for "interesting" and overall appeal, and fall outside that margin
  for ease of use, comfort and emotional fit.
- **Basis:** D091 (r from −0.29 to 0.85 depending on factor and model),
  D092–D093 (gaps), D094 (equivalence framework).
- **Alternative explanations:** (a) the D091 pattern is noise from n = 30
  UIs and does not replicate; (b) newer models agree on all dimensions; (c)
  apparent agreement is driven by shared sensitivity to obviously poor
  stimuli and vanishes within the competent range; (d) the model is reading
  text content in the screenshot rather than judging appearance.
- **Falsification test:** equivalence test per dimension: AI-versus-panel
  correlation compared with the distribution of split-half panel
  correlations (Spearman–Brown corrected). "Within margin" means the AI
  correlation is not below the 5th percentile of human split-half
  correlations. Falsified if the dimension pattern is reversed or if all
  dimensions fall on the same side. (c) is tested by restricting to cohort
  W+N+P and lab variants `v2`–`v4`; (d) by a text-masked rerun.
- **Required sample / measurement:** human ratings from protocols A and C;
  AI ratings labelled `evaluator: ai`, model and version recorded, three
  repeated runs to measure the AI's own test–retest.
- **Status:** untested. The AI half can be run now; the comparison cannot.
  **Evidence:** D049–D050, D091–D094.

### HY-VE-VX-2026-D012 — AI judges sit closer to designers than to laypeople

- **Statement:** On pairwise quality preference between lab variants, the
  AI judge's Bradley–Terry scores correlate more highly with those of a
  designer panel than with those of a lay panel, by at least .15.
- **Basis:** weak. D047 (experts weight originality); the conjecture that
  model training text over-represents professional design discourse is
  grade H with no retrieved evidence.
- **Alternative explanations:** (a) the reverse — crowd-rated training data
  pull models toward lay taste; (b) no difference because designer and lay
  panels agree with each other at the stimulus-mean level; (c) low designer
  agreement (D049: α = 0.25) makes the designer reference too noisy to
  distinguish.
- **Falsification test:** falsified if the difference interval includes 0
  or is negative. If designer-panel split-half reliability is below .60,
  the test is declared uninformative rather than failed.
- **Required sample / measurement:** protocol C with both panels.
- **Status:** untested. **Evidence:** D047, D049, D050, D091.

### HY-VE-VX-2026-D013 — Single-rater agreement on website quality is poor

- **Statement:** For both lay and designer panels, the single-rater
  ICC(2,1) for overall quality of website stimuli is below .50, and the
  rater × stimulus ("private taste") variance component is at least 40 % of
  the non-error taste variance.
- **Basis:** D039 (private ≈ shared for faces), D040 (75 % private for
  abstract art), D041, D047 (ICC ≈ .2 for art), D049–D050 (α 0.25–0.37).
- **Alternative explanations:** (a) websites behave like natural scenes with
  high shared taste because quality is partly functional; (b) agreement is
  high across a quality range that includes poor sites and low only within
  competent ones; (c) low agreement reflects careless rating, not taste —
  separated by the retest subset.
- **Falsification test:** falsified if the lower bound of the 95 % interval
  for ICC(2,1) is ≥ .50 in either panel. Private taste is estimated only
  from participants with a retest, so that rater × stimulus variance can be
  separated from within-rater error.
- **Required sample / measurement:** fully crossed subset (every rater in the
  subset rates the same ≥ 30 stimuli) with ≥ 20 raters; retest of ≥ 10
  stimuli per rater.
- **Status:** untested. **Evidence:** D039–D041, D046, D047, D049, D050.
- **Programme consequence:** any single "score" must be published with its
  single-rater reliability and variance components, not only a panel alpha.

### HY-VE-VX-2026-D014 — Designers tie quality to originality more than laypeople

- **Statement:** The stimulus-level correlation between rated originality
  and rated overall quality is at least .25 higher in a designer panel than
  in a lay panel.
- **Basis:** D047 (r = .88 experts versus .40 non-experts, artworks, 1996).
- **Alternative explanations:** (a) the art result does not transfer to
  functional artefacts; D018 found expertise did not alter novelty/typicality
  weights for products; (b) halo — designers rate everything about a
  favoured stimulus highly; (c) laypeople cannot judge originality without
  knowing the reference set.
- **Falsification test:** falsified if the difference in correlations has an
  interval including 0 or is below .25 with the interval excluding .25.
  Halo is reduced by collecting originality and quality from different
  halves of each panel.
- **Required sample / measurement:** protocol C extension with an
  originality item; ≥ 20 designers and ≥ 60 laypeople.
- **Status:** untested. **Evidence:** D018, D047.

### HY-VE-VX-2026-D015 — Intended emotion is received above chance, more so for concept-led work

- **Statement:** Given a creative brief's intended emotional register and a
  forced choice between two variants, lay participants pick the
  concept-led variant as the better emotional fit more often than the
  baseline (Bradley–Terry strength interval excluding equality); and in a
  separate task, participants shown one variant choose the intended emotion
  from four options above the 25 % chance rate.
- **Basis:** D048 (aesthetic fidelity is variable), D064–D066 (measurement),
  D070 (shared colour–emotion associations).
- **Alternative explanations:** (a) participants infer the intended emotion
  from the text content, identical across variants, so no variant
  difference; (b) concept-led variants are chosen for general appeal, not
  fit — controlled by also collecting overall preference and modelling fit
  conditional on it; (c) the four emotion options differ in baseline
  popularity — controlled by rotating which emotion is "intended" across
  briefs.
- **Falsification test:** falsified if identification is not above chance
  (one-sided exact binomial per variant, Holm-corrected), or if emotional-fit
  preference does not differ from overall preference (the fit judgment adds
  no information).
- **Required sample / measurement:** protocol C.
- **Status:** untested. **Evidence:** D048, D064–D066, D070.

---

## Hypotheses considered and not registered

| Candidate | Why not registered |
| --- | --- |
| "Awe-inducing pages are more memorable." | The only retrieved evidence (D052) points the other way for photographs and may be a content confound. No operational definition of an "awe-inducing page" exists yet; registering it would invite a vague test. Left as an open question in D01 §12. |
| "An inverted-U relates complexity to appeal for websites." | D024 indicates a negative linear trend once confounds are removed and D021 shows the U can be an averaging artefact. Folded into HY-D003 and HY-D004 rather than registered as a standalone shape claim. |
| "Colour palette X induces emotion Y." | D071–D072 show weak, heterogeneous, culture-dependent effects. Not testable responsibly at pilot scale. |
| "First impressions predict conversion." | No behavioural outcome data are available or permitted; D009 suggests content, not aesthetics, drives revisit intention. |

## Revision history

| Version | Date | Change |
| --- | --- | --- |
| 0.1 | 2026-12-19 | Initial registry: HY-VE-VX-2026-D001 to D015, all untested. |
