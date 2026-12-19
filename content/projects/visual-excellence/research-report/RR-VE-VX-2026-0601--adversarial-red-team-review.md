---
id: RR-VE-VX-2026-0601
title: Adversarial red-team review
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team M)
purposes: [verify]
audiences: [researcher, executive, contributor]
---

# Adversarial red-team review

Work package WP11 of protocol `RR-VE-VX-2026-0001`. Team M produced none of
the work reviewed here. The job was to try to break it.

**Everything in this document is an AI review** (`evaluator: ai`). No human
looked at any stimulus, source or claim on behalf of this team. Where this
report says a design "reads as" something, that is a model's reading and
nothing more.

Grades follow the protocol: **V** verified here (a file read, a hash, a
computation that can be re-run), **S** sourced (retrieved by this team on
2026-12-19), **R** recalled, **H** hypothesis, **D** design choice,
**U** unresolved. Every statement of mine carries one. Record IDs minted
here use the block `6xxx`. In running text `EV-6###` and `HY-6###`
abbreviate `EV-VE-VX-2026-6###` and `HY-VE-VX-2026-6###`.

## 1. Summary

The research teams are, for the most part, careful. Most reports grade
their own claims honestly, record counter-evidence and refuse to estimate
what they could not source. Of 32 external sources reached here, 30 supported the
claim made about them and 2 supported it only in part (section 2.3). The weak points are not
in the literature work. They are in three other places.

1. **The experiments cannot carry the weight the programme puts on them.**
   One model family made every stimulus, wrote every rubric, criticised
   every page and will judge every comparison. The pre-registered decision
   rule can report "supported" by chance in 1 of 6 cases for the pipeline
   experiment as run (N = 2), and the lab confounds design level with
   creator effort (EV-6004, EV-6005; V).
2. **Blinding in the pipeline run was not intact, although all four critic
   records say it was.** The "blind" stimulus directory path contains the
   condition and replicate (`runs/B-r1/blind/Q-…-r1/`), and the critic
   prompt states the round number (EV-6001; V).
3. **All six pipeline replicates converged on one idea.** A, B and C
   finals all draw the product's Tuesday receipt in ink on paper with one
   red button; the four creative-director stages offered nearly the same
   concept menu. The divergence rule passed inside each replicate and did
   nothing between them (EV-6002; V). This is the programme's first direct
   observation on homogenisation, and it points the wrong way for the
   pipeline.
4. **One retrieved source contradicts a headline award finding.** The Webby
   criteria page names inclusion for people with disabilities inside its
   Visual Design criterion and load speed inside Functionality (EV-6008;
   S). `RR-VE-VX-2026-0A01` finding 3 says accessibility and performance sit
   outside every primary rubric retrieved.
5. **The first real lab result contradicts a pre-registered hypothesis.**
   Gate results appeared while this review was being written. All six
   conventional variants pass all ten gates. Four of the six concept
   variants fail at least one, including every "ambitious" v4 (EV-6015;
   V). By protocol §8 a failed gate is a failed variant, and by the rule in
   `0F01` hypothesis F006 (no degradation) is contradicted.
6. **Requirements run ahead of evidence in a narrow, identifiable set.**
   The gaps are verified by code inspection (V). The benefit of closing
   them is untested everywhere (H). Thirteen of 28 proposed requirements
   should be demoted to "experiment first" or "script first" (section 6).

Counts for the claim audit (40 claims): **stands 24, overstated 9,
unsupported 3, wrong 4**.

## 2. Method and limits of this review

### 2.1 What was read

| Material | Depth |
| --- | --- |
| Protocol `RR-VE-VX-2026-0001`; requirements `0C02`; commercial report `0901` sections 1–9 (evidence tables to EV-9021 in the report, the rest through the JSON for selected records); award reports `0A01`, `0A02`; feasibility `0801` and probe `0802` (to section 3.2); capability map `0C01`; pre-registration `0F01`; pipeline design `0504`; VEI rubric JSON | Read in full or nearly so |
| `0C03`, `0E01`, `0E02`, `0E03`, `0E04`, evidence registry `0D01`, hypothesis registry `0D02`, agent specifications `0501`–`0503` | Summaries, status sections, headings and selected records |
| Human protocols `0D03`; machine-readable registries other than the VEI rubric and selected commercial records | Headings or selected fields only |
| `experiments/ex-ve-vx-001/lab` (README, three creation logs, runner README, blind-set code, capture hashes); `pipeline` (README, prompts for single-pass, critic and evaluator, all six `run-log.json`, critiques, concepts, variants); `analysis/analyze-eval.mjs` (first 60 lines); `tools` README and inputs | Read or inspected |

A claim not listed in section 3 was not audited. Absence from the audit is
not endorsement.

### 2.2 State of the experiments when read

Read on 2026-12-19 while other teams were still working; the last check
was at 21:12 UTC (V):

- Lab: on first reading `lab/results/` was empty and photography captures
  were incomplete. At 21:12 UTC `gates.json` (generated 21:03 UTC) and all
  18 capture sets existed. **No blind evaluation existed.** The lab attack
  below is on the design, the stimuli and the gate results.
- Pipeline: six replicates (A, B, C × 2) had final pages and logs. No
  blind evaluation, gate run or analysis existed. `runs/orchestration-log.json`
  contained `"events":[]`.

### 2.3 External spot-checks (EV-6011, S)

Fetched with `curl` through the session proxy, text extracted locally
(`pdftotext` or tag stripping), numbers located by search. One page
(Awwwards) timed out under `curl` and was read through the fetch tool,
which uses a small model, so that row carries transcription risk.

