---
id: RR-VE-VX-2026-0001
title: Engineering Visual Excellence — Research Protocol v0.1 (pilot)
project: visual-excellence
document_type: research-plan
status: active
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
derived_from:
  - INPUT-8d5ca6b9c57fb5aa
  - INPUT-25de0afe46ef0064
purposes:
  - orient
  - verify
audiences:
  - researcher
  - contributor
---

# Engineering Visual Excellence — Research Protocol v0.1 (pilot)

Protocol for the Phase II programme defined by the 2026-12-19 mandate
(`INPUT-8d5ca6b9c57fb5aa`) and launch prompt (`INPUT-25de0afe46ef0064`).
This is a **pilot** protocol. It is revised with versioned reasons before any
version is frozen for discovery/held-out use. Nothing here is a finding.

## 1. Relationship to existing research

Phase II extends, and must not duplicate, these existing packages:

| Existing record | Relationship |
| --- | --- |
| `REP-BDE-0001` Beautiful Digital Experiences | Construct territory, aesthetic–usability and fluency evidence. Phase II reuses its constructs and tests them on award work. |
| `rep-ve-evl-001` Evaluation & Measurement | Measurement audit and falsification rules. Phase II's metric registry follows its validity requirements. |
| Composition Science, Design Library, Itten colour, Perceptual Envelope | Phase I foundations: cited, not re-derived. |
| `docs/application-polish-*`, `scripts/application-polish-*.mjs` | Existing browser gate tooling: reused for acceptance gates where applicable. |

## 2. Work packages

| WP | Team(s) | Deliverable | Stopping criterion |
| --- | --- | --- | --- |
| WP1 Award intelligence | A | Award/criteria registry, judging analysis, award-readiness facts | Every named award has verified or explicitly unavailable criteria |
| WP2 Corpus & capture | B, C, G | Capture tool, schema, pilot corpus (target 40–60), feature extractor, forensic cases | Pilot captured, exclusions logged, repeatability measured |
| WP3 Perception literature | D | Evidence registry with confirming and falsifying studies | Each mandate construct has evidence or a recorded gap |
| WP4 Cross-disciplinary, emotion, rhythm | E | Transfer principles, Emotional Art Direction Framework, rhythm model | Each principle has mechanism, counterexample, falsifying test |
| WP5 Interaction, motion, feasibility | H | Technique feasibility matrix | Each technique has support, fallback, a11y and cost notes |
| WP6 Business & economics | J | Commercial evidence, cost of excellence | Claims separated by evidence grade; conflicts recorded |
| WP7 Forma ecosystem | K | Capability map, gap analysis, requirements | Every claim traced to inspected code |
| WP8 Controlled laboratory | I | 3 briefs × ≥5 variants, runner, captures, gates | All variants render and pass or fail gates with recorded evidence |
| WP9 Measurement & VEI | F | Construct registry, provisional VEI, reliability analysis | Reliability computed on real ratings or marked unavailable |
| WP10 Creative pipeline | L | Agent specs, multi-pass vs single-pass experiment | Comparison run with blind evaluation |
| WP11 Red team | M | Adversarial report with responses | Every headline claim challenged |

Integration owner: the lead agent (execution recorded under WI-0024).
Subagents write to disjoint paths and do not commit.

## 3. Evidence grades

- **V — verified**: directly observed in this programme (a file read, a
  rendered capture, a computed feature) and reproducible from the repository.
- **S — sourced**: stated by a cited external source that was actually
  retrieved in this programme; the source's own quality is recorded.
- **R — recalled**: from model background knowledge with no retrieval in this
  programme. Usable as a lead only; never cited as evidence for a finding.
- **H — hypothesis**; **D — design choice**; **U — unresolved**.

Any AI rating, critique or preference is labelled `evaluator: ai` and is
**never** reported as human perception, recall, emotion or behaviour.
No human participants are recruited under this protocol.

## 4. Cohorts

