---
id: RR-VE-VX-2026-0901
title: Commercial Validation and Economics of Visual Excellence
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team J)
purposes: [verify, orient]
audiences: [researcher, executive]
---

# Commercial Validation and Economics of Visual Excellence

Work package WP6 (Business and economics) of protocol `RR-VE-VX-2026-0001`.
Machine-readable evidence: `../machine-readable/commercial-evidence-v0-1.json`
(58 records, same IDs as section 9). In running text `EV-9###` and
`HY-9###` abbreviate `EV-VE-VX-2026-9###` and `HY-VE-VX-2026-9###`.

## 1. Summary

What the retrieved evidence supports, in order of strength:

1. **Visual quality works mainly as a screen, not as a persuader.** Poor or
   category-inappropriate design is associated with fast rejection; once a
   site passes that screen, content, relevance and usability dominate trust
   (EV-9001, EV-9017). Grade: S, low-to-medium method quality.
2. **Aesthetics has a small positive effect on measured task performance**
   in lab studies (g = 0.12 in 2019; small-to-medium in a 2026 preregistered
   meta-analysis), with high heterogeneity and, for websites specifically in
   2019, an effect not distinguishable from zero (EV-9012, EV-9013). No
   evidence that attractive design generally harms performance.
3. **Evidence that visual design changes commercial behaviour is thin.**
   Retrieved studies measure ratings and intentions in labs or surveys. No
   meta-analysis on purchase behaviour, no willingness-to-pay study, and no
   longitudinal retention or referral study was found (EV-9022).
4. **The popular statistics are misquoted.** "94%", "75%" and "0.05 seconds"
   each trace to a real study that measured something narrower than the
   quoted claim (section 3).
5. **Advertising-creativity awards once correlated with effectiveness inside
   a biased sample and, per the same author, no longer do** (EV-9030 to
   EV-9033). **No evidence at all was found for web design awards and client
   outcomes** (EV-9034).
6. **Cost-of-excellence data are mostly absent.** Marketplace averages exist
   for ordinary projects; nothing reliable exists for award-level budgets,
   hours, 3D/animation cost, or bespoke-site maintenance (EV-9038 to EV-9044).
7. **AI assistance: measured speed effects range from −19% to +56% depending
   on task and study; homogenisation is measured for text, argued but not
   measured for web design** (EV-9051 to EV-9056).

Nothing in this report is a finding about Echelon properties. No private
business data was used or recorded.

## 2. Scope, method and coordination

- **Method.** Web search and page retrieval on 2026-12-19. 58 evidence
  records: 3 primary full texts read, 19 primary/official pages read, 6
  secondary pages read, 30 known only through a search-tool summary (the
  primary was not opened, or was blocked). All are graded **S** except one
  internal file (**V**) and five recorded gaps (**U**). The
  `retrieval_depth` field distinguishes these; **summary-depth records are
  leads that must be read at source before promotion** into any requirement.
- **Method-quality scale.** `high` (peer-reviewed meta-analysis/preregistered
  or independent large-sample measurement), `medium` (peer-reviewed single
  studies, disclosed-method industry research), `low` (small, confounded or
  undisclosed samples), `vendor` (publisher sells the remedy), `untraceable`
  (original not located, or a negative search result).
- **Not duplicated.** `REP-BDE-0001` already narrows the aesthetic–usability
  effect to perceived usability (EV-9017); this report adds the two
  performance meta-analyses and the commercial layer.
- **Coordination.**
  - *Marketing Engineering* (`kemiller2002/marketing-engineering`, charter
    2026-12-06) owns audience development, incremental commercial outcomes,
    attribution windows and holdout design. Section 8 of this report
    therefore specifies only the *visual* treatment contract and the power
    reasoning, and defers incrementality, channel and economics modelling to
    that programme. Its evidence-record fields (source URL, access date,
    source type, limitations, confidence) are mirrored in the JSON here.
  - *Communication Engineering* (`kemiller2002/communication-engineering`)
    owns purpose, audience, proof obligation and wording. Every visual
    experiment in section 8 holds copy and offer constant, and any copy
    change is a Communication Engineering treatment, not a visual one. The
    Usborne case (EV-9028) shows what happens when the two are confounded.

## 3. Zombie statistics trace

| Statistic as commonly quoted | Traced origin | What the origin measured | Verdict |
| --- | --- | --- | --- |
| "94% of first impressions are design-related" | Sillence, Briggs, Fishwick & Harrison, CHI 2004 (EV-9001; full text read) | Share of *comments about rejecting or mistrusting* health sites that concerned design, among **15 women** researching menopause over four weeks. "Design" included site name, pop-ups, navigation, search and small print. The same paper reports **83% of comments about trusted sites concerned content**. | Real number, wrong claim. Not first impressions in general, not a share of people, n = 15. The paper's own model is: design screens, content earns trust. |
| "75% of people judge a company's credibility by its website design" (attributed to Stanford) | Fogg et al. 2002, Stanford Persuasive Technology Lab / Consumer WebWatch (EV-9002, EV-9003, EV-9004) | 2,684 people compared two sites and wrote comments; **46.1% of comments mentioned "design look"**. The Stanford guidelines page contains no 75% figure. A 2016 review reaches "roughly 75%" by adding 46% and ~29% for information design (EV-9005). | No primary source for 75% was found. Likely a sum of two comment categories (H). A share of comments that mention a feature is not a share of people nor a causal weight. |
| "Users form an opinion about your site in 0.05 seconds" | Lindgaard, Fernandes, Dudek & Brown 2006 (EV-9006); replications at 500 ms (EV-9007) and 17–50 ms (EV-9008) | Ratings of **visual appeal** of screenshots after 50 ms agree with ratings after longer viewing. | Robust for appeal ratings of screenshots. Not a measure of credibility, trust, staying or buying. The 17–50 ms work also shows that *unfamiliar* layouts are rated lower at first glance. |
| "38% stop engaging if layout is unattractive" | Adobe "State of Content", 2015; Edelman Berland online survey, 2,008 US adults (EV-9010) | Stated intention in a vendor-commissioned survey; secondary sources quote 38%, 39% and 73% for different framings. | Vendor survey of stated intention; question wording unverified (press release blocked). |
| "Good UI lifts conversion 200%, good UX 400%" | Attributed to Forrester, 2009 (EV-9011) | Original not located. Third-party copies show two different metrics with "up to" wording and no visible method. | Untraceable for evidential purposes. Do not use. |
| "Design-led companies outperform by 32% revenue growth" | McKinsey Design Index, 2018 (EV-9025) | Correlation between an index of design *management practices* and financial results across 300 listed companies. | Not about visual quality; correlational; publisher sells the service. |
| "Websites should be redesigned every 2–3 years" | Practitioner rule of thumb; nearest data is Orbit Media's 50-site archive check (EV-9039) | Average 2 y 1 m between redesigns for top marketing brands; 6 y 4 m for one agency's clients. | No primary survey. The two samples differ threefold. |
| "0.1 s faster = 8% more conversions" | Deloitte for Google, 2020 (EV-9048) | Observational association across 37 large brand sites on mobile in late 2019. | Direction plausible; magnitude not transferable; sponsor promotes speed metrics. |

Rule adopted for this programme (D): none of these statistics may appear in
an Echelon requirement, pitch or public page as a justification. Cite the
underlying study with its actual scope, or omit.

## 4. Conflicting findings