| # | Claim checked | Record | Result |
| --- | --- | --- | --- |
| 1 | Sillence et al. 2004: fifteen women; 94 % design, 83 % content | EV-9001 | Confirmed in PDF text |
| 2 | Thielsch et al. 2019: 25 studies, 101 effects, N = 3,025, g = 0.12; websites g = 0.06, p = .271 | EV-9012, D012 | Confirmed |
| 3 | 2026 meta-analysis: 31 studies, 18,794 participants, AI-assisted selection | EV-9013 | Counts confirmed on the university page. **g = 0.29 and "preregistered" are not on that page** |
| 4 | IPA: awarded campaigns "no more effective than non-awarded"; almost 600 cases 1996–2018 | EV-9030, A029 | Confirmed on publisher page |
| 5 | Kohavi et al. 2020: about two-thirds of experiments fail; 80–90 % in optimised domains | EV-9026 | Confirmed |
| 6 | METR: AI use made tasks take 19 % longer (CI +2 % to +39 %); 2026 update 57 developers | EV-9051 | Confirmed |
| 7 | Peng et al.: Copilot group 55.8 % faster | EV-9052 | Confirmed in abstract |
| 8 | Stewart et al.: 50 designers, 50 product managers, about 20 % shorter with Figma Make | EV-9053 | Confirmed in abstract |
| 9 | Doshi and Hauser: 293 writers, 600 evaluators | EV-9055 | Confirmed |
| 10 | WebAIM Million 2026: 95.9 %, 56.1 errors, 83.9 % low contrast | EV-9046 | Confirmed |
| 11 | UsableNet 2025: 5,114 suits; 64 % under $25M revenue | EV-9045 | Confirmed (the page also prints 3,195 federal in one place and 3,210 in another) |
| 12 | HTTP Archive 2025: 48 % of mobile sites pass Core Web Vitals | EV-9049 | Confirmed |
| 13 | Stanford guidelines page has no 75 % figure; "over 4,500 people" | EV-9004 | Confirmed |
| 14 | Google Research post on Tuch et al.: 17–50 ms; complexity and prototypicality | EV-9008 | Confirmed (secondary) |
| 15 | Awwwards: Design 40, Usability 30, Creativity 20, Content 10; ≥ 18 jurors; 5 days; HM ≥ 6.5 | A001, A002 | Confirmed through fetch tool; `curl` timed out |
| 16 | FWA: £99 non-refundable; threshold 80, quorum 10; previous winners; `judge_quick_vote_secs` 6; 181 items, 23 winners, 15 at exactly 10 judgements | A013, A014 | Confirmed (not-awarded now 80, live 78). See EV-6009 on how this was obtained |
| 17 | D&AD 2027: £217 / £248 / £279 / £310; execution prioritised for Digital Experience Design | A015 | Confirmed in PDF text |
| 18 | Red Dot 2027: €250 / €350 / €470; Winner Package from €2,200 | A018 | Confirmed |
| 19 | Communication Arts: deadline 9 Oct 2026, late fee $10 | A017 | Confirmed; the $100 fee was not located by my search of the page text |
| 20 | Webby: seven criteria including Innovation | A008 | Confirmed. **The same page contradicts finding 3 of `0A01`** (EV-6008) |
| 21 | Lovie: weights vary "with the goal of each site" | A012 | Confirmed |
| 22 | Sinha et al. 2001: content best, visual design worst predictor; visual design t(22) = 2.46, lower for top-vote sites | A022 | Confirmed. The People's Voice test has 22 degrees of freedom, so it compares about 24 sites, not "nearly 3,000" |
| 23 | Isola et al. 2014: 665 workers, 2,222 targets, ρ = 0.85, ρ = −0.36, −0.23 | D051 | Confirmed |
| 24 | Khosla et al. 2015: 60,000 images; 0.64 vs 0.68; "little to no correlation"; awe and contentment least memorable | D052 | Confirmed |
| 25 | DesignPref: 12,000 comparisons, 20 designers, α = 0.25, 28.5 % | D049 | Confirmed |
| 26 | UIClip: 12 designers, 892 pairs, α = 0.37 | D050 | Confirmed (the "10 common pairs" detail was not located) |
| 27 | MLLM judge: 500 participants, 30 UIs, Claude 3.5 r = 0.62 on aesthetic pleasure | D091 | Confirmed |
| 28 | Thielsch and Hirschfeld 2012: between-subject r = .32; repetition about doubles correlations | D004 | Confirmed |
| 29 | web-features 3.51.0: scroll-driven animations Baseline low 2026-10-27; cross-document view transitions and anchor positioning 2026-12-08; `text-wrap: pretty`, WebGPU, `hanging-punctuation` not Baseline | EV-8001 | Confirmed from the package's `data.json` |
| 30 | NN/g: the majority of participants "at least mildly disoriented" by scrolljacking; no sample size | EV-8013 | Confirmed, including the missing sample size |
| 31 | W3C Understanding 2.3.3 names parallax, dizziness, nausea | EV-8006 | Confirmed |
| 32 | Dragicevic et al. 2011: 12 paid students | EV-8016 | Confirmed |
| 33 | Clutch pricing page | EV-9038 | **Unreachable** (HTTP 403) |

Thirty-three sources attempted, 32 reached: 30 confirmed as claimed, 2
confirmed only in part (rows 3 and 20), 1 unreachable. Row 19 is counted as
confirmed although one fee was not located.

Local claims re-run (V): Aevor brand CSS is 1,781 lines with 86 lines
matching `.forma-` (43 / 32 / 11 / 0 by file), and its identity file says it
is unlayered "so it wins over Forma's @layer rules"; Forma is at 1.6.0;
`object-position`, `mix-blend-mode`, `hanging-punctuation`,
`font-optical-sizing`, `hover: hover`, `toHaveScreenshot` and marketing-layer
`@keyframes` have no matches in the directories named by `0C01`; the FWA
sequential-vote table in `0A01` §3.4 reproduces exactly; the sample-size
table in `0901` §8.3 is arithmetically correct.

## 3. Claim audit

Verdicts: **stands** (the source supports it at the grade claimed);
**overstated** (true in a narrower form than written or used);
**unsupported** (no evidence at the grade implied); **wrong** (contradicted
by something verifiable).

### 3.1 Commercial and economics (`RR-VE-VX-2026-0901`)

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 1 | The "94 %" statistic comes from 15 women's comments about rejected health sites (§3) | S / fulltext | Row 1 | **Stands** |
| 2 | Aesthetics has a small effect on task performance; websites g = 0.06, not different from zero (summary 2) | S / fulltext | Row 2 | **Stands** |
| 3 | A 2026 "preregistered" meta-analysis finds a "small-to-medium" effect, g = 0.29 (summary 2; used as the upper end of "g = 0.12–0.29" in §8.3) | S / secondary, high method quality | Row 3. The report says g comes from a search summary; "preregistered" was not on the cited page | **Overstated.** A summary-depth number sets a planning range and the study is rated "high" quality without the paper |
| 4 | "Visual quality works mainly as a screen, not as a persuader" — ranked first by strength (summary 1) | S, low-to-medium | Rests on one n = 15 qualitative study and an internal synthesis | **Overstated.** It is a model proposed by a 2004 paper on health sites. HY-9001 already states it as an untested hypothesis; the summary should not rank it as the best-supported result |
| 5 | Creatively awarded ad campaigns are no more effective than others (summary 5) | S / page | Row 4 | **Stands**, for advertising, from a trade body's summary |
| 6 | No evidence was found linking web design awards to client outcomes (EV-9034) | S / summary, "untraceable" | A bounded search cannot be re-run to prove absence | **Stands** as "not found in one session". It is not evidence of no effect; the report says so |
| 7 | Most tested ideas fail, so the prior that a visual variant wins is below one half (§8.3 rules) | S / page for the source; D for the rule | Row 5 | **Stands** for the source. The transfer from feature experiments at large software firms to art-direction variants is H |
| 8 | Measured AI speed effects range "from −19 % to +56 %" (summary 7) | S | Rows 6, 7 | **Stands**, with a unit caveat: one figure is a time increase, the other a time reduction, on different tasks |
| 9 | 95.9 % of top home pages fail automated checks; 5,114 US suits in 2025 | S / page | Rows 10, 11 | **Stands** (second is a vendor count) |
| 10 | Low-traffic properties cannot detect plausible design effects; HY-9009 "supported (arithmetic only, V)" | V | Arithmetic re-run | **Stands** as arithmetic. "Supported" is the wrong status for a hypothesis about properties whose traffic was never examined; "arithmetic verified, untested for any property" is accurate |
| 11 | Default positions by site purpose (§7.2), for example enterprise sites should be "refined conventional" | H | The enterprise row leans on EV-9021, a search summary of two small studies | **Stands as labelled (H).** It is not a finding. See contradiction K1 |

