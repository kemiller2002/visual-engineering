---
id: RR-VE-VX-2026-0A01
title: Award intelligence and judging methodology
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: medium
canonical: false
author_agent: Anthropic Claude (subagent, team A)
purposes: [verify, reference]
audiences: [researcher, practitioner]
---

# Award intelligence and judging methodology

> **Erratum, 2026-12-19 (lead, after red-team review `RR-VE-VX-2026-0601`).**
> (1) Finding 3 below is wrong as written: the Webby criteria name
> disability inclusion under Visual Design, so accessibility is in at least
> one primary rubric; HY-VE-VX-2026-A006 is untested. (2) Evidence records
> EV-VE-VX-2026-A013 and A014 were obtained from `/api/` paths that
> thefwa.com's robots.txt disallows. They are withdrawn from use: the
> numbers remain visible for the record but no conclusion may rest on them.
> See `DF-VE-VX-2026-0001`.


Work package WP1 (team A). All retrievals were made on **2026-12-19**. This
report records what the awarding bodies themselves publish about how they
judge, what could not be retrieved, and what follows for the programme.
Nothing here is a claim that any site "is excellent"; it is a description of
how juries are instructed and organised.

Machine-readable companion:
`content/projects/visual-excellence/machine-readable/award-registry-v0-1.json`.
Readiness and fees for an Echelon candidate: `RR-VE-VX-2026-0A02`.

## 1. Evidence grades used here

Protocol grades (V, S, R, H, D, U) apply. Two local refinements:

- **S** — the primary page or file was fetched in this session. Most pages
  were read through a fetch tool that converts the page and answers
  extraction questions with a small model, so every S item carries a
  transcription risk; numbers that matter were, where possible, re-read from
  raw text (noted as "raw text" in the evidence records).
- **S\*** — seen only as a search-engine result summary; the primary page was
  not opened (blocked, 404, or not attempted). Treated as a lead, like R.

No statement in this report rests on recalled (R) knowledge. Where
background knowledge would have filled a gap (for example older FWA scoring
schemes), the gap is left open and listed in section 9.

## 2. Registry

Fees and dates are quoted exactly as retrieved. "n/r" = not retrieved.
Tiers from different bodies are **not equivalent** (protocol §4).

### 2.1 Bodies named in the mandate