| Question | Evidence for | Evidence against / limiting | Reading |
| --- | --- | --- | --- |
| Does attractive design improve task performance? | Small positive pooled effects (EV-9012, EV-9013); attractive phone faster (EV-9014) | Website subgroup g = 0.06, n.s. (EV-9012); high heterogeneity; possible publication bias | Small, context-dependent benefit; not a harm. Reconcile with `REP-BDE-0001`. |
| Does attractive design raise perceived usability? | Classic effect (EV-9014, EV-9017) | Null in an online-shop experiment, reverse direction instead (EV-9015); effect wanes over two weeks of use (EV-9016) | Strongest at first contact; weak for repeat-use products. |
| Does design investment raise trust and purchase? | Signalling experiments (EV-9018, EV-9019) | Intentions only; student samples; effect depends on information asymmetry; culture moderates (EV-9020); content dominates trusted-site comments (EV-9001) | Plausible for unknown firms selling hard-to-verify goods; unproven for behaviour. |
| Is distinctive, convention-breaking design better? | Expressive aesthetics relates to immersion (EV-9021); distinctive assets aid recognition when consistent (EV-9024) | Low prototypicality rated less beautiful at first glance (EV-9008); classical aesthetics drives credibility more (EV-9021); committed customers dislike redesigns (EV-9023) | A trade: first-glance appeal and credibility against immersion and distinctiveness. Not resolved by retrieved evidence. |
| Do designers' intuitions predict outcomes? | Small visual tweaks have produced large measured gains at scale (EV-9026) | Two-thirds or more of tested ideas fail (EV-9026, EV-9027) | Neither "beautiful wins" nor "ugly wins" is safe; only a test settles a specific case. |
| Do "uglier" variants convert better? | One 2005 practitioner case (EV-9028) | Confounded with copy, sequential serving, no traffic data; no clean case found (EV-9029) | Lore. Discarded as evidence; retained as a reminder to hold copy constant. |
| Do creative awards track effectiveness (advertising)? | 11× efficiency claim, 2010 (EV-9031); engaging ads need less media (EV-9037, vendor) | Advantage gone by 2018 in the same data (EV-9030); sample bias conceded (EV-9032); effect tracks budget and duration (EV-9033) | Historical association in a self-selected sample, confounded by spend, since dissipated. |
| Does AI assistance save time? | +55.8% speed on a greenfield coding task (EV-9052, vendor-affiliated); ~20% on design tasks (EV-9053, preprint) | −19% for experts in mature codebases (EV-9051); self-reports unreliable; 2024 design tools generic (EV-9054) | Task-dependent. Gains concentrate in standard, greenfield work and for less expert users. |
| Does speed drive conversion? | Deloitte/Google association (EV-9048) | No universal link per practitioners; no randomised slowdown study retrieved (EV-9050) | Treat as a risk control with site-specific testing, not as a guaranteed lift. |

## 5. Topic findings

### 5.1 Aesthetics and commercial outcomes

- **Trust and credibility.** Appearance is salient early and can cause
  rejection (EV-9001, EV-9002). Evidence that it *builds* warranted trust is
  weak; what participants say they noticed is not what caused their judgment
  (EV-9003).
- **Perceived value and pricing.** Signalling studies link perceived site
  investment to perceived product quality and purchase intention, more so
  under information asymmetry (EV-9018, EV-9019). **No willingness-to-pay or
  price-premium measurement was found (U).**
- **Conversion.** No peer-reviewed field experiment isolating visual
  aesthetics from copy, layout and offer was retrieved (EV-9022, EV-9029).
  Vendor case studies bundle many changes and were discarded.
- **Engagement.** Expressive aesthetics relates to self-reported immersion
  (EV-9021, low quality). No behavioural engagement evidence retrieved.
- **Retention and referral.** Only cross-sectional stated loyalty (EV-9020).
  Aesthetic influence on perceived usability fades with use (EV-9016).
  **Gap (U).**
- **Brand recognition.** Recognition is built by consistent, unique assets
  measured with category buyers (EV-9024); redesign can alienate committed
  customers (EV-9023). This supports identity consistency, and says nothing
  about award-level craft.

### 5.2 Awards and business outcomes

- **Advertising.** The best-known claim (Field 2010) came from joining an
  awards database to IPA effectiveness-award entries. Its author later
  reported the advantage had vanished (EV-9030), a co-researcher conceded
  sample bias (EV-9032), and the Cannes/WARC follow-up attributes
  effectiveness largely to budget, duration and channel count (EV-9033).
  No independent peer-reviewed test of award-winning advertising against
  sales was found in this session.
- **Web design.** **No study found.** The single organiser-run item is
  descriptive (EV-9034). One trade article shows two recognised sites with
  weak published accessibility sub-scores (EV-9035), which is anecdote.
  The mandate's requirement to "separate awards from commercial success"
  is therefore met by an evidence gap: the two are separate by default
  until someone shows otherwise.
- **Agency-side economics.** Awards are entered and paid for by the maker.
  Client-selection surveys rank awards low (EV-9036, low quality,
  advertising-centred). **No data on recruiting or web-studio lead flow was
  found (U).** The plausible beneficiary of a web award is the studio's own
  reputation rather than the client's revenue (HY-9005).

### 5.3 Cost of excellence