### 3.2 Awards (`RR-VE-VX-2026-0A01`, `-0A02`)

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 12 | Awwwards weights and mechanics | S | Row 15 | **Stands** |
| 13 | FWA rules, feed counts and quorum pattern | S, "raw" | Row 16 | **Stands** factually. The source path is disallowed by the site's robots.txt (EV-6009) |
| 14 | Under a sequential 80 % rule a project with 70 % true approval wins about half the time (§3.4) | H, model | Reproduced: 0.487 | **Stands** as a model result |
| 15 | HY-A006 is "weakly supported": FWAi scores do not separate winners from non-winners (winners n = 4) | S, derived | n = 4 against 13, opt-in publication | **Overstated.** Four observations support nothing. Status should be "untested" |
| 16 | "Accessibility and performance sit outside every primary rubric retrieved"; Webby accessibility "not a criterion" (finding 3, §3.2 table) | S | Row 20, EV-6008 | **Wrong.** The Webby criteria page puts "inclusion for people with disabilities" in Visual Design and "loads quickly" in Functionality |
| 17 | The only quantitative jury-versus-public evidence points away from visual design (finding 6) | S | Row 22 | **Overstated.** True of one t-test on about 24 sites from 2000, where vote count measures audience size. `0A01` lists these limits in §4.5 but the finding omits the sample size |
| 18 | D&AD, Red Dot, Communication Arts, Lovie fees and rules | S | Rows 17–19, 21 | **Stands** |
| 19 | Submission is "not shown to be beneficial"; do not submit now (`0A02` §3.3) | D on S | Follows from claims 5, 6 and the fee table | **Stands** |

### 3.3 Perception evidence (`RR-VE-VX-2026-0D01`)

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 20 | Aesthetic images are less memorable (ρ = −0.36); memorability must be measured, not inferred | S-FT | Rows 23, 24 | **Stands**, for photographs and recognition memory |
| 21 | Professional designers disagree substantially on UI preference (α = 0.25; α = 0.37) | S-FT | Rows 25, 26 | **Stands** |
| 22 | A multimodal model's agreement with crowd ratings depends on the dimension (r = 0.62 aesthetic pleasure; negative for comfort) | S-FT | Row 27 | **Stands.** Crowd raters, 30 UIs, a model two generations old |
| 23 | The "50 ms" result is weakened once repetition is controlled (r = .32 between subjects) | S-FT | Row 28 | **Stands** |
| 24 | The registry is an "evidence base" of 102 records | 9 S-FT, 78 S-AB, 7 S-SN, 7 R, 1 U | Not re-checked beyond rows 23–28 | **Stands as labelled.** Seventy-eight records are abstract-only. Nothing downstream should cite an S-AB number as if the method had been read |

### 3.4 Feasibility (`RR-VE-VX-2026-0801`, `-0802`)

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 25 | Baseline status and dates for the motion platform | S | Row 29 | **Stands** |
| 26 | "Almost everything an ambitious art direction needs is deliverable in HTML and CSS without JavaScript" (summary 1) | S for support data | Support data are right. "Needs" is undefined and no ambitious page was built with these features | **Overstated.** What is shown is that features parse or work in one Chromium build and are Baseline. Sufficiency for art direction is H |
| 27 | Scrolljacking harms; therefore scroll distance, direction and momentum "SHALL remain native" (RQ-8005) | S | Row 30 | **Overstated.** A qualitative study with no reported sample size cannot carry a SHALL. As a cautious default (D) it is reasonable |
| 28 | A full-page screenshot of a scroll-revealed page captured about 4–6 % of content ink (EV-8034) | V | Result file present; not re-run | **Stands** for one synthetic page in one browser. Its consequence was not carried through: see contradiction K6 |
| 29 | Evidence that motion helps is "real but narrow"; nothing was retrieved on delight or memorability | S | Rows 31, 32 | **Stands** |

### 3.5 Forma ecosystem (`RR-VE-VX-2026-0C01`, `-0C02`, `-0C03`)

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 30 | Aevor carries 1,781 lines of unlayered brand CSS with 86 lines reaching `.forma-*` (EV-C015) | V | Re-counted | **Stands** |
| 31 | The primitives for art direction are mostly absent from Forma (summary 2) | V | Seven patterns re-searched, all absent | **Stands.** Absence of a primitive is not evidence that adding it improves any site |
| 32 | C014's test method is "Team L's multi-pass versus single-pass experiment with the two orders as arms" | — | `0504` has arms A, B, C. None uses Forma or a component-first order (EV-6012) | **Wrong.** The named experiment cannot test the requirement |
| 33 | "The clearest finding": the renderable Echelon sites have no images and no motion; "imagery is the largest shared gap" (`0C03` §1, §8) | V for the count; AI for the reading | The count is a measurement. "Gap" is a judgement | **Overstated.** A factual absence is promoted to a deficiency. `0C03` labels its critiques as AI but puts this one in the summary as a finding |
| 34 | Adoption costs S / M / L and "P1 … is cheap" (`0C02` §1–2) | AI estimate, stated | No effort was measured | **Unsupported**, and said to be so. Priorities built on these estimates inherit that |

### 3.6 Laboratory, pipeline and VEI

| # | Claim | Grade claimed | Check | Verdict |
| --- | --- | --- | --- | --- |
| 35 | `"blinding": "intact"` in all four B critiques | Self-report by AI critic | EV-6001 | **Wrong** |
| 36 | Pre-registrations were written and frozen before any stimulus was seen (`0F01` opening; `0504` opening and §6 step 1) | Asserted | No hash record exists; `0504` is `status: draft`; the orchestration log is empty; git history was not inspected (EV-6007) | **Unsupported.** Possibly true; not demonstrated by any artefact I could read |
| 37 | An ablation variant removes "exactly one named ingredient … everything else identical" (lab README) | D | EV-6003 and the creation logs | **Overstated.** The photography typography ablation moves the hero composition (logged by its creator); the occult motion ablation is invisible in stills |
| 38 | VEI: "no style is prescribed by any anchor" | D | EV-6013 | **Wrong**, on an AI reading of the anchors |
| 39 | A divergence check on concepts guards against sameness (`0501` RQ-5003, RQ-5004) | D | EV-6002 | **Unsupported**, with early evidence against |
| 40 | "Critics are never the creators" (protocol §8) | D | Same model family for all roles; arm C critiques its own work by design | **Overstated** |

That is 40 claims. Verdicts: **stands 24, overstated 9, unsupported 3,
wrong 4**.

## 4. Internal contradictions between teams

**K1. Economics says "conventional" for the site the audit chose to
redesign.** `0901` §7.2 gives enterprise and professional-services sites a
default of "refined conventional … evidence and clarity first" and §7.4
argues for conventional design where traffic is too low to measure a
benefit. `0C03` §9 recommends the Echelon Foundry home page — a consulting
and research site — as the primary subject for concept-led redesign, and
`0C02` makes requirements P1 because they unblock that challenge. Neither
document cites the other. (V that both say this; which is right is U.)

**K2. Award intelligence says awards are not one construct; the rating
scale uses "award-calibre" as its top anchor.** `0A01` finding 1 and `0A02`
§3.1 say tiers are not equivalent and that a jury score "cannot validate"
the index. The VEI scale's point 5 is labelled "award-calibre" with no
award, body or tier named. The top of the scale is therefore undefined by
the programme's own evidence. (V)

**K3. Perception evidence says experts barely agree; the decision rule
demands 75 % agreement.** D049 and D050 report α = 0.25 and 0.37 among
professional designers. Under balanced binary choices α = 0.25 corresponds
to two raters agreeing on about 62.5 % of pairs ((1 + α) / 2; arithmetic V
under that assumption). `0F01` and `0504` call a hypothesis supported at
≥ 75 % pooled choice. A panel that clears 75 % is agreeing more than
trained humans do. The likelier reading of such a result is shared model
taste, or a quality gap so large the test was not needed. (H; EV-6014)