| Body | Organiser | What is awarded | Tiers | Criteria (weights) | Jury and mechanics | Scores public? | Entry fee | Cadence / dates | Winner verification | Grade |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Awwwards | Awwwards Online SL, Spain (Wikipedia only) | Live websites, continuous | Honorable Mention; Site of the Day; Developer Award; Site of the Month; Site of the Year | Design 40%, Usability 30%, Creativity 20%, Content 10% | Min. 18 jurors per site; 5-day vote; 3 scores furthest from the mean dropped; HM at jury score ≥ 6.5; Developer Award if developer jury > 7; top 8 of the month re-reviewed; only validated "Professional" user votes count | Yes for Site of the Day (per-juror, per-criterion, observed on one page); stated as SOTD-only | "65 $ / 1 website"; "165 $ / 1 year" with User Pro; no refunds | Continuous; SOTY announced February | `awwwards.com/websites/sites_of_the_day/` and per-site pages | S |
| CSS Design Awards | n/r | Live websites, continuous | Special Kudos; Website of the Day / Month / Year; public Best UI, UX, Innovation | UI, UX, Innovation (no weights published) | Named judges; WOTD on judge average "above 8.10" (varies); Kudos above 6; public awards need 20 votes + judge average above 6; 96 h window | Yes (per-judge UI/UX/INN on site page) | n/r (official pages unreachable; third-party "$50" unverified) | Continuous | Per-site pages `cssdesignawards.com/sites/<slug>/<id>/` | S for mechanics, U for fee |
| Webby Awards | The Webby Awards / IADAS | Internet work incl. Websites & Mobile Sites | Official Honoree (≤ 20% of entries); Nominee (≤ 5 per category); Winner; People's Voice Winner | Content; Structure and Navigation; Visual Design; Functionality; Interactivity; Innovation; Overall Experience (no weights) | Associate members rate all entries; Executive members ballot shortlists; Jury President breaks ties; recusal; KPMG consulting | No | 31st: General Single $525 early / $595 final; "#" categories $255 / $265; Student $105 / $115 | Annual; early 30 Oct 2026; final 18 Dec 2026 and extended 5 Feb 2027 (S\*); winners April/May 2027 | `winners.webbyawards.com` | S |
| FWA | The FWA, United Kingdom (founder Rob Ford) | Digital projects; 161 of 181 in the live feed were "Website" | FWA (jury percentage shown); Golden Ticket (founder's direct award) | One question: award or not (yes / no / abstain) | Panel of previous winners; no-affiliation declaration; award at 80% yes after ≥ 10 judgements within 21 days; AI first-pass critic "FWAi" scores every paid entry but has no vote | Yes: vote counts per project; FWAi score only if the entrant opts in | £99, non-refundable | Continuous; no quota | `thefwa.com/judging` (live), winners feed, `legacy.thefwa.com` (2000–2026 archive, body n/r) | S |
| D&AD Awards | D&AD | Commissioned advertising, design, craft; websites fit Digital Experience Design 6101 | Shortlist; Wood; Graphite; Yellow; Black; White; Future Impact | Ordered questions: idea inspiring; brilliantly executed; fit for purpose. For Digital Experience Design execution is prioritised over idea (no weights) | Juries of about seven with a Jury President; rounds/thresholds n/r | No | DXD 2027, ex VAT: £217 / £248 / £279 / £310 by deadline tier | Annual; final payment 7 Apr 2027; shortlist 26 May 2027; Pencils 28 Jun 2027 | `dandad.org/work/d-ad-awards-archive` | S (raw text of entry kit) |
| ADCE Awards | Art Directors Club of Europe | European work already entered in an eligible national competition | Nomination; Bronze; Silver; Gold; Grand Prix; Member Club Gold | n/r (none published on pages retrieved) | International jury chosen by local clubs; 8 jurors listed for Interactive & Mobile (2026) | No | n/r (published on entry platform when call opens) | Annual; 2026 deadline 2 Oct 2026 (closed) | `adceurope.org/awards/winners/` | S |
| Communication Arts Interactive | Communication Arts (Coyne & Blanchard, Inc.) | Interactive projects; Websites/Microsites category | Award of Excellence; shortlist | None published | Six named jurors; independent in/out votes; majority to pass screening; simple majority usually needed to win | No | 2027: URL $100, video $125; student $30 / $45; late fee $10 | Annual; deadline 9 Oct 2026, late to 23 Oct 2026 (closed) | CA "Award Winners" section and Interactive Annual | S (raw text) |
| Behance | Adobe | Editorial featuring of portfolio projects | Feature in curated gallery | n/r | Internal curatorial team (S\*) | No | None identified (unverified) | Continuous | Feature flag on project (S\*) | U |
| SiteInspire | n/r | Editorial showcase listing | Listing | n/r | n/r | No | n/r | Continuous | Site listing | U |

### 2.2 Additional bodies judged material

| Body | Organiser | Tiers | Criteria | Jury | Entry fee | Cadence / dates | Grade |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Lovie Awards | Presented by The Webbys; IADAS judges | Shortlisted (≤ 30% of entries); Bronze; Silver; Gold; People's Lovie | Content; Structure and navigation; Visual design; Functionality; Interactivity; Overall experience. Page: weight "varies with the goal of each site" | IADAS members; non-English scores normalised by a "proprietary algorithm" | 16th (2026): Single €415 / €485 / €505; discounted €165 / €185 / €205 | Annual; grace deadline 18 Sep 2026 (closed) | S |
| Red Dot: Brands & Communication Design | Red Dot | Red Dot (higher tiers n/r) | n/r | n/r | 2027, ex VAT: €250 early, €350 regular, €470 latecomer; **mandatory Winner Package from €2,200** on winning | Registration 25 Jan – 14 May 2027; results July 2027 | S (raw text) for fees |
| European Design Awards | Design Federation OÜ, Tallinn | Bronze; Silver; Gold | Websites: usability, technical quality, design quality, creativity, relevance | Design writers, editors, critics, academics; no country majority | n/r (rules mention a €50 administration fee) | Dates retrieved are 2026 cycle (to 13 Feb 2026); 2027 n/r | S |

Awwwards honours beyond the main tiers (Mobile Excellence, annual awards
categories) were not verifiable: the annual-awards page returned only
navigation and `about-us` returned HTTP 503.

## 3. Judging, reverse-engineered

### 3.1 Four different judging architectures

The bodies do not run variants of one process. They run four structurally
different ones, and a "win" means a different thing in each.

1. **Weighted numeric rubric with public per-juror scores** — Awwwards,
   CSSDA. A site receives a mean of juror scores on named criteria and
   crosses a threshold. Thresholds are partly relative (Awwwards SOTD is
   "the sites scored the highest"; CSSDA's 8.10 "varies").
2. **Binary peer vote with a supermajority** — FWA (80% yes after ≥ 10
   judgements). No criteria; a single holistic question.
3. **Tiered academy/jury ballot with capped tiers** — Webby, Lovie, D&AD,
   ADCE, Communication Arts, Red Dot. Annual, category-based, scores
   private. Webby and Lovie cap honours as a share of entries (≤ 20%, ≤ 30%),
   so the lower tiers are explicitly relative to the entry pool.
4. **Editorial curation without submission-based judging** — Behance,
   SiteInspire. Not verified here.

### 3.2 Explicit criteria compared

| Construct | Awwwards | CSSDA | Webby | Lovie | D&AD (DXD) | Eur. Design Awards | FWA | CA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Visual design / design quality | Design 40% | UI | Visual Design | Visual design | within "executed" | Design quality | – | – |
| Usability / navigation | Usability 30% | UX | Structure and Navigation; Functionality | Structure and navigation; Functionality | "ease of use" in category text | Usability | – | – |
| Creativity / idea / innovation | Creativity 20% | Innovation | Innovation | – | Idea inspiring | Creativity | – | – |
| Content | Content 10% | – | Content | Content | – | – | – | – |
| Interactivity | – | – | Interactivity | Interactivity | – | – | – | – |
| Fitness for purpose / relevance | – | – | – | "goal of each site" | Fit for purpose | Relevance | – | – |
| Technical quality | Dev jury only, after SOTD | – | Functionality | Functionality | – | Technical quality | – | – |
| Accessibility | Dev jury sub-score only | – | not a criterion (a separate accessibility category exists, S\*) | – | named in 6101 text; 6103 "Inclusive" subcategory | – | – | – |
| Holistic judgement | weighted sum | mean | Overall Experience | Overall experience | – | – | yes/no | in/out |

**Consensus (S):** every body that publishes criteria names visual/design
quality, some form of usability, and — except Lovie — some form of
creativity or innovation.

**Disagreement (S):**

- Only Awwwards publishes numeric weights. Lovie states the opposite
  position: weights vary with the site's goal. D&AD publishes an *order*,
  and reverses its usual idea-first order for digital experience work.
- Content is weighted 10% at Awwwards, is absent at CSSDA and European
  Design Awards, and is a full criterion at Webby/Lovie.
- Fitness for purpose is explicit only at D&AD, European Design Awards and
  (as varying weights) Lovie. Awwwards and CSSDA rubrics have no term for
  whether the site serves its purpose.
- Accessibility is in no primary rubric. At Awwwards it appears only in the
  developer jury that scores sites *after* they have already won Site of the
  Day, so it cannot affect that award.
- FWA and Communication Arts publish no criteria at all; the jury's
  standard is whatever previous winners (FWA) or six named jurors (CA)
  hold.

### 3.3 Implicit criteria (inferred; hypotheses, not findings)

- **Being judged as a peer artefact.** Awwwards main-jury applicants must
  have won a Site of the Day; FWA's panel is "previous winners"; Webby
  Associates include former winners and nominees. Winners select future
  winners. This is a mechanism by which a house style can persist
  (HY-VE-VX-2026-A003).
- **First-session impact.** FWA's organiser tells judges that a yes or no
  "needs the site itself explored"; the site's public settings include a
  key named `judge_quick_vote_secs` (value 6) and a "speed" message
  template to judges. That such a reminder exists suggests fast,
  first-glance voting occurs (the meaning of the key is inferred from its
  name). Whether it changes outcomes is unknown.
- **Motion and technical spectacle.** One Awwwards SOTD page showed
  developer sub-scores of 9.20 for animations and 6.00 for accessibility
  (EV A005). One site is an anecdote; see HY A001 for the test.
- **Entry presentation.** Annual competitions accept demo films (D&AD, CA).
  Where a film is the judged artefact, production of the case film is a
  judged variable. Not quantified here.

### 3.4 A property of the FWA rule (computed)

The live-judging feed showed winners overwhelmingly awarded at exactly the
quorum (15 of 23 at 10 judgements; others at 11, 12, 15, 20 and 30, all
with 80–100% yes; the golden ticket had 2), while not-awarded projects had
50–90 judgements.
This is consistent with the 80% test being applied after every judgement
from the tenth onward (inferred, not stated by FWA).

Under that reading the rule is a sequential test. An exact calculation
(binomial model, no abstentions, independent judges; script kept in team
scratch, not committed) gives the probability of an award for a project
whose true "yes" share among judges is *p*:

| True yes share *p* | Fixed 10 votes, ≥ 8 yes | Sequential, checked from vote 10 to 60 |
| --- | --- | --- |
| 0.60 | 0.167 | 0.195 |
| 0.70 | 0.383 | 0.487 |
| 0.75 | 0.526 | 0.690 |
| 0.80 | 0.678 | 0.875 |

Two consequences, both model-based (grade H until vote orderings are
available): a project that 70% of the panel would approve has roughly even
odds; and which ten judges happen to vote first matters. A win is evidence
of broad peer approval, not of unanimity, and a loss at 70–75% approval is
common under the rule.

### 3.5 Public score availability

| Body | What is public | Usable for corpus work? |
| --- | --- | --- |
| Awwwards | Per-juror, per-criterion scores and developer sub-scores on SOTD pages (one page checked) | Yes, for winners only. Non-winning scores are not public, so score variance is range-restricted. |
| CSSDA | Per-judge UI/UX/INN on site pages (one page checked) | Yes, for listed sites; host was intermittently unreachable. |
| FWA | Yes/no/abstain counts and percentage for judged projects incl. not-awarded ones in the live feed; FWAi score when opted in | Yes — the only source found with **loser** data. Feed is a rolling window. |
| Webby, Lovie, D&AD, ADCE, CA, Red Dot, EDA | Outcome tier only | Tier only. |

## 4. Bias analysis

### 4.1 Pay-to-enter and self-selection (S)

Every award with a retrieved price charges to enter: Awwwards $65, FWA £99,
CA $100, D&AD DXD £217–£310 ex VAT, Red Dot €250–€470 plus a mandatory
package from €2,200 on winning, Lovie €415–€505, Webby $525–$595 (general
single). CSSDA and ADCE fees were not retrieved. The population of
"award-winning sites" is therefore drawn from sites whose owners chose to
pay, and for annual competitions from owners willing to pay several hundred
units per category.

Consequences for the corpus:

- A professional control with "no award found" (cohort P) may simply never
  have been entered. Award status measures *entered and selected*, not
  *selected from all sites*.
- Entrants who benefit commercially from awards (agencies, studios,
  freelancers selling web design) have the strongest reason to enter. ICoD
  makes the same point about companies treating fees as marketing spend
  (EV A027). The share of agency self-promotion and client showcase sites
  among winners was not measured here (HY A003).
- D&AD requires client-commissioned, commercially released work; ADCE
  requires prior entry in a national competition. These rules exclude
  self-initiated work and anything outside the club circuit.

### 4.2 Relative thresholds and capped tiers (S)

Webby honours "up to 20%" of entries, Lovie shortlists "no more than 30%".
Awwwards SOTD is the day's highest; CSSDA's WOTD bar moves with the field.
Lower tiers therefore encode rank within that body's pool in that period,
not an absolute standard. In the FWA live feed, of 102 closed projects 23
were winners (22 by jury vote, 1 golden ticket) and 79 were not awarded
(EV A014): roughly one in five paid entries in that window won, though the
window is short and rolling.

### 4.3 Survivorship and version drift

Communication Arts requires entries to stay live for three months after the
deadline and Webby "through mid 2027" — implying that sites are not
expected to persist beyond the judging cycle. The site captured later may
not be the judged work (protocol §5). No measurement of winner link-rot was
made here; a third-party claim that many winners are dead within a year is
uncited opinion (EV A031).

### 4.4 Jury composition (S, small samples)

- Awwwards: the first page of the 2026 jury listing showed 12 jurors, 7 of
  them in the United States; four further pages were not read. Not a
  measure of the full jury.
- ADCE: jurors are chosen by member clubs; European by construction.
- European Design Awards: critics and editors rather than practitioners,
  with a rule against any national majority — the only body found that
  deliberately avoids practitioner peer judging.
- FWA live feed, first-credited country of 181 submissions: United States
  36, Japan 16, Italy 12, United Kingdom 12, France 12, Germany 9 (derived
  counts; EV A014). Entrants, not jurors.

### 4.5 Jury preference versus audience outcomes

- **Webby 2000 data (S, peer-reviewed-style conference paper with a Webby
  co-author):** across nearly 3,000 sites rated on six criteria, content
  was the best predictor of the judges' overall score and visual design the
  worst. Sites in the top 10% of People's Voice votes had *lower* judge
  ratings for visual design than the bottom 10% (t(22) = 2.46, p < .05)
  (EV A022). This is 26 years old, predates the modern web, and compares
  vote counts (popularity-confounded) with ratings.
- **Advertising (S, different domain):** the IPA page for Peter Field's
  report states that creatively awarded campaigns are now "no more
  effective than non-awarded campaigns", from almost 600 case studies
  1996–2018 (EV A029). It concerns advertising effectiveness awards data,
  not websites, and comes from a trade body.
- **Web awards and commercial outcomes:** no study was found. Practitioner
  articles asserting that award sites convert worse cite no data (EV A031).
  This is an evidence gap, not a negative finding.

### 4.6 Counter-evidence: accessibility, performance, usability

| Source | Claim | Quality |
| --- | --- | --- |
| MIDI 2024 conference paper (abstract only) | Heuristic analysis, eye-tracking and surveys on Awwwards winners found "a significant imbalance between aesthetic innovation and practical functionality" | S, abstract only; no sample size, authors or numbers retrieved |
| Awwwards' own developer jury, one SOTD page | Animations 9.20, accessibility 6.00, WPO 7.60 | S, n = 1; cited by a third-party article that picked it to make this point |
| A. Roselli, 2016 blog (a former web-awards judge) | Industry awards reward appearance; judging once used printed screenshots; no one tests assistive technology | S, opinion |
| E. Bailey review of Awwwards 2020 nominees (via agency blog) | Missing focus styles, contrast failures, keyboard traps | S\*, primary thread not found |
| Awwwards juror blog (H. Tran, 2026) | Says ignored accessibility, slow first load and jank lose points; developer jury rewards accessibility and performance | S, self-reported juror, single voice — counter-evidence *to the critics* |
| D&AD 2027 entry kit | 6101 text names accessibility; 6103 is an "Inclusive" subcategory | S — shows at least one body rewards inclusion explicitly |

Balance: the criticism is consistent and plausible, but the quantitative
basis found is thin (one abstract, one page, opinion pieces). No retrieved
study audits a defined sample of award winners against WCAG or Core Web
Vitals with matched controls. Teams B/C/G can test this directly on the
pilot corpus; until then "award sites are inaccessible/slow" is a
hypothesis with supportive anecdotes.

### 4.7 Critiques of the award economy (S)

- ICoD editorial (2020): some schemes charge registration fees and then
  large "benefits package" fees to winners; fees "often come as a surprise".
  The Red Dot page retrieved here is explicit about its mandatory package,
  so the cost is disclosed there, but the structure matches.
- AIGA Eye on Design (2016) and It's Nice That (2025): practitioners split
  between awards as a business investment and awards as rewarding those who
  can afford entry; one notes award value for UK visa applications.
- Third-party fee figures were often wrong against primary pages (for
  example an agency article gives Red Dot entry as €450–€890 against the
  €250–€470 retrieved; a competitor index gives CSSDA WOTD as 8.00 against
  8.10 on a CSSDA page). Secondary sources on fees and thresholds should
  not be used.

## 5. Historic change (sourced only)

- **Webby criteria:** the 2001 paper records six criteria for the 2000
  awards (content, structure & navigation, visual design, functionality,
  interactivity, overall experience). The current page lists seven, adding
  Innovation. Lovie's current list still has the original six. (S, both
  ends retrieved.)
- **FWA mechanism:** FWA's own text says the founder was once the sole
  judge ("1,516 submissions in a single month at the peak"); the archive of
  2000–2026 awards is described as including "jury scores"; the current
  site (judging records "from November 2026 onward") uses a yes/no vote and
  an AI first-pass critic. So FWA has moved single judge → scored jury →
  binary supermajority within its lifetime, and an award from each era
  rests on a different process. (S for the description; the intermediate
  scoring scheme was not retrieved.)
- **D&AD:** the 2027 kit records two changes for this cycle: four pricing
  tiers "instead of the usual three", and an optional context film in
  selected Design categories. It also states that Digital Experience
  Design prioritises execution over idea, but earlier kits were not
  retrieved, so whether that ordering is new is not established.
- **Visual fashions among winners** (Flash era, WebGL, scroll-driven
  narrative and so on): nothing sourced was retrieved. This is left open
  and is better answered from the corpus by year than from commentary.

## 6. Hypotheses

**HY-VE-VX-2026-A001 — Rubric usability terms do not protect accessibility.**
Statement: among Awwwards Site of the Day winners, developer-jury
accessibility sub-scores are systematically lower than animation sub-scores
and lower than the main-jury usability score.
Alternatives: the two juries use different scales; accessibility is scored
harshly by a stricter jury; the one page seen is atypical.
Falsification: sample ≥ 100 SOTD pages across ≥ 12 months; if median
(animations − accessibility) ≤ 0, or independent axe-core/keyboard audits
of the same sites are no worse than matched P/C controls, the hypothesis is
contradicted.
Status: untested (n = 1 observation). Evidence: EV A002, A005, A023, A025.

**HY-VE-VX-2026-A002 — Jury choice and public choice diverge on visual
design.**
Statement: in Webby website categories, the Academy winner and the People's
Voice winner differ in most categories, and the Academy's choices score
higher on visual-design features than the public's.
Alternatives: People's Voice reflects audience size and mobilisation, not
preference; both choose from the same five nominees, limiting divergence.
Falsification: compile winner vs People's Voice pairs for website
categories over ≥ 3 years; if they coincide in > 50% of categories the
first clause fails; blind pairwise rating of the non-coinciding pairs tests
the second.
Status: untested for the modern web; supported in 2000 data. Evidence:
EV A009, A022.

**HY-VE-VX-2026-A003 — Winner pools are dominated by sites whose owners
sell design.**
Statement: a majority of Awwwards/CSSDA/FWA winners are agency, studio or
freelancer portfolio sites or agency-submitted client showcases, so
"features of winners" are confounded with entrant type and purpose.
Alternatives: entrant type is balanced; purpose mix mirrors the wider
professional web.
Falsification: code purpose and submitter type for a random sample of ≥ 200
winners; if portfolio/self-promotion plus campaign/microsite purposes are
< 50%, contradicted. Compare with the FWA not-awarded pool to separate
entry bias from jury bias.
Status: untested. Evidence: EV A004, A014, A027.

**HY-VE-VX-2026-A004 — FWA's sequential threshold awards projects with
substantially sub-80% panel approval.**
Statement: because the 80% test is applied from the tenth judgement onward,
projects with true panel approval near 70% win about half the time.
Alternatives: the check is not sequential; judges are not exchangeable
(early voters differ from late voters); abstentions are informative.
Falsification: if FWA documents a fixed-panel rule, or if vote trajectories
for not-awarded projects never exceeded 80% at any point after vote 10 in
cases with final approval ≥ 70%, contradicted.
Status: supported by model only (section 3.4); mechanism inferred.
Evidence: EV A013, A014.

**HY-VE-VX-2026-A005 — Cross-body agreement on the same site is modest.**
Statement: for sites listed by both Awwwards and CSSDA with public scores,
rank correlation of overall scores is below 0.5.
Alternatives: both pools are range-restricted (winners only), which
deflates correlation regardless of true agreement.
Falsification: ≥ 50 overlapping sites; Spearman ρ ≥ 0.5 with interval
excluding lower values contradicts; report alongside a range-restriction
note.
Status: untested. Evidence: EV A002, A005, A007.

**HY-VE-VX-2026-A006 — An AI first-pass score does not separate jury
winners from non-winners among publicly scored FWA entries.**
Statement: published FWAi scores of winners and not-awarded projects
overlap almost entirely.
Alternatives: publication is opt-in, so low scores are hidden; the AI and
jury target different things by design (FWA says the score "does not decide
the award").
Falsification: with ≥ 30 winners and ≥ 30 not-awarded projects with
published scores, Cliff's delta ≥ 0.33 with a bootstrap interval excluding
0 contradicts.
Status: weakly supported, tiny sample: winners n = 4, median 84;
not-awarded n = 13, median 84; Cliff's delta 0.17. Evidence: EV A014.
Relevance: a direct external caution for this programme's own AI critics.

**HY-VE-VX-2026-A007 — Published criteria under-determine outcomes.**
Statement: bodies with no published criteria (FWA, CA) and bodies with
weighted rubrics (Awwwards) select overlapping sets of sites at similar
rates, implying holistic peer taste rather than the rubric drives results.
Alternatives: overlap is produced by the same agencies entering everything.
Falsification: among FWA winners, the share also holding Awwwards SOTD is
no higher than among FWA not-awarded projects.
Status: untested. Evidence: EV A001, A013, A017.

## 7. Evidence records

All sources retrieved 2026-12-19. "Tool" = fetched and summarised by the
fetch tool; "raw" = raw HTML/PDF/JSON text read directly.

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-A001 | Awwwards criteria and weights: Design 40, Usability 30, Creativity 20, Content 10 | https://www.awwwards.com/about-evaluation/ ; confirmed on https://www.awwwards.com/sites/lacoste-polo-factory | S | tool, two pages | none material |
| EV-VE-VX-2026-A002 | Awwwards mechanics: ≥ 18 jurors, 5 days, 3 outliers dropped, HM ≥ 6.5, Developer Award > 7, top 8 monthly re-review, only validated Professional votes count | https://www.awwwards.com/about-evaluation/ | S | tool | SOTD has no numeric cutoff |
| EV-VE-VX-2026-A003 | Awwwards fee "65 $ / 1 website"; "165 $ / 1 year" with User Pro; plan discounts 10/30/50%; no refunds on submissions | https://www.awwwards.com/submit/ ; https://www.awwwards.com/faqs/ | S | tool | currency symbol only |
| EV-VE-VX-2026-A004 | Awwwards jury entry: main jury needs ≥ 1 SOTD; Young Jury ≤ 25; templates not accepted; SOTD possible up to 3 months after approval; FAQ says HM needs jury and user scores ≥ 6.5 | https://www.awwwards.com/faqs/ | S | tool | FAQ and evaluation page differ on the user-score condition |
| EV-VE-VX-2026-A005 | One SOTD (21 Jul 2026) scored 7.49; Design 7.56, Usability 7.09, Creativity 8.13, Content 7.13; developer 7.31 with Animations 9.20, Accessibility 6.00, WPO 7.60; 18 design and 5 developer jurors with individual scores | https://www.awwwards.com/sites/lacoste-polo-factory | S | tool; sub-scores match a third-party quotation (EV A025) | n = 1; site chosen because a critic cited it |
| EV-VE-VX-2026-A006 | First page of Awwwards 2026 jury list: 12 jurors, 7 in the United States; 5 pages total | https://www.awwwards.com/jury/ | S | tool | partial listing |
| EV-VE-VX-2026-A007 | CSSDA criteria UI/UX/Innovation; per-judge public scores (13 judges on the page); WOTD average above 8.10, variable; Kudos above 6; public awards need 20 votes; 96 h | https://www.cssdesignawards.com/sites/tag-heuer-x-mario-kart/42870/ | S | tool, one site page incl. its FAQ block | official judging/submit/FAQ pages unreachable; fee unknown |
| EV-VE-VX-2026-A008 | Webby website criteria: seven named, no weights | https://www.webbyawards.com/judging-criteria/ | S | tool | – |
| EV-VE-VX-2026-A009 | Webby process: two tiers; ≤ 5 nominees; ≤ 20% honorees; recusal; KPMG consulting; People's Voice by public vote among nominees with fraud monitoring | https://www.webbyawards.com/judging-process/ ; https://www.webbyawards.com/faq/ | S | tool | scoring arithmetic not published |
| EV-VE-VX-2026-A010 | Webby 31st fees and dates (table in RR-0A02) | https://www.webbyawards.com/eligibility-and-guidelines/ | S; final/extended dates S\* | tool; dates from search summary | fee type per website category unconfirmed |
| EV-VE-VX-2026-A011 | Webby scale: "nearly 13,000 entries", 70 countries, "more than 3.6 million" People's Voice votes (2024) | Webby press release (30th call for entries) on webbyawards.com | S | tool | organiser's own figures |
| EV-VE-VX-2026-A012 | Lovie criteria, variable weights statement, tiers, ≤ 30% shortlist, score normalisation, 2026 fees and grace deadline | https://www.lovieawards.com/enter/criteria/ ; /enter/judging-process/ ; /datesandfees/ | S | tool | fee column labels interpreted |
| EV-VE-VX-2026-A013 | FWA rules: £99 non-refundable; FWAi first-pass AI critic without a vote; 80% yes after ≥ 10 judgements in 21 days; golden ticket; jury of previous winners; five categories | https://thefwa.com/api/settings (page bodies for /about, /terms), https://thefwa.com/how-it-works.js, https://thefwa.com/api/judging, https://thefwa.com/api/categories | S | raw: the public JSON and script the site's own pages load | organiser's description of itself |
| EV-VE-VX-2026-A014 | FWA live feed snapshot: 181 projects submitted 2026-11-03 to 2026-12-19; 79 live, 79 not awarded, 23 winners (22 jury, 1 golden ticket); winner judgement counts 10 ×15, 11 ×2, 12 ×2, 15, 20, 30, and 2 for the golden ticket; not-awarded 50–90 judgements; 161 Website; published FWAi scores n = 32; country counts as in §4.4 | https://thefwa.com/api/judging | S (derived counts computed here) | raw JSON, counted with a short script | rolling window; snapshot not committed (third-party data); single time point |
| EV-VE-VX-2026-A015 | D&AD 2027: ordered criteria; DXD execution over idea; DXD fees £217/£248/£279/£310 ex VAT; 6101 includes websites; pencil levels; juries ≈ 7; dates; eligibility 1 Jan 2026 – 21 Apr 2027; client-commissioned work; 30% small-entity discount | https://media.dandad.org/documents/Entry_Kit_2027_ENG_1512.pdf (raw) ; dandad.org awards, FAQs, pencils, judging pages (tool) | S | raw PDF text for criteria and fees | judging rounds not retrieved |
| EV-VE-VX-2026-A016 | ADCE: eligibility via national competitions (2025–2026 cycle); 2026 deadline 2 Oct 2026; tiers; Interactive & Mobile includes Websites and UX/UI Design; 8 jurors listed | https://adceurope.org/awards/ ; /rules/ ; /disciplines/ ; /jury/ | S | tool | fees, criteria not published there |
| EV-VE-VX-2026-A017 | CA Interactive 2027: fees, deadline 9 Oct 2026, late to 23 Oct 2026, six jurors, in/out majority voting, no eligibility period, non-refundable | https://www.commarts.com/competition/2027-interactive ; https://www.commarts.com/content/files/competitions/IA2027_Categories.pdf | S | raw HTML and PDF | no criteria published |
| EV-VE-VX-2026-A018 | Red Dot BCD 2027 fees €250/€350/€470 ex VAT; mandatory Winner Package from €2,200; dates | https://www.red-dot.org/bcd/dates-fees | S | raw HTML | criteria/jury not retrieved |
| EV-VE-VX-2026-A019 | European Design Awards: organiser, eligibility, website criteria, critic jury, tiers; 2026-cycle dates | https://europeandesign.org/rules/ | S | tool (curl failed) | fee amount absent; dates are last cycle |
| EV-VE-VX-2026-A020 | Behance features are chosen by an internal curatorial team on quality | search summaries of help.behance.net and Behance blog | S\* | search only; primary pages HTTP 403 | lead only |
| EV-VE-VX-2026-A021 | SiteInspire does not publish criteria or reviewers | search summary of gappsy.com | S\* | search only; siteinspire.com HTTP 429 ×3 | lead only |
| EV-VE-VX-2026-A022 | Webby 2000: content best and visual design worst predictor of overall rating; top-10% People's Voice sites rated lower on visual design (t(22) = 2.46, p < .05) | Sinha, Hearst, Ivory, Draisin, "Content or Graphics?", https://bailando.berkeley.edu/papers/hfw01.pdf | S | raw PDF | 2000 data; co-author from the awards body; correlational |
| EV-VE-VX-2026-A023 | Mixed-method study of Awwwards winners reports an imbalance between aesthetic innovation and functionality | MIDI 2024 conference PDF (URL in §9 note) | S | raw PDF | abstract only; no authors, n or statistics |
| EV-VE-VX-2026-A024 | Practitioner critique that awards reward appearance over performance and accessibility | https://adrianroselli.com/2016/06/we-reward-the-wrong-things.html | S | raw HTML | opinion |
| EV-VE-VX-2026-A025 | Third-party article quoting Awwwards developer sub-scores to argue accessibility is the weak spot | https://radar.zurb.com/article/your-award-winning-site-might-be-locking-people-out | S | raw HTML | two cherry-picked sites; vendor publication |
| EV-VE-VX-2026-A026 | Accessibility review of Awwwards 2020 nominees found missing focus styles, contrast failures, keyboard traps | search summary of cargocreative.co.uk (page 404) | S\* | search only | lead only |
| EV-VE-VX-2026-A027 | ICoD editorial on award ethics: registration plus winner "benefits package" fees; pay-to-play exclusion | https://www.theicod.org/resources/news-archive/the-complicated-ethics-of-design-awards | S | tool | editorial; names no schemes |
| EV-VE-VX-2026-A028 | Practitioner views for and against entering awards | https://eyeondesign.aiga.org/are-design-awards-worth-entering/ ; https://www.itsnicethat.com/articles/pov-are-design-awards-an-old-school-industry-system-creative-industry-160725 | S | tool | opinion; small numbers of voices |
| EV-VE-VX-2026-A029 | Creatively awarded ad campaigns "no more effective than non-awarded campaigns"; almost 600 cases 1996–2018 | https://ipa.co.uk/knowledge/publications-reports/the-crisis-in-creative-effectiveness | S | tool, publisher's summary page | advertising, not web; report itself not read |
| EV-VE-VX-2026-A030 | A self-described Awwwards juror says heavy bundles, jank and ignored accessibility lose points | https://www.hontran.dev/blog/awwwards-judging-criteria | S | tool | one self-reported juror; promotional blog |
| EV-VE-VX-2026-A031 | Agency article asserting awards do not track business results; its fee figures disagree with primary pages | https://www.wearetenet.com/thoughts/design-awards-vs-real-ux-results | S | tool | vendor opinion; used only as an example of unreliable secondary data |
| EV-VE-VX-2026-A032 | Awwwards organiser "Awwwards Online SL", Spain; first award 2009 | https://en.wikipedia.org/wiki/Awwwards | S | tool | tertiary source |
| EV-VE-VX-2026-A033 | Awwwards SOTD listing gives site, date, developer and filters by award, category, tag, technology, country, font, colour | https://www.awwwards.com/websites/sites_of_the_day/ | S | tool | no year filter seen |

Counts: 33 evidence records; 29 graded S (primary source opened), 3 graded
S\* (search summary only: A020, A021, A026), and A010 mixed. No R-grade
items are relied on.

## 8. Findings in brief

1. Awards are not one construct. Weighted rubrics, binary peer votes,
   capped academy ballots and editorial curation coexist; tiers are
   non-equivalent and several are relative to the entry pool. (S)
2. Awwwards is the only body with published numeric weights, and its 40%
   design / 20% creativity weighting is not shared by any other body. Using
   it as "the" definition of excellence would be a design choice. (S)
3. Accessibility and performance sit outside every primary rubric
   retrieved; D&AD's 6101/6103 text is the exception. (S)
4. Every priced award is pay-to-enter and self-selected; some add
   post-win costs. Winner pools cannot be read as a sample of the web. (S)
5. Loser data exists in one place (FWA live feed), which makes a
   within-pool winner vs non-winner comparison possible without the
   entry-bias confound. (S)
6. The only quantitative jury-vs-public evidence found is from 2000 and
   points away from visual design as the public's priority. No modern
   study linking web awards to audience or commercial outcomes was found.
   (S / gap)
7. Critiques that winners are inaccessible or slow are widespread but rest
   on thin quantitative evidence in what was retrievable. (S / H)

## 9. Unreachable-source and failure log

| Source | Attempt | Result |
| --- | --- | --- |
| https://www.cssdesignawards.com/judging , /submit , /about , /faq , /submit-website | curl; fetch tool | HTTP 502 (curl); empty body (tool). Only individual site pages returned content. Fee and official rules not retrieved. |
| https://www.siteinspire.com/about , /submit | curl ×2, fetch tool ×2 | HTTP 429 each time. Not retried further. |
| https://www.behance.net/galleries ; https://help.behance.net/hc/en-us/articles/204483974 ; Behance blog on medium.com | curl; fetch tool | HTTP 403. |
| https://www.awwwards.com/about-us/ | fetch tool | HTTP 503. |
| https://www.awwwards.com/annual-awards/ | fetch tool | Navigation only; categories and rules not present. |
| https://legacy.thefwa.com/ | fetch tool | Title only; archive contents and historic scoring not verified. |
| https://thefwa.com/about/ (trailing slash), https://www.dandad.org/en/d-ad-awards-judging-criteria/ , https://www.dandad.org/awards/professional/ , https://www.webbyawards.com/entry-fees-deadlines/ , /entry-fees/ , /eligibility-guidelines-fees/ , https://www.lovieawards.com/judging-criteria/ , https://www.red-dot.org/brands-communication-design , /brands-communication-design/about | fetch tool / curl | HTTP 404 (guessed URLs; correct pages found afterwards except Red Dot criteria). |
| https://www.commarts.com/competition/2027-interactive | fetch tool | HTTP 503; curl then succeeded. |
| https://europeandesign.org/ , /rules/ | curl | connection failed (000); fetch tool then succeeded for /rules/. |
| https://media.dandad.org/documents/Entry_Kit_2027_EN.pdf , Entry_Kit_2026_EN.pdf | curl | 404 (guessed names); correct 2027 file found via page links. 2026 kit not retrieved, so no year-on-year comparison. |
| https://www.cargocreative.co.uk/?p=3996 | fetch tool | HTTP 404; only the search summary is available. |
| MIDI 2024 paper | curl | PDF contains the abstract only. |
| Webby final / extended deadline dates | — | Seen only in a search summary of an IADAS page; webbyawards.com pages say "final entry deadline today" without a date. |
| web.archive.org | not attempted | Brief reports earlier timeouts; no historical page versions were checked. |

MIDI 2024 PDF URL:
`https://midi2024.opi.org.pl/wp-content/uploads/2024/12/D1-11-Balancing-Beauty-and-Usability-A-Comprehensive-Evaluation-of-Awwwards-Winning-Websites.pdf`

Failed or abandoned lines of enquiry: jury commentary published by the
bodies themselves (none found beyond FWA's organiser notes); creator
case-study interviews (not pursued for lack of time — Codrops and FWA
editorial are the leads); historic visual fashions (nothing sourced);
any academic audit of winners' accessibility with controls (none found).

## 10. Open questions

1. CSSDA's fee, organiser, eligibility and whether its judge overall is a
   plain mean.
2. Awwwards: how the user vote combines with the jury score (two pages
   disagree), annual-award categories, and the Mobile Excellence rule.
3. D&AD, ADCE, Red Dot: number of rounds and vote thresholds.
4. Whether FWA applies its threshold after every judgement, and how judges
   are ordered or notified.
5. Modern replication of the Webby jury-vs-People's-Voice comparison.
6. Any dataset linking a site's award to traffic, enquiries or conversion.
7. Behance and SiteInspire curation rules from primary pages.
8. Rates: entries, shortlist and win counts per body per year (only
   Webby's entry count and FWA's rolling window were found).