| Item | Sourced data | Status |
| --- | --- | --- |
| Ordinary agency web project | Mean $38,105, mode under $10,000, ~7 months, $100–149/h for shortlisted agencies (EV-9038, low) | Marketplace reviews; skewed |
| Award-level budget, team, hours | None found (EV-9044) | **Gap — not estimated** |
| Custom illustration | Median UK day rate £350, half bill per project (EV-9041, low) | Self-selected survey; excludes licensing |
| Custom photography | £445/day platform average; $2,700/day model; $900+/day undated survey (EV-9042, low) | Incomparable sources |
| 3D / WebGL / animation | Vendor price lists only (EV-9043) | **Gap — not estimated** |
| Site lifespan | 2 y 1 m (top brands) vs 6 y 4 m (one agency's clients) (EV-9039, low) | Small, incomparable samples |
| Content/link decay | 38% of 2013 pages gone by 2023 (EV-9040, summary) | Availability, not rendering rot |
| Bit-rot of WebGL/animation dependencies | None found | **Gap** — measurable in-house (HY-9006) |
| Accessibility litigation (US) | 5,114 suits in 2025; 64% against firms under $25M revenue; widgets no protection (EV-9045, vendor) | Vendor count; US only |
| Accessibility baseline | 95.9% of top home pages fail automated checks; errors rise with page complexity and JS libraries (EV-9046, high) | Automated only |
| EU enforcement | Early-stage inspections, one pending court action, small fines reported in one state (EV-9047, vendor) | Status Dec 2025 |
| Performance baseline | 48% of mobile origins pass Core Web Vitals (EV-9049, high) | Field data |

No cost model is offered. Any ratio of "award-level" to "conventional" cost
would be invented.

### 5.4 AI and reuse economics

- **Measured.** Randomised speed effects on coding from −19% (experts,
  mature repositories) to +55.8% (one greenfield task) (EV-9051, EV-9052);
  ~20% faster on standard design tasks with gains larger for non-designers
  (EV-9053, preprint); perceived speed-up diverges from measured (EV-9051);
  AI ideas raise individual rated creativity while raising between-output
  similarity in writing (EV-9055).
- **Argued, not measured.** Homogenisation of AI-built websites (EV-9056).
  No study quantifying visual similarity among AI-generated sites was found.
  Teams G and L may be able to produce the first measurement in this
  programme with lab cohort G.
- **Marketing.** Adoption surveys (noted under EV-9054) show usage, not
  benefit.
- **Implication (H).** AI lowers the cost of the conventional baseline, which
  raises the relative price of distinctiveness and makes distinctiveness
  scarcer. It does not replace the art-direction decision.

## 6. Hypotheses

All untested unless stated. IDs are `HY-VE-VX-2026-9###`.

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-9001 | Visual quality has a threshold effect: below "competent" it causes rejection; above it, further visual investment yields diminishing returns on trust and task success. | Linear effect masked by ceiling in ratings; threshold differs by category; rejection driven by non-visual cues (name, adverts). | Lab variants v1 (baseline), v2 (refined) and v3/v4 (concept) per brief: if trust and task-success differences v2→v3/v4 are as large as v1→v2 (paired ratings, pre-stated margin), the hypothesis is contradicted. | untested | EV-9001, EV-9012, EV-9017 |
| HY-VE-VX-2026-9002 | For first-time, task-oriented visitors, category-atypical experiential design lowers first-glance appeal and credibility relative to refined conventional design, while raising distinctiveness and unaided recall. | Atypicality and complexity are confounded; novelty effect decays; audience expertise moderates. | Same content in typical and atypical layouts with complexity matched; measure appeal and credibility at short exposure and recall after delay. Contradicted if the atypical variant is not lower on credibility or not higher on recall. | untested | EV-9008, EV-9021, EV-9024 |
| HY-VE-VX-2026-9003 | For repeat-use products (SaaS, tools), the influence of aesthetics on satisfaction decays with use and usability dominates by the third session. | Decay is a measurement artefact of scale habituation; aesthetics matters again at renewal. | Repeated-measures study across ≥3 sessions; contradicted if the aesthetics coefficient does not shrink. | untested here (summary-depth external support only) | EV-9015, EV-9016 |
| HY-VE-VX-2026-9004 | Any association between design awards and client outcomes is explained by budget, brand strength and submission choice rather than by the judged design qualities. | Genuine quality effect; reverse causation (successful brands commission award work). | Requires outcome data for winners and matched non-winners with budget covariates. Not testable with public data now; contradicted only if an association survives matching on budget and brand size. | untested (U) | EV-9030, EV-9032, EV-9033, EV-9034 |
| HY-VE-VX-2026-9005 | The primary economic beneficiary of a web design award is the maker (reputation, recruiting, inbound leads), not the client. | Client benefits through press and backlinks; no one benefits measurably. | Authorised before/after measurement of referral traffic and inbound enquiries for a maker and for the awarded site; contradicted if the client-side referral effect equals or exceeds the maker-side effect. | untested | EV-9036 |
| HY-VE-VX-2026-9006 | Experiential builds (WebGL, heavy scripted motion) have a shorter unmodified service life and a higher maintenance cost per year than refined conventional builds. | Lifespan driven by campaign calendars, not rot; conventional sites rot through CMS/plugins. | In-repo: rebuild and re-capture lab variants and pinned third-party demos after dependency and browser upgrades at fixed intervals; record breakages and repair hours. Contradicted if breakage rate and repair time do not differ. | untested | EV-9039, EV-9040, EV-9046 |
| HY-VE-VX-2026-9007 | AI-assisted generation without an explicit art-direction step yields sites that are measurably more similar to each other than human-directed sites for the same briefs. | Similarity caused by shared frameworks, not AI; prompts too similar. | Cohort G vs cohort L feature distances (Team G extractor) under fixed briefs and varied prompts; contradicted if between-site distance is not smaller for G. | untested | EV-9055, EV-9056 |
| HY-VE-VX-2026-9008 | For transactional sites, the expected commercial downside of accessibility and performance failures exceeds the expected upside of experiential design. | Litigation risk concentrated in specific US jurisdictions and sectors; speed effect overstated by vendor studies. | Needs site-specific speed test (Google method, EV-9050) and legal review; contradicted if a randomised slowdown shows no conversion effect *and* counsel assesses exposure as negligible. | untested | EV-9045, EV-9046, EV-9048 |
| HY-VE-VX-2026-9009 | At low traffic, conversion A/B tests cannot detect plausible design effects; paired lab ratings and high-base-rate behavioural proxies are the only feasible validation. | Effects of redesign may be very large; sequential/Bayesian designs change the arithmetic modestly. | Arithmetic in section 8.3 with the property's own (privately held) traffic; contradicted for a property if its traffic meets the stated sample size within the planned window. | supported (arithmetic only, V, section 8.3) | — |

## 7. Decision framework

Status of every element: **H** (hypothesis) or **D** (design choice) unless
an evidence ID is given. This is a reasoning aid, not a rule.

### 7.1 Questions to answer before choosing (D)

1. Is the visitor here to **complete a task** or to **form an impression**?
2. Is the visitor **first-time and unfamiliar** with the organisation
   (information asymmetry high, EV-9019) or returning?
3. Will the same person **use it repeatedly** (EV-9016)?
4. Is **distinctive recall** itself the product (brand, campaign, portfolio)?
5. Can the property **measure** the outcome it is paying for (section 8.3)?
6. Is there budget for **maintenance**, not only launch (HY-9006)?

### 7.2 By site purpose

| Purpose | Default position | Reasoning | Status |
| --- | --- | --- | --- |
| Brand / campaign | Distinctive or experiential design is defensible. | The goal is impression and recall; task cost is low; lifespan is short by design. Outcome should be recall or recognition with category audiences, not awards (EV-9024). | H |
| Portfolio (studio, photographer) | Distinctive design is defensible when the site *is* the work sample; the work itself must remain legible. | Signalling of capability (EV-9018) is the purpose; the maker is the beneficiary of any recognition (HY-9005). | H |
| E-commerce | Refined conventional; spend on imagery, clarity, speed, accessibility. | Task-oriented visitors; prototypicality preferred (EV-9008); highest litigation exposure (EV-9045); most ideas fail tests (EV-9026). Distinctiveness belongs in assets, not in navigation or checkout. | H |
| SaaS product UI | Refined conventional. Marketing site may carry more expression than the product. | Repeat use erodes aesthetic effect (EV-9016); usability drives perceived beauty (EV-9015). | H |
| Editorial | Refined typography and rhythm; restraint in interaction. | Reading is the task; identity through consistent typographic assets (EV-9024). | H |
| Enterprise / professional services | Refined conventional with a small number of distinctive assets; evidence and clarity first. | Credibility tracks classical aesthetics (EV-9021, low); buyers verify through content (EV-9001). | H |

### 7.3 Conditions that justify experiential investment (all must hold) (D)

- A named outcome that distinctiveness serves, with a measurement the
  property can actually power.
- Core tasks reachable without the experiential layer; reduced-motion and
  keyboard paths; WCAG 2.2 AA verified on the complete experience, not by
  overlay (EV-9045).
- A performance budget checked in field data (EV-9049).
- A maintenance owner and a dated review; a planned static fallback.
- Copy and proof reviewed under Communication Engineering.

### 7.4 Conditions that argue for refined conventional design (any one) (D)

- Transactional or repeat-use purpose; regulated or high-exposure sector.
- Traffic too low to measure any claimed benefit, and no lab substitute.
- No maintenance budget.
- The only stated justification is an award or a zombie statistic.

### 7.5 Manipulation is rejected (D, with evidence)

Conversion can be raised by deceiving or obstructing users (EV-9057), and
regulators treat such patterns as actionable (EV-9058). Therefore:

- Conversion alone is never a sufficient success metric for a visual
  treatment.
- Excluded from every experiment and requirement: false urgency or scarcity,
  confirm-shaming, hidden costs, obstruction of cancellation or refusal,
  pre-selected consent, disguised advertising, visual de-emphasis of the
  option the user is likely to want, and trust marks or proof the
  organisation cannot substantiate.
- Visual credibility must not exceed actual competence (`REP-BDE-0001`:
  trust should be calibrated).
- Each experiment carries a guardrail metric that would reveal harm (refund
  or cancellation requests, complaint rate, accessibility regressions).

## 8. Commercial validation plan for Echelon properties

Proposed only. Nothing here authorises a production change, spend,
participant recruitment or data collection. No private figures appear;
all numbers below are illustrative.

### 8.1 Ladder of evidence (D)

| Tier | What | Needs | Private data in this repo |
| --- | --- | --- | --- |
| T0 | Lab captures and automated gates on original stimuli (accessibility, performance, feature distances) | Nothing beyond WP8 | None |
| T1 | AI-evaluator paired comparisons, labelled `evaluator: ai` | Nothing; never reported as human response | None |
| T2 | Human paired ratings of lab stimuli (appeal, credibility, clarity, category fit, recall) | Ethics/consent approval and recruitment authorisation | None; only aggregated, anonymous results |
| T3 | Field experiment on a live property | Owner authorisation, privacy review, Marketing Engineering design | None; only relative effects and intervals published |
| T4 | Longitudinal retention/referral | As T3 plus a long window | None |

### 8.2 Metrics (D)

| Construct | Metric | Tier | Note |
| --- | --- | --- | --- |
| First-impression appeal | Paired preference or 7-point rating at fixed exposure | T2 | Not a commercial outcome (EV-9006) |
| Credibility / trust | Multi-item rating, same content across variants | T2 | Report with category fit separately |
| Comprehension | Correct answers to "what does this organisation do / offer" after 10 s | T2 | Guards against beauty that hides meaning |
| Distinctive recall | Unaided and aided recall after delay | T2 | Fame/uniqueness logic (EV-9024) |
| Task success and time | Completion, time, errors on a stated task | T2, T3 | Performance effect is small (EV-9012) |
| Engaged visit | Share of sessions reaching a defined depth or interaction | T3 | High base rate, hence powerable |
| Primary action rate | Share of sessions completing the property's main honest action | T3 | Usually low base rate |
| Guardrails | Core Web Vitals (field), automated accessibility errors, complaint and refund signals | T0–T3 | A "win" that breaches a guardrail is a loss |
| Cost | Hours by role and asset spend per variant, logged at source | T0 | Fills the cost gap (5.3) with first-party data, held privately |

### 8.3 Minimum detectable effect, with arithmetic

Two-sided α = 0.05, power 0.80. z₀.₉₇₅ + z₀.₈₀ = 1.960 + 0.842 = 2.802;
squared = 7.849. For two independent groups the constant is
2 × 7.849 = **15.70**.

**Proportions** (conversion-type metrics). Per-arm sample
n ≈ 15.70 × p(1 − p) / δ², where p is the baseline rate and δ the absolute
difference to detect.

| Illustrative baseline p | Relative lift | δ | p(1 − p) | n per arm |
| --- | --- | --- | --- | --- |
| 2% | 10% | 0.002 | 0.0196 | 15.70 × 0.0196 / 0.000004 ≈ **76,900** |
| 2% | 20% | 0.004 | 0.0196 | 15.70 × 0.0196 / 0.000016 ≈ **19,200** |
| 10% | 10% | 0.010 | 0.0900 | 15.70 × 0.0900 / 0.0001 ≈ **14,100** |
| 30% | 10% | 0.030 | 0.2100 | 15.70 × 0.2100 / 0.0009 ≈ **3,700** |

Inverted, for a fixed n per arm: δ = √(15.70 × p(1 − p) / n).

| p | n per arm | δ (absolute) | Relative |
| --- | --- | --- | --- |
| 2% | 1,000 | √(15.70 × 0.0196 / 1000) = 0.0175 | 88% |
| 2% | 5,000 | 0.0078 | 39% |
| 30% | 1,000 | √(15.70 × 0.21 / 1000) = 0.0574 | 19% |
| 30% | 5,000 | 0.0257 | 9% |

Reading: a property with a few thousand visitors per arm cannot detect a
realistic design effect on a low-base-rate action; only a near-doubling would
show. The same traffic can detect a ~10–20% relative change in a
high-base-rate engagement metric. The property owner substitutes real
values privately; they are not recorded here.

**Ratings** (T2). Between-subjects, n per arm ≈ 15.70 / d²:
d = 0.2 → 392; d = 0.3 → 174; d = 0.5 → 63. Within-subjects paired design,
n ≈ 7.849 / d_z²: d_z = 0.2 → 196; d_z = 0.3 → 87; d_z = 0.5 → 31.
Given a pooled lab performance effect near g = 0.12–0.29 (EV-9012, EV-9013),
between-subject studies with fewer than about 200 per arm are underpowered
for performance; paired rating designs are the efficient choice.

**Rules (D).** Pre-state the primary metric, δ, n and stopping rule. Report
intervals, not only p-values. Report null and negative results. No peeking
without a sequential design. One visual factor per test; copy and offer
frozen. Given that most ideas fail (EV-9026), the prior for any single
variant winning should be below one half.

### 8.4 Instrumentation requirements (D)

- Variant assignment that is random, sticky and server-side (client-side
  swapping distorts speed, EV-9050), logged with a variant ID.
- Event definitions for the metrics in 8.2, agreed with Marketing
  Engineering, consent-respecting, with no personal data exported to this
  repository.
- Field Core Web Vitals and an automated accessibility scan per variant.
- An hours-and-assets cost log per variant.
- Published artefact: relative effect, interval, sample-size class, guardrail
  status and method. Raw counts, revenue and customer data stay private.

### 8.5 Authorisation required

| Step | Authorisation |
| --- | --- |
| T0, T1 | Covered by WI-0024 |
| T2 human ratings | Ethics/consent procedure and explicit owner approval; none exists under the current protocol |
| T3, T4 live tests | Property owner, privacy/legal review, Marketing Engineering sign-off on measurement, Communication Engineering sign-off on copy freeze |
| Publishing any result | Owner review for confidentiality |
| Award entry, tool purchase, production change | Out of scope; separately authorised |

## 9. Evidence records

Grades: V verified here, S sourced and retrieved here, U unresolved.
Depth: `fulltext` primary full text read; `page` primary or official page
read; `secondary` secondary page read; `summary` search-tool summary only.
`summary` records must be re-read at source before use in requirements.

#### Topic: zombie-stat

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9001 | Sillence et al. (CHI 2004): in a 4-week observational study of 15 women searching for menopause advice, 94% of comments about rejecting/mistrusting a site concerned design factors and 6% content; 83% of comments about selected, trusted sites concerned content and 17% design. | <https://hci.rwth-aachen.de/materials/conferences/CHI2004/1p663.pdf> | S / fulltext | low | contradicts — Z: the popular statistic is accurate as usually quoted | n=15, one health topic, UK, 2003-era web; percentages are shares of coded comments, not of people or of first impressions; "design" category includes site name, pop-up adverts, navigation, search, small print. Paper itself reports content dominates trust once a site survives screening. |
| EV-VE-VX-2026-9002 | Fogg et al. (Stanford/Consumer WebWatch, 2002): 2,684 participants each compared two live sites and left comments; "design look" was mentioned in 46.1% of comments, the most frequent category. | <https://en.wikipedia.org/wiki/Stanford_Web_Credibility_Project> | S / summary | medium | contradicts — Z: the popular statistic is accurate as usually quoted | Primary report page at advocacy.consumerreports.org returned HTTP 403; figures taken from search summaries of Wikipedia/Consumer Reports. Share of comments mentioning a feature, not share of people, and not a causal estimate. Self-selected online sample. |
| EV-VE-VX-2026-9003 | NN/g summary of Fogg 2002: comments show which elements participants mentioned, not which elements caused their credibility judgment; participants may rationalise. | <https://www.nngroup.com/articles/prominence-interpretation-theory/> | S / secondary | medium | contradicts — Z: the popular statistic is accurate as usually quoted | Secondary interpretation; does not reproduce the numbers. |
| EV-VE-VX-2026-9004 | The Stanford Web Credibility guidelines page contains no "75%" figure. Guideline 6 says people "quickly evaluate a site by visual design alone"; the stated research base is three years and over 4,500 people. | <https://credibility.stanford.edu/guidelines> | S / page | medium | contradicts — Z: the popular statistic is accurate as usually quoted | Guidelines page is a summary, not the underlying studies. Absence on this page does not prove absence in every Stanford publication. |
| EV-VE-VX-2026-9005 | A 2016 narrative review adds Fogg's ~46% ("design look") and ~29% ("information design/structure") to state that roughly 75% judged credibility on presentation. This is a candidate origin of the "75% judge credibility by design" statistic. | <https://pmc.ncbi.nlm.nih.gov/articles/PMC4863498/> | S / secondary | low | contradicts — Z: the popular statistic is accurate as usually quoted | Origin attribution is our inference (H), not established: the 75% claim may predate this review. Adding two comment-category shares is not valid if comments could mention both. Review does not grade its sources. |
| EV-VE-VX-2026-9006 | Lindgaard et al. (2006): participants rated the visual appeal of web page screenshots after 50 ms exposure; ratings agreed well with ratings after longer exposure. The measured outcome was visual appeal, not credibility, trust, or a stay/leave decision. | <https://www.nature.com/news/2006/060109/full/news060109-13.html> | S / secondary | medium | contradicts — Z: the popular statistic is accurate as usually quoted | Nature news item gives no sample size or correlation; original paper (doi 10.1080/01449290500330448) not opened. Lab task on screenshots; no behavioural outcome. "0.05 seconds to form an opinion about your website/brand" overstates what was measured. |
| EV-VE-VX-2026-9010 | "38% of people will stop engaging with a website if the content/layout is unattractive" traces to Adobe's "State of Content" (2015), an online survey of 2,008 US adults fielded 12-16 Sept 2015 by Edelman Berland. Secondary reports quote differing figures (38%, 39%, 73%) for differently framed questions. | <https://www.businesswire.com/news/home/20151005005630/en/> | S / summary | vendor | contradicts — Z: the popular statistic is accurate as usually quoted | Press release returned HTTP 403; details from search summary. Stated-intention survey, vendor-commissioned, question wording not verified; not observed behaviour. |
| EV-VE-VX-2026-9011 | "Good UI raises conversion 200%, good UX up to 400%" is attributed to a 2009 Forrester report ("Best Practices in User Experience Design"). The original could not be located; a third-party copy reportedly states the figures as two different metrics (visit-to-order; visit-to-lead) with "up to" wording. | <https://vwo.com/blog/web-design-statistics/> | S / summary | untraceable | contradicts — Z: the popular statistic is accurate as usually quoted | Original not retrieved; the method behind the figures is unknown. Treated as untraceable for evidential purposes. |

#### Topic: first-impression

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9007 | Tractinsky et al. (2006) replication: attractiveness ratings after 500 ms correlated highly with ratings after 10 s (Exp. 1: 40 participants, 50 pages). | <https://www.bgu.ac.il/researcher/noam-tractinsky/publications/349269701/> | S / summary | medium | supports — first impressions of visual appeal are fast and stable | Search summary only. Tests 500 ms, not 50 ms. Stability of an appeal rating is not evidence of commercial effect. |
| EV-VE-VX-2026-9008 | Tuch et al. (2012), summarised by Google Research: at 17-50 ms exposure, sites high in visual complexity or low in prototypicality (unfamiliar for their category) were rated less beautiful; the post recommends simple, familiar designs. | <https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/> | S / secondary | medium | contradicts — distinctive/category-atypical design improves first impressions | Screenshot ratings of beauty at very short exposure; no interaction, no brand context, no memory or behavioural outcome. Counter-evidence for experiential/atypical design at first glance, not over a visit. |
| EV-VE-VX-2026-9009 | Reinecke et al. (CHI 2013): 548 volunteers rated 450 websites; models of perceived visual complexity and colourfulness explained nearly half the variance in visual appeal, with complexity the stronger factor. | <https://www.eecs.harvard.edu/~kgajos/papers/2013/reinecke13predicting.shtml> | S / summary | medium | supports — visual appeal is partly predictable from image features | Search summary only. Appeal ratings, 500 ms exposure, volunteer sample; later work by the same group shows demographic/cultural variation. |

#### Topic: aesthetics-performance

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9012 | Thielsch, Scharfen, Masoudi & Reuter (2019) meta-analysis: 25 studies, 101 effects, 3,025 participants; overall effect of interface aesthetics on objective user performance g = 0.12 with high heterogeneity; for websites specifically g = 0.06 (p = .271, not different from zero); funnel plots suggest possible slight publication bias. | <https://www.uni-muenster.de/imperia/md/content/owms/2019_thielsch_et_al.pdf> | S / fulltext | high | mixed — P1: visual design quality improves commercial outcomes | Performance = task time/accuracy in lab studies, not conversion or revenue. Subgroup differences not significant. Authors note the effect may be overestimated. |
| EV-VE-VX-2026-9013 | Schlamann, Nestler & Thielsch (2026, Int. J. Human-Computer Interaction) preregistered meta-analysis: 31 studies, 18,794 participants; small-to-medium positive effect of aesthetics on performance (g = 0.29 per search summary), high heterogeneity; no evidence attractive design fundamentally impairs performance. | <https://www.uni-wuppertal.de/en/news/detail/aesthetik-als-leistungsbooster-neue-metaanalyse-zeigt-schoenes-design-kann-mehr-als-nur-gut-aussehen/> | S / secondary | high | supports — P1: visual design quality improves commercial outcomes | Read via university news release (g value from search summary, not the paper). Only studies with a successful aesthetics manipulation included. Lab performance, not commercial outcome. Study selection partly AI-assisted per release. |

#### Topic: aesthetics-usability

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9014 | Sonderegger & Sauer (2010): 60 adolescents used one of two functionally identical simulated phones; the attractive version was rated more usable and had shorter task completion times. | <https://pubmed.ncbi.nlm.nih.gov/19892317/> | S / summary | medium | supports — P1: visual design quality improves commercial outcomes | Search summary only. Single product, adolescents, single session. |
| EV-VE-VX-2026-9015 | Tuch et al. (2012, "Is beautiful really usable?"): lab experiment, 80 participants, online shop in four versions; aesthetics did not affect perceived usability, whereas low usability lowered post-use perceived aesthetics. | <https://research.google/pubs/is-beautiful-really-usable-toward-understanding-the-relation-between-usability-aesthetics-and-affect-in-hci/> | S / summary | medium | contradicts — P1: visual design quality improves commercial outcomes | Search summary only. One shop, narrow usability manipulation. |
| EV-VE-VX-2026-9016 | Sonderegger et al. (2012) two-week longitudinal field experiment: the positive effect of aesthetics on perceived usability began to wane with exposure time; a 2019 web study (50 participants) reports similar diminishing influence after several interactions. | <https://folia.unifr.ch/unifr/documents/303010> | S / summary | medium | contradicts — aesthetic benefit persists across repeated use | Search summary only; effect sizes not verified. Product (phone) context for 2012 study. |

#### Topic: internal

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9017 | REP-BDE-0001 concludes: attractive presentation reliably influences perceived usability and expectations but not reliably measured performance; credibility comments show salience of appearance, not causation of warranted trust. | `content/projects/beautiful-digital-experiences/research-execution-package/rep-bde-0001-territory-and-evidence-foundation.md` | V / fulltext | medium | mixed — P1: visual design quality improves commercial outcomes | Internal synthesis; this report extends rather than re-derives it. The 2019/2026 meta-analyses (9012, 9013) suggest a small positive performance effect that REP-BDE-0001 should be reconciled with. |

#### Topic: trust-purchase

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9018 | Schlosser, White & Lloyd (2006, J. Marketing): across four studies (79-152 participants each, mostly undergraduates), perceived website investment raised trusting beliefs in the firm's ability and online purchase intentions (signalling account). | <https://news.illinois.edu/money-spent-on-web-site-design-an-investment-in-winning-buyers-trust/> | S / summary | medium | supports — P1: visual design quality improves commercial outcomes | University news page blocked by a verification wall; search summary only. Outcome is purchase intention, not purchase. Student samples, 2006 web. |
| EV-VE-VX-2026-9019 | Wells, Valacich & Hess (2011, MIS Quarterly): website quality acts as a signal of product quality and affects purchase intention; the effect is stronger when information asymmetry is high. | <https://experts.arizona.edu/en/publications/what-signal-are-you-sending-how-website-quality-influences-percep/> | S / summary | medium | supports — P1: visual design quality improves commercial outcomes | misq.umn.edu returned HTTP 403; search summary only. "Website quality" is broader than visual design. Intentions, not behaviour. Implies smaller effect for known brands / verifiable products. |
| EV-VE-VX-2026-9020 | Cyr (2008, JMIS): survey of 571 people in Canada, Germany and China; visual design related to trust and e-loyalty in China, while in Canada information and navigation design mattered more than visual design. | <https://academicnewsletter.sufe.edu.cn/info/408367> | S / summary | medium | mixed — P1: visual design quality improves commercial outcomes | Search summary drawing on a press release; cross-sectional self-report; loyalty is stated intention. |
| EV-VE-VX-2026-9021 | Classical aesthetics (order, clarity) is reported to influence perceived credibility more strongly than expressive aesthetics (originality, convention-breaking); expressive aesthetics relates positively to immersion. | <https://aisel.aisnet.org/amcis2015/General/GeneralPresentations/14> | S / summary | low | mixed — expressive/experiential design builds trust | Search summary of two separate small studies; not verified against full texts. |

#### Topic: gap

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9022 | Searches found no meta-analysis of website aesthetics on purchase behaviour, no study measuring a price premium / willingness to pay attributable to site design, and no longitudinal behavioural study of retention or referral attributable to visual design. Available studies measure intentions in cross-sectional or lab settings. | `search log: this report section 10` | U / summary | untraceable | context — P1: visual design quality improves commercial outcomes | Absence in a limited search is not proof of absence. Cyr (2014) "Return Visits" review is an unread lead. |
| EV-VE-VX-2026-9043 | No reliable dataset was found for the cost of custom 3D/WebGL/animation web work. Only vendor price lists and marketplace "from" prices exist (from about $3,500 for solo multi-scene work to $30,000+ for agency immersive sites), with no disclosed method. | <https://www.utsubo.com/blog/premium-website-cost-budget-guide> | U / summary | vendor | context — P3: bespoke/experiential work carries material cost and risk | Not usable as evidence of market cost. Gap recorded rather than estimated. |
| EV-VE-VX-2026-9044 | No disclosed budgets, hours or full team sizes were found for award-winning web projects. Public case studies name credits and sometimes phase durations (e.g. a 1-2 month design phase; a year-long redesign) but not cost. | `search log: this report section 10` | U / summary | untraceable | context — P3: bespoke/experiential work carries material cost and risk | awwwards.com case studies were not reachable from this environment; the gap may be partly an access gap. |

#### Topic: brand

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9023 | Walsh, Winterich & Mittal (2010): among 632 undergraduates, strongly brand-committed consumers reacted more negatively to redesigned (rounded) logos, lowering brand attitude; weakly committed consumers reacted positively. | <https://pure.psu.edu/en/publications/do-logo-redesigns-help-or-hurt-your-brand-the-role-of-brand-commi/> | S / summary | medium | contradicts — visual redesign is uniformly beneficial for brand outcomes | Search summary; logos, not websites; students; two shoe brands. |
| EV-VE-VX-2026-9024 | Ehrenberg-Bass (Romaniuk) distinctive-asset framework: brand-linked visual assets are assessed by fame and uniqueness measured with category buyers; new assets start low on both and marketer intuition is unreliable. | <https://marketingscience.info/brands-need-distinctive-assets> | S / summary | medium | supports — consistent distinctive visual assets aid brand recognition | Search summary. Framework concerns consistency and ownership of assets, which argues against frequent restyling; it does not show that award-level craft raises recognition. |

#### Topic: design-roi

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9025 | McKinsey "Business value of design" (2018): 300 listed companies over five years; top-quartile McKinsey Design Index scorers reportedly had 32 percentage points higher revenue growth and 56 points higher shareholder return. McKinsey's earlier preview said findings were not yet statistically significant. | <https://www.mckinsey.com/capabilities/mckinsey-design/our-insights/the-business-value-of-design> | S / summary | vendor | supports — P1: visual design quality improves commercial outcomes | mckinsey.com returned HTTP 503; figures from search summary/Dezeen. Correlational; index measures management practices (analytics, cross-functional talent, iteration), not visual quality; publisher sells design consulting; no independent critique found in this search. |

#### Topic: experimentation

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9026 | Kohavi, Tang, Xu, Hemkens & Ioannidis (Trials, 2020): at Google, LinkedIn and Microsoft about two-thirds of controlled experiments fail to improve the metric they targeted; in well-optimised domains failures are 80-90%. Small visual changes can matter: Google colour-scheme tweaks are cited as worth over $200M annually. | <https://pmc.ncbi.nlm.nih.gov/articles/PMC7007661> | S / page | high | mixed — design intuition reliably predicts commercial effect | Company-reported aggregates, not a systematic sample; very large traffic sites. Supports "test, do not assume", in both directions. |
| EV-VE-VX-2026-9027 | Kohavi (Bing blog, 2013): when ideas are evaluated in controlled experiments, "less than a third move the metrics they were designed to improve". | <https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing> | S / page | medium | contradicts — design intuition reliably predicts commercial effect | One company, search domain, 2013. |

#### Topic: ugly-wins

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9028 | Usborne (A List Apart, 2005): three versions of one offer page; the cramped copy-edited version B produced 282 sales vs 244 (A) and the two-column version C 114. | <https://alistapart.com/article/designcancripple/> | S / page | low | contradicts — P1: visual design quality improves commercial outcomes | Versions served sequentially, not concurrently; B also changed copy; no visitor counts, no intervals; "ugliness" was not rated. Cannot support a general "ugly wins" claim. |
| EV-VE-VX-2026-9029 | A targeted search found no documented, methodologically clean case in which a deliberately less attractive variant beat a more attractive one with copy, offer and layout held constant. Circulating examples are vendor/blog anecdotes that confound aesthetics with copy, hierarchy or call-to-action size. | `search log: this report section 10` | U / summary | untraceable | context — "ugly converts better" lore | Limited search; large experimenters (Booking, Microsoft ExP) may hold unpublished cases. Recorded as a gap. |

#### Topic: awards-advertising

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9030 | IPA "The Crisis in Creative Effectiveness" (Field, 2019): on almost 600 IPA Effectiveness case studies 1996-2018, creatively awarded campaigns "are now no more effective than non-awarded campaigns". | <https://ipa.co.uk/knowledge/publications-reports/the-crisis-in-creative-effectiveness/> | S / page | medium | contradicts — P2: awards indicate or cause business outcomes | Summary page only; full report not read. Sample is award entrants with self-reported effects; attribution of the decline to short-termism is the author's interpretation. |
| EV-VE-VX-2026-9031 | Field/IPA (2010, Gunn Report x IPA Databank, 435 cases over 16 years): creatively awarded campaigns were reported as about 11 times more efficient at driving market-share growth per point of excess share of voice. The figure is quoted as 11x or 12x in different sources. | <https://www.marketingsociety.com/the-library/value-creativity> | S / summary | medium | supports — P2: awards indicate or cause business outcomes | Search summary. Same biased sampling frame as 9030/9032; efficiency metric depends on ESOV model; the advantage later disappeared in the same data series (9030). |
| EV-VE-VX-2026-9032 | Binet (IPA blog, 8 June 2018), replying to a selection-bias critique by H. Guild (BBH): concedes that even including rejected entries "our sample would still be somewhat biased". | <https://ipa.co.uk/knowledge/ipa-blog/good-better-best-and-fstarstarstar-the-rest/> | S / page | medium | contradicts — P2: awards indicate or cause business outcomes | Concession by the researcher; magnitude of bias unknown. Databank contains cases whose owners chose to enter an effectiveness award. |
| EV-VE-VX-2026-9033 | Hurman & Field, "The Effectiveness Code" (Cannes Lions/WARC, 2020): 4,863 effectiveness-award entrants and winners 2011-2019; effectiveness rises with "creative commitment", a composite of media budget, duration and number of channels. | <https://ipa.co.uk/effworks/marketing-marketing-v2/creative-effectiveness-ladder> | S / summary | medium | mixed — P2: awards indicate or cause business outcomes | Search summary; full paper gated. Implies spend/duration confound any creative-award-to-outcome association. Published by organisations that sell award entries. |
| EV-VE-VX-2026-9037 | System1 "Extraordinary Cost of Dull" (with Field/IPA): estimates that emotionally neutral ads need about 2x-2.6x the media spend to match the business effects of engaging ads. | <https://system1group.com/blog/the-extraordinary-cost-of-dull> | S / summary | vendor | supports — creative quality has commercial value (advertising) | Search summary. Publisher sells ad testing; modelled from its own database and the IPA databank; advertising, not websites. |

#### Topic: awards-web

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9034 | No study was found linking web design awards (Awwwards, FWA, Webby, CSSDA or similar) to client business outcomes. The nearest item is a descriptive attributes study of WebAward winners by the awarding body. Other hits are agency marketing or opinion. | <https://www.webaward.org/images/2014WMAAttributesStudy.pdf> | U / summary | untraceable | context — P2: awards indicate or cause business outcomes | Limited search. The absence is itself the finding to record: any claim that web awards predict client results is currently unevidenced. |
| EV-VE-VX-2026-9035 | A 2026 trade article cites two Awwwards-recognised sites whose published accessibility sub-scores (6.00 and 7.00) were among their lowest marks; it analyses no systematic sample. | <https://radar.zurb.com/article/your-award-winning-site-might-be-locking-people-out> | S / secondary | low | contradicts — award-level sites are also accessible | Two examples, scoring method not described, award scores not verified at source (awwwards.com unreachable per team brief). Anecdote only; Team B/C corpus measurements should supersede it. |

#### Topic: awards-agency

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9036 | Agency-selection surveys surfaced by search (ANA/4A's, AgencySparks 2018, Scopen, RSW/US 2026, a 146-respondent trade poll) rank awards low among client selection criteria, behind cost, capabilities, chemistry and creative quality; trade commentary says effectiveness awards impress more than creative awards. | <https://www.emarketer.com/content/brand-side-marketers-care-most-about-cost-choosing-agency> | S / summary | low | contradicts — awards win agencies new business | Search summaries of heterogeneous, mostly advertising-agency surveys; none specific to web design studios; no data on recruiting effects was found. |

#### Topic: cost

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9038 | Clutch (page updated Sept 2026): average web design project cost reported as $38,105 from verified client reviews; most reviewed projects cost under $10,000; typical agency range $2,000-$100,000; shortlisted agencies $100-$149/hour; most projects last about 7 months. | <https://clutch.co/web-designers/pricing> | S / page | low | supports — P3: bespoke/experiential work carries material cost and risk | Self-selected reviews on a lead-generation marketplace; number of projects behind the average not disclosed; mean far above the mode (skew); not specific to award-level work. |
| EV-VE-VX-2026-9039 | Orbit Media: 50 top marketing websites checked in the Internet Archive averaged 2 years 1 month between redesigns; 78 of the agency's own client sites averaged 6 years 4 months. | <https://www.orbitmedia.com/blog/website-lifespan-and-you/> | S / page | low | supports — P3: bespoke/experiential work carries material cost and risk | Small samples, "major redesign" undefined, agency-published, collection date not stated. The "redesign every 2-3 years" rule of thumb has no primary survey behind it. |
| EV-VE-VX-2026-9040 | Pew Research Center (2024): 38% of webpages that existed in 2013 were no longer accessible by October 2023; 25% of all pages sampled from 2013-2023 were gone. | <https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/> | S / summary | high | supports — P3: bespoke/experiential work carries material cost and risk | pewresearch.org returned HTTP 403; search summary. Measures page availability, not rendering rot of WebGL/animation dependencies, for which no dataset was found. |
| EV-VE-VX-2026-9041 | Creative Boom illustrator survey (July 2026, ~403 respondents, 146 UK): median UK day rate £350 (middle half £280-£450; 90 usable UK day-rate answers); about half charge project fees rather than day rates. | <https://www.creativeboom.com/insight/illustrator-pricing-in-2026/> | S / page | low | supports — P3: bespoke/experiential work carries material cost and risk | Self-selected, self-reported, UK-centred; no project-fee amounts; excludes licensing, which can exceed the day rate. |
| EV-VE-VX-2026-9042 | Photography day-rate figures surfaced by search are inconsistent and methodologically weak: YunoJuno 2025 platform average £445/day (UK freelancers), an IBISWorld modelled US benchmark of $2,700/day, and an undated survey reporting most US commercial photographers charge $900+/day; usage licensing is typically additional. | <https://www.yunojuno.com/freelancer-rates-report/photography> | S / summary | low | supports — P3: bespoke/experiential work carries material cost and risk | Search summaries; three incomparable sources; no professional-association rate survey was retrieved. |

#### Topic: risk-accessibility

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9045 | UsableNet 2025 year-end report: 5,114 US digital accessibility lawsuits in 2025 (final split 3,210 federal / 1,904 state); about 70% e-commerce; 64% against companies under $25M revenue; 1,427 against previously sued companies; defendants using accessibility widgets continued to be sued. | <https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text> | S / page | vendor | supports — P3: bespoke/experiential work carries material cost and risk | Vendor selling remediation; own case tracking; counts differ from law-firm trackers (Seyfarth reports different totals); report has internal inconsistencies later corrected. US-specific. |
| EV-VE-VX-2026-9046 | WebAIM Million (Feb 2026 scan): 95.9% of the top one million home pages had detectable WCAG 2 failures (94.8% in 2025); 56.1 errors per page on average; low-contrast text on 83.9%; average page 1,437 elements, nearly double 2019; pages using most popular JavaScript libraries had more errors. | <https://webaim.org/projects/million/> | S / page | high | supports — P3: bespoke/experiential work carries material cost and risk | Automated detection only; home pages only; correlations with libraries/complexity are not causal. Shows failure is the norm, so it does not single out experiential sites. |
| EV-VE-VX-2026-9047 | EU European Accessibility Act (applies from June 2025): by Dec 2025 enforcement was early-stage - regulator inspections in Sweden and the Netherlands, complaints in Ireland, and a pending French court action by disability groups against four grocery retailers; no fines reported in those states. A separate source reports small Czech fines (EUR 800-1,000). | <https://www.deque.com/blog/early-signs-of-eaa-enforcement-across-europe/> | S / page | vendor | mixed — P3: bespoke/experiential work carries material cost and risk | Vendor with a commercial interest; status as of Dec 2025; later 2026 developments not verified here; Czech fines from a search summary only. Legal exposure in the EU currently looks regulatory and slow rather than damages-driven. Not legal advice. |

#### Topic: risk-performance

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9048 | Deloitte "Milliseconds Make Millions" (commissioned by Google; 37 brand sites, 30M+ sessions, late 2019): a 0.1 s improvement across four mobile speed metrics was associated with +8.4% retail conversion, +10.1% travel conversion and +9.2% retail order value. | <https://web.dev/case-studies/milliseconds-make-millions?hl=en> | S / page | vendor | supports — slower/heavier sites cost conversion | Commissioned and published by a party promoting speed metrics; observational; no intervals or confounder handling on the summary page; large brands, mobile, 2019 metrics (some deprecated). Direction plausible, magnitude not transferable. |
| EV-VE-VX-2026-9049 | HTTP Archive Web Almanac 2025 (CrUX, July 2025): 48% of mobile and 56% of desktop websites pass Core Web Vitals (mobile 32% in 2021). | <https://almanac.httparchive.org/en/2025/performance> | S / page | high | context — P3: bespoke/experiential work carries material cost and risk | Origin-level field data from Chrome users; soft navigations under-measured, which affects single-page experiential sites. |
| EV-VE-VX-2026-9050 | Google's guidance on relating speed to business metrics recommends each site run its own speed A/B test; a practitioner article states there is no direct, universal link between individual technical metrics and conversion, while its vendor author claims 90% of tests show a positive effect. | <https://web.dev/articles/site-speed-and-business-metrics> | S / summary | low | mixed — speed-conversion relationship is universal | Search summary; the 90%/+8% claim is undisclosed vendor data. No published randomised slowdown experiment was retrieved in this session. |

#### Topic: ai-productivity

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9051 | METR RCT (Feb-Jun 2025): 16 experienced open-source developers, 246 tasks; allowing AI tools increased completion time by 19% (95% CI +2% to +39%) while developers believed they were faster. METR's Feb 2026 update (57 developers, 800+ tasks) estimates -18% (CI -38% to +9%) for returning and -4% (CI -15% to +9%) for new developers, and calls its own new data unreliable because of selection effects. | <https://metr.org/blog/2026-02-24-uplift-update/> | S / page | high | mixed — P4: AI assistance cuts cost without loss of distinctiveness | Software maintenance in mature repositories, not design; small samples; the update is confounded by developers refusing no-AI work. Shows self-reported speed-up is unreliable. |
| EV-VE-VX-2026-9052 | Peng et al. (2023): 95 developers randomised; those with GitHub Copilot completed a JavaScript HTTP-server task 55.8% faster (95% CI 21%-89%). | <https://arxiv.org/pdf/2302.06590> | S / summary | medium | supports — P4: AI assistance cuts cost without loss of distinctiveness | Search summary. Authors affiliated with the tool vendor; one greenfield task; speed only, not quality or maintainability. |
| EV-VE-VX-2026-9053 | Stewart et al. (arXiv 2609.26725, Sept 2026): RCT with 50 product designers and 50 product managers on three standardised design tasks; access to Figma Make was associated with about 20% shorter completion time among completers, with larger gains for product managers than designers. | <https://arxiv.org/abs/2609.26725> | S / page | medium | mixed — P4: AI assistance cuts cost without loss of distinctiveness | Abstract only; not peer reviewed; author affiliations not checked (possible vendor affiliation); completers-only estimate; no quality or distinctiveness measure reported in the abstract. |
| EV-VE-VX-2026-9054 | NN/g (April 2024): interviews with early-adopter UX practitioners found no design-specific AI tools in serious use; reviewed tools produced generic, templated layouts. A later NN/g status update is titled "marginally better"; an NN/g 2026 survey reportedly finds 65% use AI features in design tools. | <https://www.nngroup.com/articles/ai-design-tools-not-ready/> | S / page | medium | contradicts — P4: AI assistance cuts cost without loss of distinctiveness | Interview count not disclosed; 2024 snapshot of a fast-moving field; update and 2026 survey known from titles/search summary only. |

#### Topic: ai-homogenisation

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9055 | Doshi & Hauser (Science Advances, 2024): preregistered experiment, 293 writers and 600 evaluators; GPT-4 idea access raised rated novelty (+5.4% to +8.1%) and usefulness (+3.7% to +9.0%), most for less creative writers, but made stories more similar to each other (about 9-11% of the human-only similarity range). | <https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532> | S / page | high | contradicts — P4: AI assistance cuts cost without loss of distinctiveness | Short-story writing, not visual design; non-professionals; one model; collective-diversity implication is extrapolated by the authors. |
| EV-VE-VX-2026-9056 | Shin et al. (arXiv 2603.13036, March 2026) argue that LLM-driven "vibe coding" of websites reproduces dominant style conventions and may narrow web design diversity; the argument rests on lifecycle analysis and case studies, not a quantitative similarity measurement. | <https://arxiv.org/abs/2603.13036> | S / page | low | contradicts — P4: AI assistance cuts cost without loss of distinctiveness | Abstract only; argued, not measured. No quantitative study of visual similarity among AI-generated websites was found; the "AI look" remains unmeasured in retrieved sources. |

#### Topic: manipulation

| ID | Claim | Source (retrieved 2026-12-19) | Grade / depth | Method quality | Stance — target | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-9057 | Luguri & Strahilevitz (J. Legal Analysis, 2021): two experiments on census-weighted US samples; mild dark patterns more than doubled and aggressive ones nearly quadrupled sign-up to a dubious service; aggressive patterns produced strong backlash, mild ones did not. | <https://academic.oup.com/jla/article/13/1/43/6180579> | S / summary | high | context — manipulative design can raise short-term conversion | Search summary. Demonstrates that conversion can be raised by harming users, which is why conversion alone is not an acceptable success criterion. |
| EV-VE-VX-2026-9058 | US FTC staff report "Bringing Dark Patterns to Light" (Sept 2022) catalogues manipulative design practices drawn from enforcement actions and notes stronger effects when patterns are combined. | <https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf> | S / summary | high | context — manipulative design carries regulatory risk | Search summary; PDF not opened. |

## 10. Search log, failures and unreachable sources

Queries were run on 2026-12-19 through the session's web search tool
(US-only index) and page fetcher.

**Unreachable or blocked (recorded, not retried by evasion):**

| Source | Result |
| --- | --- |
| `advocacy.consumerreports.org` (Fogg 2002 report) | HTTP 403 |
| `www.businesswire.com` (Adobe State of Content release) | HTTP 403 |
| `misq.umn.edu` (Wells et al. 2011) | HTTP 403 |
| `www.pewresearch.org` (link-rot report) | HTTP 403 |
| `www.mckinsey.com` (Business value of design) | HTTP 503 |
| `news.illinois.edu` (Schlosser et al. coverage) | Verification wall, no content |
| `typeset.io` → `scispace.com` (Lindgaard abstract) | Cross-host redirect, not followed |
| `awwwards.com` | Not attempted; reported unreachable in the team brief |
| Cannes/WARC "Effectiveness Code" full paper; Forrester 2009 report | Gated / not located |

**Negative searches (gaps):** web-award ↔ client outcome studies; clean
"ugly variant wins" experiments; willingness-to-pay for site design;
behavioural retention/referral attributable to visual design; award-level
budgets/hours; 3D/WebGL cost surveys; rendering bit-rot datasets;
quantitative similarity of AI-generated websites; awards and recruiting;
published randomised slowdown experiments.

**Recalled leads, not retrieved (grade R — not evidence):** Hartmann,
Sutcliffe & De Angeli on framing of aesthetics; Noy & Zhang (2023) and
Dell'Acqua et al. (2023) on generative-AI productivity; Kantar analyses of
award winners; Baymard checkout research; widely repeated Amazon/Walmart
"100 ms" speed anecdotes (origin not traced here); Cyr (2014) "Return
Visits" review; Booking.com and Microsoft ExP experimentation papers.

**Failed approach.** The attempt to find sourced "uglier variant won" cases
produced only confounded practitioner anecdotes; the one retained (EV-9028)
is kept as an example of the confound, not as support.

## 11. Outstanding questions

1. Does any dataset link web design awards to client outcomes with budget
   controls? (HY-9004)
2. What is the measured service life and repair cost of experiential builds?
   (HY-9006; answerable in-house)
3. Is the "AI look" measurable as reduced between-site feature distance?
   (HY-9007; answerable with cohorts G and L)
4. What do award-level projects cost? Only first-party logging or disclosed
   agency data can answer; none was found.
5. Does distinctiveness trade first-glance credibility for recall, and for
   which audiences? (HY-9002; needs authorised human study)
6. Reconcile `REP-BDE-0001` ("not reliably measured performance") with the
   2019 and 2026 meta-analyses after reading the 2026 paper at source.
7. Thirty evidence records are summary-depth; which survive a primary read?