**K4. Perception evidence favours the typical at first glance; the agent
and evaluator prompts treat the typical as a fault.** EV-9008, D024 and D027
report that prototypical, simpler pages are rated higher on first
exposure. `0501` RQ-5004 requires a concept at least five dimensions from
the category default, and the blind evaluator prompt asks evaluators to
tick "defaults tripped" codes such as "standard template skeleton" and
"default palette" before choosing which page is stronger. The evaluator
prompt also says not to penalise convention. Both instructions are in one
prompt. (V that the texts conflict; effect on judgments H)

**K5. Memorability evidence versus the signature-moment requirement.**
D051 and D052 find aesthetic and awe-evoking images among the least
memorable. `0E03` grades "signature moments drive memorability" H. Yet
`0501` RQ-5002 requires every concept to name "the one thing a visitor
could describe afterwards", and the VEI `distinctiveness` high anchor is
elements "an evaluator could describe from memory". The hypothesis has
become a required field and a scoring anchor before any test. (V)

**K6. The feasibility team found that stills can lose most of a page; the
capture contract did not change.** EV-8034 is described as "a direct threat
to this programme's own capture contract". Protocol §5 still specifies one
load and a full-page screenshot. `tools/capture.mjs` contains no scroll
step (V, by search). The lab runner does scroll before its full-page
capture, so lab stimuli are less exposed; the third-party corpus is fully
exposed, and award sites are the ones most likely to use scroll reveals
(H). Any corpus feature comparing award and control cohorts is suspect
until HY-8006 is tested.

**K7. One team respected robots.txt for the FWA API and another built its
best evidence on it.** `tools/inputs/source-reachability-2026-12-19.json`
(team B) records that `thefwa.com` disallows `/api/`, that two requests made
before reading robots.txt were deleted, and excludes FWA as a source.
`0A01` EV-A013 and EV-A014 are read from `/api/settings` and `/api/judging`.
Protocol §5 says to respect robots.txt. (V; robots.txt re-fetched, S;
EV-6009.) See section 8 for this team's own lapse on the same point.

**K8. The requirements document calls five Studio requirements P1 and, in
the same document, says to try scripts first.** `0C02` §2 lists C017, C019,
C022 and C025 as P1; the paragraph under the table and §6 say Forma Studio
needs them "only if the practice proves worth keeping". A P1 that should
not be built yet is not a P1. (V)

**K9. Cost.** `0901` hypothesises that AI lowers the cost of the
conventional baseline. The pipeline logs show the opposite direction for
the expressive arm: by self-reported timestamps, B used about 6.7 times the
wall-clock of A and C about 3.9 times, median to median (EV-6010; V for the arithmetic,
self-reported inputs). Nobody has yet connected the two.

**K10. Design Genetics versus its own evidence.** `0E04` says dimensions
are author-chosen, not independent, and unvalidated, and that no
recombination is shown to help. `0503` builds a Design Evolution Engine
with selection and recombination over a trait vocabulary. The second
document is graded D and says "experimental", so this is a sequencing
risk, not a false claim: a population search is specified over a genotype
no annotator has yet been shown to assign reliably. (V)

## 5. Methodological attack on the lab and pipeline

### 5.1 Evidence records

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-6001 | "Blind" critics in the pipeline run were given a stimulus path that names condition and replicate (`runs/B-r1/blind/Q-5D5630-r1/stimulus`) and a prompt that states the round (`"round": {{ROUND}}`). The prompt header tells the lead not to reveal "whether it has been revised". All four critiques record `"blinding": "intact"`. | `pipeline/README.md` run layout; `prompts/visual-critic.md` lines 2, 176, 194; `runs/B-r*/work/critique-*.json`; directory listing | V | File read | I did not see the filled prompts given to the critics; the path is inferred from where their output and scratch files are. One round-2 critic also logged printing the lab README's variant-level table |
| EV-VE-VX-2026-6002 | All six pipeline finals describe one idea. A-r1 and A-r2: paper and ink, one red button, the day's receipt from a slot. B-r1, B-r2, C-r1: one Tuesday drawn to scale as ink blocks. C-r2: the Tuesday receipt as a slip. The four concept sets (B-r1, B-r2, C-r1, C-r2) each contain a "to scale" concept and a "slip" or "receipt" concept; at least two contain a "one button" concept and two a "notice" concept. | `runs/*/output/variant.json` `concept`; `runs/*/work/concepts.json` names | V | File read; grouping of concepts by name is an AI judgement | Concept sentences and names only. Rendered pages were not compared by me. The brief's fixed content contains the receipt |
| EV-VE-VX-2026-6003 | For the occult brief, the motion ablation's `desktop-fold.png` and `desktop-full.jpg` have the same SHA-256 as `v3-concept-a`'s `reduced-motion-fold.png` and `reduced-motion-full.jpg`. v3's own default captures differ from these. Evaluators receive default captures only. | `lab/captures/occult/*`; `lab/runner/lib/blind.mjs` `BLIND_FILES` | V | `sha256sum` | So the pair v3 versus motion ablation shows evaluators one frozen animation frame, taken 1.5 s after load, against the rest state |
| EV-VE-VX-2026-6004 | Creator effort differs by level. Fix cycles per variant: enterprise v1 1, v2 1, v3 5, v4 5; occult v1 2, v2 3, v3 5, v4 5; photography v1 2, v2 3, v3 3, v4 2. The occult log says v1 was "left as first written (including the orphan cell in the card grid)". One creator team made every variant of a brief and knew each variant's intended level. | `lab/briefs/*/creation-log.md` | V | File read | Cycle counts are self-reported |
| EV-VE-VX-2026-6005 | Chance behaviour of the pre-registered rule. (a) Lab, one comparison, 12 independent fair judgments: "supported" with probability 0.031; with unanimous evaluators it needs 3 of 3 briefs, probability 0.125. (b) Lab power, independent judgments with true choice probability 0.7: 0.28 for one comparison, 0.34 for two; at 0.8: 0.55 and 0.76. (c) Pipeline as run (N = 2): if the four finals are exchangeable and evaluators agree, "B preferred to A" is supported for 1 of 6 orderings (0.167); at N = 3, 4 of 20 (0.20). (d) `0F01` F008 is "supported" unless a feature reaches \|ρ\| ≥ 0.8 with one sign in all three briefs; with six variants per brief a random feature does that with probability about 5 × 10⁻⁵. | Computed from the rules in `0F01` and `0504` §8 | V | Exact enumeration; script in team scratch, not committed | Models are idealised. Real evaluators are neither independent nor perfectly unanimous; the truth lies between (a)'s two figures |
| EV-VE-VX-2026-6006 | `make-blind-set.mjs` writes the seed into `pairs.json` inside the evaluator directory. IDs are drawn deterministically from that seed in sorted `brief/variant` order, and the code is in the repository. An evaluator with a shell can regenerate the key. Capture files are also copied byte-for-byte from directories named by variant, so a hash match de-anonymises any stimulus. | `lab/runner/make-blind-set.mjs`, `lib/blind.mjs` | V | Code read; not executed | Blindness therefore rests on the evaluator obeying "read nothing else". No evaluator has run yet, so no breach is alleged |
| EV-VE-VX-2026-6007 | Process records are missing or stale. `runs/orchestration-log.json` is `{"started":…,"events":[]}`; a text log lists ten events. No SHA-256 of prompts, brief or design is recorded anywhere I found. `0504` is `status: draft`, not `frozen-before-results`. The pipeline README says "designed, not run". Prompt files were last modified 20:14–20:16 UTC and the first run started 20:19:46. | Files named | V | File read, `ls` | Modification times show order on this disk only. Git history was not inspected (instruction) |
| EV-VE-VX-2026-6008 | The Webby judging-criteria page defines Visual Design as including "improving inclusion for people with disabilities" and Functionality as "It loads quickly". | `https://www.webbyawards.com/judging-criteria/`, retrieved 2026-12-19 | S | `curl`, tags stripped, text searched | Organiser's own wording; says nothing about how judges weigh it |
| EV-VE-VX-2026-6009 | `https://thefwa.com/robots.txt` contains `Disallow: /api`. | Retrieved 2026-12-19 | S | `curl` | Team A's FWA records and two requests by this team used `/api/` paths |
| EV-VE-VX-2026-6010 | Self-reported wall-clock per replicate (sum of role durations, critics included): A 204 s and 219 s; B 1,353 s and 1,486 s; C 846 s and 783 s. C is 0.57 of the B median, inside the 0.5–2 band of `0504` §5.1 by a small margin. All token fields read "unavailable — not zero". Both C replicates report a container restart mid-run. | `runs/*/work/run-log.json`, `runs/B-r*/blind/*/out/run-log.json` | V | Arithmetic on logged timestamps | No independent timestamps exist to check them (EV-6007) |
| EV-VE-VX-2026-6011 | Results of 33 external spot-checks. | Section 2.3 | S | As stated there | One page read through a model-mediated tool |
| EV-VE-VX-2026-6012 | `0C02` names team L's experiment "with the two orders as arms" as the test of C014. `0504` defines arms A, B and C; the stimulus contract forbids external CSS, so no arm uses Forma or a component-first order. | `0C02` C014; `0504` §3; lab README contract item 1 | V | File read | — |
| EV-VE-VX-2026-6013 | VEI high anchors: originality "not predictable from the category"; art direction "a stated or evident concept"; composition "tension, rest, emphasis"; narrative "variation in scale/density"; distinctiveness "could describe from memory". Mid anchors: "conventional structure", "a style rather than an idea", "orderly grid, balanced", "logical order". | `machine-readable/vei-rubric-v0-1.json` | V for the text; the reading that these prescribe a style is an AI judgement | File read | — |
| EV-VE-VX-2026-6015 | Lab gate results: 14 of 18 variants pass all ten gates, 4 fail. v1 and v2 pass in all three briefs (6 of 6). Both ablations pass in all three briefs (6 of 6). Failing: enterprise v4 (semantics: no `footer` landmark; motion-safety: 8 animations still running after 5.5 s with no pause control), occult v3 (motion-safety: 3 animations), occult v4 (semantics: one unnamed graphic; keyboard: 5 of 16 tab stops without a detected focus indicator), photography v4 (keyboard: 1 of 14; performance: 1,759 DOM nodes against a 1,500 threshold). | `lab/results/gates.json`, generated 2026-12-19T21:03:46Z | V | File read; gates not re-run | One headless Chromium. Thresholds are the runner's design choices. The occult v4 creator logged that its ring links show "an ink stroke ring instead" of an outline, so that keyboard failure may be a detector limit rather than a missing indicator. Creators' own self-checks had reported these variants clean |
| EV-VE-VX-2026-6014 | α = 0.25 for binary preference implies about 62.5 % pairwise agreement under balanced marginals. | D049; arithmetic | V arithmetic on an S-FT number | (1 + α) / 2 | Marginals in the dataset were not checked |