| Code | Cohort | Inclusion evidence required |
| --- | --- | --- |
| W | Award winner (top tier of the awarding body) | Award page or archive naming the site, year, category |
| N | Nominee / honourable mention / lower tier | Same |
| P | Professional control (no award found) | Matched on industry/purpose; "no award found" is not "no award" |
| C | Ordinary/conventional commercial control | Matched on industry/purpose |
| G | AI-generated control | Known generator, prompt and conditions (lab-built only) |
| L | Lab stimulus (original, built here) | Source in repository |

Award tiers from different bodies are never treated as equivalent; the award
body and tier are recorded verbatim.

## 5. Capture contract

- Browser: Chromium via the pre-installed Playwright; version recorded.
- Viewports: desktop 1440×900 @1x, mobile 390×844 @1x (tablet optional).
- States: default; `prefers-reduced-motion: reduce`; (lab only) 200 % text.
- Per capture: above-fold screenshot and full-page screenshot (height capped
  at 12 000 px and the cap recorded), timestamp, final URL, HTTP status,
  navigation timing, DOM statistics.
- Third-party screenshots are **not committed**. Only derived features, a
  SHA-256 of the image and capture metadata are committed. Lab stimuli
  screenshots (original work) may be committed.
- Respect robots.txt and rate limits; one page load per state; no login,
  paywall or anti-bot bypass. A blocked or failed capture is logged with its
  reason in the exclusions log, never retried through evasion.
- The captured page is the **current** site. Unless an archived version is
  captured, `version_matches_award` is `unknown` — a current redesign is not
  the judged work.

## 6. Site record schema (v0.1)

`machine-readable/corpus-schema-v0-1.json` is authoritative. Required fields:
`site_id`, `url`, `cohort`, `award[] {body, tier, category, year, source_url,
judging_method}`, `industry`, `purpose`, `agency` (public only), `family`
(agency/brand grouping used for leakage-safe splits), `region`,
`version_matches_award`, `captures[]`, `features{}`, `annotations[]`,
`missingness[]`, `confounders[]`, `split` (`discovery` | `holdout`),
`provenance {collector, collected_at, method}`.

Raw observations (`captures`, `features`) are stored separately from
interpretations (`annotations`, scores, hypotheses).

## 7. Splits and analysis plan (written before corpus analysis)

- Split by `family` so no agency/brand spans discovery and holdout; assigned
  by a seeded hash of `family`, 70/30.
- Primary pilot question (feasibility, not inference): can the capture and
  feature pipeline run, repeat, and separate cohorts at all?
- Pre-stated exploratory comparisons (W+N vs P+C): whitespace ratio, colour
  count/entropy, edge density (visual complexity), text-area share, type-size
  ratio (largest/body), number of distinct font families, DOM node count,
  image-area share, page weight, load time. Report effect size (Cliff's
  delta) with bootstrap intervals; no p-value thresholds are used to claim
  findings at pilot scale.
- Repeatability: re-capture a subset and report per-feature relative
  difference. Annotation reliability: two independent annotators on a subset,
  weighted kappa / ICC where the scale permits.
- Any model fitting is compared with a majority-class baseline, and
  holdout results are reported even when negative.
- Predicting awards is not explaining excellence; no causal design claim is
  made from corpus associations.

## 8. Laboratory design

Three original briefs (photography portfolio; occult-storytelling fiction
world; enterprise/editorial information service). Each brief has fixed
content, purpose and function, and these variants:

1. `v1-baseline` competent baseline;
2. `v2-refined` refined conventional;
3. `v3-concept-a` concept-led original art direction;
4. `v4-concept-b` substantially different ambitious concept;
5. `v5-ablation-*` controlled removal(s) from a concept variant.

All assets are original (CSS, inline SVG, generated graphics). Variants get
random anonymous IDs for evaluation. Critics are never the creators.
Acceptance gates (accessibility, function, navigation, performance) are
independent of aesthetic scores: a failed gate is a failed variant.

## 9. Ethics and limits

No production changes, purchases, award submissions or participant
recruitment. No private business or customer data in this public
repository. Proprietary layouts and assets are never reproduced; only
abstract principles and derived measurements are recorded.

## 10. Revision log

| Version | Date | Change | Reason |
| --- | --- | --- | --- |
| 0.1 | 2026-12-19 | Initial pilot protocol | Programme start |