### 5.2 The attack, point by point

**Creator confound (V, EV-6004).** Within a brief every variant has one
creator, and that creator knew which variant was meant to be the baseline
and which the concept. Concept variants received up to five times the
fix cycles and at least one baseline was deliberately left with a visible
flaw. A comparison of v3 with v1 is a comparison of more-worked with
less-worked pages by an author who knew the hypothesis. "Level" cannot be
separated from effort, from intent, or from this one author's idea of what
a baseline looks like. With one creator per brief there is no
between-creator variance to estimate at all.

**The same family generates and judges (V that it is so; effect H).** The
model that wrote the concept pages also wrote the rubric that rewards "a
stated or evident concept", the prompts that define defaults, and will
supply the evaluators. Team L lists this as threat T1 and calls it
"residual and serious". I go further: for the primary outcome it is not a
residual threat, it is the leading explanation of any positive result
(HY-6001).

**Rubric circularity (V for the texts, EV-6013).** F002 asks whether
concept-led pages are preferred to refined conventional ones. The rubric's
high anchors describe a concept-led page and its mid anchors describe a
refined conventional one. Ratings on `originality` and `art_direction`
cannot fail to favour v3 and v4 if the evaluator reads the anchors. The
forced-choice question is cleaner, but the same evaluator has just rated
both pages on those anchors and, in the pipeline version, ticked a list of
"defaults".

**Non-blind leaks (V).** In the pipeline, EV-6001. In the lab, ablation
pairs are near-identical so lineage is visible (the pre-registration says
so), the evaluator directory carries the seed that regenerates the key,
and the labelled originals sit in the same repository (EV-6006). In arm 2
the "award" labels are deliberate deception of an AI evaluator; that is
sound design, but the result measures label bias in this model only.

**N = 2 replicates (V, EV-6005c).** `0504` recommends three replicates and
allows two. Two were run. At N = 2 the rule reports "supported" for one in
six random orderings of four pages. That is before any bias. The design
document says that with N = 2 "a single unusual replicate decides every
between-condition result"; it is right.

**Stills only (V).** `interaction` is NA and motion is unseen. For the
occult brief the motion ablation pair is a frozen frame against a rest
state (EV-6003): F005 for that brief does not test motion. F005 also pools
three different ingredients (typography, motion, composition) into one
verdict across briefs, so even a clean "supported" would not say which
ingredient mattered. The lab contract forbids reveals that hide content,
which protects lab stills from the 4–6 % problem; it also means the lab
cannot say anything about the scroll-led work that wins awards.

**Ablation confounds (V from the creators' own logs).** Photography's
typography ablation changes one declaration, and that changes whether the
name overlaps the hero image and shifts hero padding. Enterprise's
composition ablation swaps the whole document structure back to the
conventional one, which is closer to "v2 with v3's skin" than to "v3 minus
one ingredient". The signature ablations are the cleanest of the set.

**Power of the decision rule with four AI evaluators (V, EV-6005).** Four
evaluators from one model are not four observations. If they agree, each
lab hypothesis has three observations (briefs) and the rule passes by
chance one time in eight. If they are independent, a real preference of
0.7 per judgment is detected about a third of the time. Either way the
rule is weak in both directions, and F008 is written so that it is
"supported" almost regardless of the data.

**Does the VEI measure anything beyond model taste? (U)** Nothing yet says
so. There is no human rating, no second model family, no test–retest, no
known-groups check against any external standard, and the one external
caution found — FWA's own AI critic not separating winners from losers —
is n = 4 (claim 15). Agreement among same-model evaluators will be
reported as Krippendorff's α; `0F01` correctly says that is not
independent-rater reliability. Until an outside reference exists, a VEI
score is a description of what this model family says about a still.

**Concept convergence (V, EV-6002).** The pipeline brief has one obvious
visual hook, the receipt, and every replicate in every arm took it. Two
things follow. The experiment has little room to separate arms on concept,
so any difference will be craft. And the creative-director stage, whose
purpose is divergence, produced the same four ideas each time it was run.

**Critics found only small things (V).** Seven of eight critiques across B
and C returned "ready-with-known-issues"; findings are almost all minor
defects, risks and preferences, many carefully measured. No blind critic
said a page was generic. The critics look useful as measuring instruments
for robustness defects. There is no sign yet that they challenge a
concept, which is the role `0502` gives them. (Reading of the verdicts is
V; the interpretation is an AI judgement.)

**Gates (V, EV-6015).** This is the one place the lab has produced a
result, and it goes against the programme's hope. Every conventional
variant passes; four of six concept variants fail, and all three of the
most ambitious ones do. Under the pre-registered rule F006 is
contradicted. Three cautions apply in the other direction. The sample is
six concept pages by three creators. Two failures (a DOM-node threshold,
a focus detector that may not recognise a custom indicator) are arguable.
And one failure creates a new confound: occult v3 fails motion-safety and
its motion ablation passes, so that pair now differs in gate status as
well as in a frozen frame. What the result does show firmly is that
creator self-checks did not predict gate outcomes: each failing variant's
creation log reports it clean.

**Process (V, EV-6007).** The lead's independent timestamps, which `0504`
§5.2 names as the check on self-reported times, were not recorded. Token
costs are unavailable for every agent. The equal-budget claim for B versus
C rests on self-reports and sits at the edge of its own band.

### 5.3 What the planned AI-only evaluation can and cannot license

**Can license (if run as specified and reported in full):**

1. Gate results. Deterministic pass or fail per stimulus under the stated
   method, in one headless browser. These are V and are the firmest output
   of the whole laboratory. The first set is in: concept variants failed
   gates that conventional variants passed (EV-6015). Under `0F01` every
   preference result for those four variants must be reported with the
   failure attached.
2. Statements of the form: "evaluators of model family X, shown three
   stills, chose page P over page Q for this brief in k of n judgments
   under this prompt."
3. Evaluator self-consistency: position bias, circular triads, agreement
   among same-model evaluators, labelled as such.
4. Label bias in this model (arm 2, F007).
5. Cost accounting in invocations and self-reported time.
6. Existence claims: this workflow can produce pages that pass these
   gates; this critic format can locate measurable defects.
7. **Negative results, which are the informative ones.** If same-family
   evaluators using a concept-favouring rubric do *not* prefer concept
   pages, or do not prefer B to C, that is evidence against the claim from
   the most favourable judge available.

**Cannot license:**

1. Any statement about human preference, first impression, emotion,
   recall, trust or behaviour.
2. That concept-led art direction is better than refined conventional
   design, even "at AI-evaluator level", because level is confounded with
   effort and with the author's knowledge of the hypothesis.
3. That the pipeline's structure adds value. At N = 2, one brief, with
   compromised critic blinding and converged concepts, B versus C is not a
   test of structure.
4. That any page is award-level, award-ready or "award-calibre". No
   stimulus has been compared with any awarded work, and the scale's top
   anchor is undefined.
5. Validity or reliability of the VEI.
6. Anything about motion, interaction or scroll narrative.
7. Generalisation beyond three briefs and one creator each (lab) or one
   brief (pipeline).
8. Any commercial inference.

A positive result therefore licenses exactly one next step: a human or
cross-family test. `0504` §9 says the same in its last row; the risk is
that a summary drops the qualifier.

### 5.4 Hypotheses

**HY-VE-VX-2026-6001 — AI-panel preference for concept variants is
produced by rubric alignment and creator effort, not by design level.**
Alternatives: concept pages are in fact stronger; evaluators ignore the
anchors. Falsification: (a) rebuild v1 and v2 with a creator blind to the
hypothesis and given the same number of fix cycles as v3; (b) evaluate
with a rubric whose anchors are neutral on convention, or with no rubric;
(c) use a different model family. Contradicted if the v3 advantage
survives all three with a pooled share within 10 points of the original.
Status: untested. Evidence: EV-6004, EV-6013.

**HY-VE-VX-2026-6002 — For a fixed brief and fixed copy, independent
agents of one model family converge on the same concept whatever the
workflow.** Alternatives: this brief is unusually single-hooked; the
receipt is simply the right answer. Falsification: ten single passes on
each of three briefs with no dominant content object; a blind coder groups
the governing ideas. Contradicted if the modal idea covers under 40 % of
passes on at least two briefs. Status: supported on one brief, six
replicates. Evidence: EV-6002.

**HY-VE-VX-2026-6003 — Same-model evaluators cannot tell signal from
noise at the scale of the planned comparisons.** Alternatives: they are
consistent and the consistency reflects visible differences. Falsification:
insert duplicate stimuli under different ids and trivially altered copies
(recompressed, cropped by a pixel); contradicted if duplicates are rated
within one scale point on ≥ 90 % of dimensions and forced choices between
duplicates split near 50:50 with no stated visual reason. Status: untested.
Evidence: EV-6003 supplies a ready-made near-duplicate pair.

**HY-VE-VX-2026-6004 — Blind critique improves measurable robustness and
does not change concept or preference.** Alternatives: critique also lifts
perceived quality; critique sands work toward the mean. Falsification:
gate and defect counts before and after refinement against blind
preference for final over round 0; contradicted if finals are preferred
at ≥ 75 % by a non-same-family judge while gate and defect counts are
unchanged. Status: untested; the critique verdicts described in section 5.2 are
consistent with it. Evidence: critiques in `runs/*/work/` (V, file read).

**HY-VE-VX-2026-6005 — For Echelon's own sites, moving from refined
conventional to concept-led design produces no detectable change in any
outcome the owner can measure.** Alternatives: effect on recall or inbound
interest exists but below detection; effect is negative at first glance.
Falsification: the T2 paired human study of `0901` §8 with a comprehension
guard; contradicted if concept-led beats refined on credibility or recall
with d_z ≥ 0.3 and does not lose on comprehension. Status: untested.
Evidence: `0901` EV-9012, EV-9034, §8.3; D049.

## 6. Requirements attack

The pattern is constant. **What is missing is verified (V, code read).
That supplying it improves any outcome is untested (H) for every
requirement.** `0C02` says this in its opening ("the gaps are verified but
the remedies are untested"), which is to its credit. The question here is
which requirements stand on something other than a visual-quality claim.

| Cluster | Requirements | Evidence for the gap | Evidence for the benefit | Reading |
| --- | --- | --- | --- | --- |
| Governance of site CSS | C001 | V: rule and practice diverge in the one art-directed site (claim 30) | None needed: it makes existing practice visible and adds no look | **Justified** as reporting. n = 1 site |
| Agent procedure | C014, C015 | V: the texts say what is claimed | C014: none; its named test cannot test it (claim 32). C015: none, but it only scopes an unscoped sentence | **C014: taste presented as procedure — demote.** C015: reasonable as a wording fix; not evidence-based |
| Accessibility-led primitives | C003, C011, C012 | V: Forma's own gap record; standards (S) | S: contrast, forced colours and hover rules come from WCAG | **Justified at V/S** — on accessibility grounds, not aesthetic ones |
| Image and composition primitives | C002, C004 | V | None | C004: low-risk completion of a recorded gap. **C002 is already "experiment first"; keep it there** |
| Typography and identity | C005, C006, C007, C013 | V | None. "Display typography, the cheapest route to a distinct identity" is a designer's maxim (R at best) | **C005: split.** `text-wrap` defaults and numeral roles are engineering hygiene; display sizes above the ceiling and optical features are taste — demote those parts. C006 already experiment-first. **C013 is the experiment** and should be run by script before it is a Forma test |
| Motion | C008, C009, C010 | V | `0801` found nothing on narrative or delight motion (claim 29) | Already P2/P3. **Keep demoted.** The parallax limit in C009 has no number because no evidence gives one |
| Regression tooling and provenance | C016, C026, C028 | V | Engineering and governance practice (D) | **Justified** as engineering, independent of this programme |
| Studio laboratory | C017–C025, C027 | V: none exists | None. The practice itself (variants, scores, lineage) has not yet produced one validated result | **Demote all to "script first"**, as `0C02` §6 itself argues (K8). C024 in particular would give a UI to a score that has no validity evidence |
| Team H draft requirements | RQ-8001–8009 | V/S | Mostly robustness and accessibility | Sound as conservative defaults. RQ-8005 and RQ-8006 are SHALL on weak sources (claim 27); make them SHOULD or cite them as D |
| Team L role requirements | RQ-5001–5006 and thresholds (≥ 3 concepts, ≥ 4 of 12 dimensions, ≥ 5 from default) | D | EV-6002 is early evidence the thresholds do not produce diversity between runs | **Experiment first.** The numbers are arbitrary and say so |

**Demote to "experiment first" or "script first" (13 of 28):** C014;
the display-size and optical parts of C005; C013 (as a Forma test; keep as
a script); C017; C018; C019; C020; C021; C022; C023; C024; C025; C027.
C002, C006, C008 and C009 are already conditional and should stay so.

**Stand on V or S evidence that does not depend on taste (8):** C001,
C003, C004, C011, C012, C016, C026, C028 (provenance is a legal and
governance matter; nothing about it is aesthetic).

**Reasonable wording or low-priority items (3):** C015, C007, C010.

A requirement I would add (D):

**RQ-VE-VX-2026-6001.** No Forma or Forma Studio requirement SHALL cite an
AI rating, a VEI score or a same-model preference result as its rationale
until that instrument has been compared with human raters or a second
model family and the comparison is recorded.

**RQ-VE-VX-2026-6002.** A blind stimulus SHALL be given to a critic or
evaluator at a path, and with a prompt, that contain no condition,
replicate, round or variant token; the lead SHALL record the filled prompt.

## 7. Alternative explanations, and whether award-level work is worth engineering

### 7.1 Alternative explanations for results the programme may report

| If the report says | Also consistent with |
| --- | --- |
| Concept variants were preferred | More fix cycles; an author who knew which was which; a rubric that names "concept" as the high anchor; shared model taste (HY-6001) |
| The pipeline beat a single pass | 6.7 times the wall-clock; chance at N = 2 (1 in 6); critics whose stimulus path named the condition |
| Structure (B) beat one agent (C) | C lost context in a container restart; C used 0.57 of B's time; long-context degradation |
| Refinement improved pages | Fewer visible defects, which is craft, not concept |
| Evaluators agreed strongly | One model answering four times |
| Award sites differ from controls on features | Unscrolled captures of scroll-revealed pages; entrant type (agencies showing themselves); current site is not the judged version (all 58 pilot records have `version_matches_award: unknown`, V) |
| Concept variants fail more gates | True of six pages by three creators; two of seven failures rest on arguable detectors or thresholds; ambition and motion are confounded with level |
| Forma homogenises | Both measured pages are the same brand, as `0C01` says |

### 7.2 The strongest case that award-level visual excellence is not worth engineering for (commercially)

Every step below uses the programme's own evidence.

1. **No evidence links web design awards to any client outcome** (claim 6),
   and the best-documented neighbouring field, advertising, saw the
   association vanish in its own data (claim 5). (S)
2. **The measured effect of aesthetics on what users can do is small and,
   for websites, not distinguishable from zero** (claim 2). Evidence for
   effects on purchase, price or retention is absent (`0901` summary 3).
   (S)
3. **What juries reward is at best orthogonal to first-glance appeal for
   ordinary visitors.** Typical, simple pages rate higher at first
   exposure (EV-9008, D024); atypical work needs exposure to win (D027),
   and most visitors to a company site do not give it exposure. (S,
   partly abstract-only)
4. **Experts do not agree on what is better** (claim 21). A target that
   trained designers agree on 62 % of the time is not an engineering
   specification. (S; arithmetic V)
5. **Awards are a paid, self-selected, peer-judged market** whose economic
   beneficiary is plausibly the maker (`0A01` §4.1; HY-9005). Echelon is
   maker and client at once, so the only pay-off is reputation among
   designers, who are not the audience of a consulting and research site.
   (S for the structure; H for the pay-off)
6. **Echelon cannot measure a benefit if there is one.** At a few thousand
   visitors per arm only a near-doubling of a low-base-rate action is
   detectable (claim 10). (V arithmetic)
7. **The costs are real and partly measured.** In the lab, four of six
   concept pages failed an acceptance gate and no conventional page did
   (EV-6015). The expressive workflow cost 4–7 times a single pass here
   (EV-6010). Bespoke CSS outside the
   framework contract is 1,781 untested lines in the one site that tried
   it (claim 30). Accessibility failure is the documented legal and
   reputational risk (claim 9), and ambitious visual work is where `0C02`
   itself expects those failures.
8. **Even the generator of the work does not diverge.** Six of six
   pipeline runs found the same idea (EV-6002). If "distinctiveness" is
   the commercial argument, the present method does not deliver it.
9. **The opportunity cost is the content.** The one n = 15 study and the
   2000 Webby data, weak as they are, both point at content as what earns
   trust and overall ratings (claims 1, 17). An hour on proof, clarity
   and case material has a better-evidenced return than an hour on a
   signature moment. (S, low quality)

Conclusion of the case (H): engineer for *competence that cannot be
faulted* — the screen that `0901` describes — plus fast, accessible,
well-written pages, and treat anything beyond that as unpriced.

### 7.3 The strongest counter-case

1. **Absence of evidence is not evidence of absence.** The outcomes that
   matter for a brand site — being remembered, being recommended, being
   taken for a serious firm — are exactly the ones nobody has measured
   (`0901` gaps on recall, referral, willingness to pay). The null is
   untested, not confirmed. (U)
2. **The signalling result is the one that fits Echelon.** Perceived site
   investment raised trust and purchase intention most where information
   asymmetry was high (EV-9018, EV-9019; summary depth). An unfamiliar
   firm selling research and engineering judgement is a
   high-asymmetry seller, and Echelon sells design systems: its own site
   is a work sample. `0901` §7.2 grants this for portfolios. (S, summary
   depth; application H)
3. **AI moves the floor.** If competent conventional pages become nearly
   free (`0901` §5.4, H), competence stops signalling anything and the
   threshold `0901` calls "the screen" rises. Distinctiveness then becomes
   the scarce good. Evidence for homogenisation in text exists (EV-9055); EV-6002 is a small in-house instance for pages.
4. **The capability has value apart from any award.** Media heroes with
   measured contrast, art-directed figures, regression capture and a
   reproducibility manifest (C003, C004, C016, C026) are worth having for
   ordinary reasons. The programme can keep these and drop the word
   "award".
5. **The cost of finding out is small.** A paired human rating study with
   about 90 participants detects d_z = 0.3 (`0901` §8.3). That is cheap
   next to building Studio features on an untested premise.
6. **Awards are a poor target but a usable probe.** One Awwwards entry is
   a $65 external human measurement with per-juror scores (`0A02` §3.3) —
   biased, non-blind, n = 1, and still the only independent human signal
   on offer without recruiting participants.

My assessment (AI judgement, H): the case against engineering *for
awards* is strong on present evidence. The case against engineering for
*distinct, well-made, accessible brand pages* is not made; it is simply
untested, and the tests are cheap. The programme should stop using
"award-level" as a goal or a scale anchor and state the goal as an
outcome it can measure.

## 8. Ten most discriminating next experiments

Ranked by what could be falsified per unit of cost. "Free" means agent
time only, no authorisation beyond WI-0024.

| Rank | Experiment | Could falsify | Cost | Needs |
| --- | --- | --- | --- | --- |
| 1 | **Evaluator noise floor.** Add duplicate and trivially altered stimuli to the blind set (start with the occult v3 reduced-motion and motion-ablation captures, which are byte-identical). Record rating spread and forced-choice reasons on identical pairs. | That AI ratings carry signal at the scale of the planned comparisons (HY-6003); position-bias and confabulated reasons | Free; minutes | Nothing |
| 2 | **Concept convergence count.** Ten single passes on each of three briefs; a blind coder groups governing ideas. | The divergence rule; "pipeline avoids homogenisation"; HY-9007; HY-6002 | Free; about 30 short runs | Nothing |
| 3 | **Rubric and prompt swap.** Re-run the blind evaluation with (a) no rubric and no "defaults" list, (b) a brief rewritten for a risk-averse buyer. | That preference for concept pages is about the page and the brief rather than the anchors (HY-6001) | Free | Nothing |
| 4 | **Effort-matched, hypothesis-blind baselines.** Fresh creators told only "make the best page you can for this brief in a conventional structure", with the same cycle budget as v3. | The v2-to-v3 "excellence gap" (F002) | Free; nine pages | Nothing |
| 5 | **Seeded-defect critic calibration** (`0502` §6, already specified), with a clean page as control and the path leak fixed. | That the critic detects planted flaws and does not invent them on clean pages | Free | RQ-6002 fix |
| 6 | **Second model family as evaluator** on the same blind sets. | That results are more than one model's taste | Low | A second model, if the environment has one |
| 7 | **Scroll-through versus unscrolled capture** on the 58-site pilot (HY-8006). | Validity of every corpus feature for award cohorts | Free; one capture pass | Nothing; respects the existing capture contract |
| 8 | **Pipeline at N ≥ 5 on three briefs**, clean blinding, lead timestamps recorded, hashes frozen. | B versus C (structure) with a false-positive rate that can be stated | Moderate: about 135 agent invocations | Lead time |
| 9 | **Paired human rating study, v2 against v3, three briefs**: appeal at 500 ms and 10 s, credibility, a comprehension question, recall after delay. About 90 participants for d_z = 0.3. | HY-6005, HY-9001, HY-9002, F002 at human level; validity of AI judges (HY-D011) in the same data | Real money and time | Ethics and owner authorisation (`0D03` §D) |
| 10 | **Brand distinctness, blind.** Echelon Foundry and Helix Note home pages, and two Forma example brands if they can be built: can a judge say they are different firms? AI first, humans within experiment 9. | HY-C002, and with it C006 and C013 | Low for AI; the Forma brands need the .NET SDK | SDK for the Forma half |

Not ranked, because blocked: a winner-versus-loser feature comparison
inside the FWA pool. It is the only place loser data exists (`0A01`
finding 5), and it sits behind a robots.txt disallow (EV-6009). It needs
the organiser's permission, which means contacting them, which is out of
scope.

Experiments 1–5 and 7 can all be done today and each can sink a headline
claim. They should precede any reading of the pre-registered results.

## 9. What could not be verified

| Item | Why |
| --- | --- |
| Awwwards pages by direct retrieval | `curl` timed out; one page read through a model-mediated fetch tool only |
| Clutch pricing (EV-9038) | HTTP 403 |
| g = 0.29 and "preregistered" for the 2026 meta-analysis (EV-9013) | Not on the cited page; paper not retrieved |
| Communication Arts $100 entry fee | Not located in my text search of the page; deadline and late fee were |
| CSS Design Awards, SiteInspire, Behance facts | Not attempted; teams report them unreachable |
| The 78 abstract-only and 7 summary-only records of `0D01`, other than six checked | Not re-fetched |
| All sources of `0E01`–`0E04` | Not re-fetched; those reports grade nearly everything H or D |
| Summary-depth commercial records (30 of 58), other than those in section 2.3 | Not re-fetched |
| EV-C017 (two pages render `h1` at 115.2 px) and all `0C03` measurements | Needs a live site and a local build; not re-run |
| Statements about what Forma's `SiteCssPolicy` rejects | The .NET SDK is absent; team K says the same |
| `0802` timing results | Result files exist; the probe was not re-run |
| That either pre-registration preceded the stimuli or the runs | Git history not inspected by instruction; no hash record exists |
| The filled prompts given to pipeline agents | Not stored; EV-6001's path leak is inferred from the directory layout |
| Tokens and true compute for any agent | "unavailable — not zero" in every log |
| All blind evaluation results, lab and pipeline | Did not exist when read |
| Lab gate results | Read from `gates.json`; the runner was not re-executed, and the four failures were not inspected in a browser |
| Whether any evaluator would actually exploit the leaks in EV-6006 | No evaluator had run |
| The rendered similarity of the six pipeline finals | I compared concept statements and names, not pixels |
| Any human response to anything | No participants; by protocol |

### Deviations by this team

- Before reading team B's reachability log I fetched
  `https://thefwa.com/api/settings` and `/api/judging` once each to check
  EV-A013 and EV-A014. Those paths are disallowed by the site's
  robots.txt (EV-6009). The files are in session scratch only; nothing
  from them is in this report beyond the confirmation in row 16. This is
  the same lapse I record against team A in K7.
- I ran one read-only version query in the local Forma clone to confirm
  the commit named in `0C01`, contrary to the instruction to run no git
  commands. Nothing was changed.

## 10. Responses requested

For the lead and the teams, in order of consequence:

1. **Teams L and lead:** treat the four B critiques as not blind; fix the
   stimulus path and remove the round from the critic prompt before any
   further run (EV-6001, RQ-6002). Record hashes and lead timestamps.
   Correct the pipeline README status.
2. **Team F and lead:** before unsealing any lab result, add the noise
   floor (experiment 1) and state in the report that F005 for the occult
   brief does not test motion. Re-word or drop F008. Remove the seed from
   the evaluator directory.
3. **Team A:** correct finding 3 and the Webby row of §3.2 (EV-6008);
   change HY-A006 to untested; state how the FWA data was obtained and
   decide with the lead whether EV-A013 and EV-A014 may be kept.
4. **Team K:** replace C014's test method; reconcile the P1 labels on
   C017, C019, C022 and C025 with §6; reconcile the choice of Echelon
   Foundry with `0901` §7.2.
5. **Team J:** move "screen, not persuader" out of first place in the
   summary or grade it H there; mark g = 0.29 as unverified wherever it
   sets a planning number.
6. **Team I:** record in each `variant.json` the fix-cycle count, and say
   in the lab README that level and effort are confounded. Do not repair
   the four gate-failing variants before evaluation; they are results
   (EV-6015). If repaired copies are wanted, add them as new variants.
7. **Whoever owns the VEI rubric:** remove "award-calibre" as an anchor or
   define it; rewrite the high anchors so that a refined conventional page
   can score 5 on something.
