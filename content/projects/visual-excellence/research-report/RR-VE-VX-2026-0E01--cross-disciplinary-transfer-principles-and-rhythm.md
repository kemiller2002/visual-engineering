---
id: RR-VE-VX-2026-0E01
title: Cross-disciplinary transfer principles and a rhythm model for scroll-based pages
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team E)
purposes: [verify, apply]
audiences: [researcher, practitioner]
---

# Cross-disciplinary transfer principles and a rhythm model for scroll-based pages

## Executive summary

This report states seventeen candidate principles transferred from film
editing, music, architecture, exhibition design, editorial design, theatre,
game environment art, photography and industrial design to web pages, and an
operational model of pacing ("rhythm") for scroll-based pages.

What is and is not established:

- **No transfer claim in this report is verified.** Every statement of the
  form "doing X on a web page produces effect Y" is grade **H**. The source
  disciplines supply mechanisms and vocabulary; none of the retrieved sources
  tested the mechanism on web pages.
- Several source-domain claims are themselves contested, and the report
  records that: Murch's percentages are an editor's illustrative weighting,
  not measurements (EV-E001); the 1/f shot-length finding has a published
  methodological critic (EV-E002); the Kaplan preference matrix was judged
  not to have "generated reproducible results" by a meta-analyst (EV-E008);
  Berlyne's arousal account is described as mixed (EV-E005); the peak–end
  rule weakens for long, multidimensional episodes (EV-E011); the empirical
  status of prospect–refuge could not be retrieved at all (EV-E007, U).
- The rhythm model is a **design choice** (D) with a worked computation on
  **synthetic** sequences (V for the arithmetic only). It shows one concrete
  measurement limit: with the protocol's 12 000 px capture cap, a desktop
  page yields about 13 viewport bands, so lag-1 autocorrelation has an
  approximate standard error of 0.28 and cannot distinguish most pages.

Relationship to existing repository work: `composition-science` already
frames architecture as a foundation for composition (layers for navigation,
emotional design, movement and scale) and `product-genome` frames industrial
design in layers including material logic and time. This report does not
re-derive those. It adds (a) per-principle falsifying tests, (b) explicit
counter-evidence for the source theories, and (c) a sequence model across a
scroll, which those documents do not contain.

## 1. Method and limits

- Sources were retrieved on 2026-12-19 through web search and page fetch.
  Most are **search-result summaries or abstracts**, not full texts. Each
  evidence record states which. Items known only from model background
  knowledge are graded **R** and are leads only.
- A "principle" here is a tuple: problem, intended effect, mechanism,
  conditions, counterexample, cost, accessibility and responsive
  implications, failure modes, an original abstract application, and a
  falsifying test. A principle with no falsifying test was not admitted.
- Applications are described in words and ASCII. None depicts or is derived
  from a specific site.
- All "falsifying tests" that mention perception, recall, emotion or
  preference require human participants, which this programme has not
  recruited. They are designs, not results.

## 2. Evidence records

Retrieval date for all S records: 2026-12-19.

| ID | Claim | Source | Grade | Method / limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-E001 | Murch ranks six criteria for a cut: emotion 51 %, story 23 %, rhythm 10 %, eye-trace 7 %, 2-D plane 5 %, 3-D space 4 %; higher items should not be sacrificed for lower ones. | https://www.studiobinder.com/blog/walter-murch-rule-of-six/ ; https://nofilmschool.com/2018/08/editing-eye-trace-mind-rule-six-incorrect | S (secondary) | Search summaries of practitioner blogs restating *In the Blink of an Eye*; the book was not retrieved. Percentages are Murch's illustrative weighting, not measured. One commentary argues eye-trace matters more in fast non-narrative video. |
| EV-VE-VX-2026-E002 | Shot lengths in 150 Hollywood films (1935–2005) increasingly approach a 1/f pattern, which the authors relate to fluctuations of attention. | https://www.psychologicalscience.org/journals/psychological-science/0956797610361679/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3485803 | S (abstract level) | Cutting, DeLong & Nothelfer, *Psychological Science* 21 (2010). Counter-evidence: Barry Salt (https://cinemetrics.uchicago.edu/article/590235ff-85aa-4714-9553-71d4c44fd61c) disputes the postulated link between attention processes and shot length. Correlational; film, not web. |
| EV-VE-VX-2026-E003 | Viewers miss a substantial share of continuity cuts ("edit blindness"): about a quarter of within-scene cuts, about a third when the cut coincides with sudden motion; continuity is explained by attention cues that carry gaze across the cut. | https://doi.org/10.16910/jemr.2.2.6 ; https://ualresearchonline.arts.ac.uk/id/eprint/21187/ | S (search summary of abstract) | Smith & Henderson 2008; Smith 2012 (*Projections* 6(1)). A 2016 follow-up reportedly found edit blindness largely disappeared without audio — the effect is not purely visual. Film viewing, passive; scroll is self-paced. |
| EV-VE-VX-2026-E004 | Huron's ITPRA theory: expectation-related responses arise from five systems (imagination, tension, prediction, reaction, appraisal); accurate prediction is rewarded. | https://mitpressbookstore.mit.edu/book/9780262582780 | S (publisher/library summaries) | Book (MIT Press, 2006) not retrieved. Theory of musical expectation; generalisation to visual sequence is H. |
| EV-VE-VX-2026-E005 | The inverted-U relation between complexity and liking is contested: a review of 57 music-preference studies found 50 compatible with a (segmented) inverted-U; Marin et al. 2016 found inverted-U for beauty but a negative relation for pleasantness; a general review calls Berlyne's arousal theory "mixed at best". | https://researchers.westernsydney.edu.au/en/publications/back-to-the-inverted-u-for-music-preference-a-review-of-the-liter/ ; https://www.frontiersin.org/articles/10.3389/fnhum.2016.00536/full ; https://iep.utm.edu/empirical-aesthetics/ | S (search summaries) | Conflicting conclusions recorded as found. Outcome depends on which hedonic measure is used. |
| EV-VE-VX-2026-E006 | Cullen's "serial vision": a town is experienced by a walker as a sequence of revelations, analysed as an "existing view" and an "emerging view". | https://oars.uos.ac.uk/4769/ ; https://apollo-magazine.com/?p=1046914 | S (secondary) | *Townscape* (1961) not retrieved; definitions partly from low-quality secondary pages. Descriptive design theory; no measured effect retrieved. |
| EV-VE-VX-2026-E007 | Appleton (1975) proposed that landscape preference reflects prospect (opportunity to see) and refuge (safety). | https://en.wikipedia.org/wiki/Jay_Appleton | S (tertiary) for the definition; **U** for empirical status | Two searches for empirical reviews returned only unrelated "prospect theory" economics. The recollection that reviews of architectural studies report mixed support is **R**. |
| EV-VE-VX-2026-E008 | Kaplan preference matrix (coherence, complexity, legibility, mystery): Stamps's 2004 meta-analysis concluded "the postulated theory has not generated reproducible results"; other reviewers see modest positive relations, firmer for coherence and mystery. | https://journals.sagepub.com/doi/10.1177/0013916504264138 ; quoted via https://eprints.whiterose.ac.uk/99427/3/Van%20der%20Jagt_2014%29LUP%20Manuscript_final%20draft%20before%20publication.pdf | S (secondary quotation) | Landscape photographs, not interfaces. The quotation is reported second-hand. |
| EV-VE-VX-2026-E009 | Bitgood's attention–value model: attention proceeds capture → focus → engagement; "Value is defined in terms of behavioral economics: a ratio of benefit divided by costs"; visitors select components promising satisfaction for minimal time and effort; way-finding and learning compete for limited capacity. | https://www.aam-us.org/wp-content/uploads/2024/04/4EXHSP14Bitgood_ExhibitionDesignthatprovidesHighValues.pdf | S (primary text read) | *Exhibitionist*, Spring 2014; practitioner summary by the model's author, citing his own earlier work. Physical museums; walking cost differs from scroll cost. |
| EV-VE-VX-2026-E00A | "Museum fatigue": attention to exhibits declines through a visit; satiation from runs of similar objects is one proposed component; Bitgood reframes part of the decline as selective choice; the fatigue explanation is questioned because the decline appears in short visits. | https://en.wikipedia.org/wiki/Museum_fatigue | S (tertiary) | Wikipedia summary; primary papers not retrieved. |
| EV-VE-VX-2026-E00B | Theme-park "wienie/weenie": a large visual landmark that draws people toward a location; game-level analyses reuse the term for sequential landmarks. | https://touringplans.com/blog/disney-in-a-minute-what-is-a-wienie/ ; https://gamedeveloper.com/design/what-mario-learned-from-mickey-mouse---part-3-decision-making-and-weenies | S (low quality) | Fan and practitioner sources; the coinage attribution has no primary source in what was retrieved. No measured effect. |
| EV-VE-VX-2026-E00C | Jenkins (2004) treats game designers as "narrative architects"; spatial stories can evoke prior associations, stage enacted events, embed information in the mise-en-scène, or supply resources for emergent narratives. | https://web.mit.edu/~21fms/People/henry3/games&narrative.html (search result) | S (search summary) | Direct fetch failed (301 to a URL returning 404). Conceptual essay, not empirical. |
| EV-VE-VX-2026-E00D | Rams's principles as published by Vitsœ include: good design "is honest" — "It does not make a product more innovative, powerful or valuable than it really is"; and "is thorough down to the last detail" — "Nothing must be arbitrary or left to chance." | https://www.vitsoe.com/gb/about/good-design | S (primary publisher page fetched) | Normative practitioner statement, not evidence of effect. Wording varies between publishers ("consistent" vs "thorough"). |
| EV-VE-VX-2026-E00E | Valdez & Mehrabian 1994: saturation and brightness had the strongest, most consistent effects on emotional response; brightness mainly on pleasure, saturation mainly on arousal. Wilms & Oberfeld 2018 report similar primacy of saturation over hue. | https://pubmed.ncbi.nlm.nih.gov/7996122/ ; https://pubmed.ncbi.nlm.nih.gov/28612080/ | S (abstracts) | Colour patches, mostly Western student samples; context-free. |
| EV-VE-VX-2026-E00F | Keltner & Haidt 2003: prototypical awe involves perceived vastness and a need for accommodation; awe can be positive or negative. | https://pubmed.ncbi.nlm.nih.gov/29715721/ | S (abstract) | Conceptual prototype account. |
| EV-VE-VX-2026-E010 | Silvia's appraisal account of interest: things appraised as novel/complex **and** comprehensible (high coping potential) are found interesting. | https://pressbooks.pub/principalsofpsychf24/?p=104 | S (secondary textbook chapter) | Primary 2005 paper not retrieved. |
| EV-VE-VX-2026-E011 | Peak–end rule: a 2022 meta-analysis (174 effect sizes) reports strong support; boundary conditions exist — it predicts poorly for day-long or holiday-length multidimensional episodes. | https://ideas.repec.org/a/eee/jobhdp/v170y2022ics0749597822000334.html ; https://en.wikipedia.org/wiki/Peak%E2%80%93end_rule | S (search summaries) | Mostly short, one-dimensional lab experiences. Whether a page visit behaves like those is unknown. |
| EV-VE-VX-2026-E012 | Reinecke & Gajos 2014: 2.4 million ratings from about 40 000 people show visual-appeal preferences for colourfulness and complexity vary with country, gender and education. | https://kgajos.seas.harvard.edu/papers/reinecke14visual.pdf | S (abstract and search summary) | An age effect quoted by a secondary source was not confirmed against the paper and is not used. |
| EV-VE-VX-2026-E013 | Worked rhythm computation on four synthetic 12-band sequences (section 5.4). | Computed in this session; code in section 5.3 | V (arithmetic only) | Synthetic inputs chosen by the author; says nothing about real pages. |
| EV-VE-VX-2026-E014 | Retrieval failures: empirical reviews of prospect–refuge (two searches, no relevant result); Jenkins essay direct fetch (404 after redirect); AAM PDF unreadable by fetch tool (text recovered locally with `pdftotext`); Material Design 3 official motion token page not returned by search. | Session log | V | Recorded so absence is not read as non-existence. |

Recalled-only leads (**R**, not evidence): Bordwell on "intensified
continuity"; Meyer, *Emotion and Meaning in Music*; Lynch, *The Image of the
City* (paths, edges, districts, nodes, landmarks); Alexander et al., *A
Pattern Language* (e.g. intimacy gradient, entrance transition); Le
Corbusier's "promenade architecturale"; the common attribution of
"compression and release" to Frank Lloyd Wright; Serrell on exhibit labels;
Müller-Brockmann on grid systems; Bringhurst and Tschichold on typographic
practice; Schell and Totten on level design; the von Restorff isolation
effect. None was retrieved here.

## 3. Transfer principles

Field key: **Problem** · **Effect** intended · **Mechanism** (proposed) ·
**Conditions** · **Counterexample** · **Cost** · **A11y/responsive** ·
**Failure modes** · **Application** (original, abstract) · **Falsifier**.
All mechanisms on web are grade H unless stated.

### 3.1 Film and editing

**TP-E01 Scale ladder (shot-scale progression).**
- Problem: consecutive sections present subjects at the same apparent scale,
  so nothing reads as "nearer" or more important.
- Effect: felt approach toward the subject; clearer importance ordering.
- Mechanism: apparent size is a relative cue; a step change in subject scale
  (wide → medium → close) signals a change of attentional scope. Film grammar
  uses the same ordering to move from context to detail (R).
- Conditions: there is one subject that can be shown at several scales;
  sections are viewed roughly in order.
- Counterexample: reference pages entered mid-way by search or anchor link
  never see the ladder; data tables have no meaningful "close-up".
- Cost: three art-directed crops or type treatments per subject instead of one.
- A11y/responsive: scale steps must survive 200 % text and a 390 px
  viewport, where "wide" and "close" both collapse toward full-bleed; the
  ladder then has to be carried by crop and type-size ratio, not width.
  Meaning must not depend on scale alone (provide headings).
- Failure modes: every section is a close-up (no ladder, only shouting);
  scale changes with no change in content scope.
- Application: a product explainer whose first section shows the whole
  object small in a field, the second shows one assembly at half-viewport,
  the third shows a single joint filling the viewport with a one-line caption.
- Falsifier: matched page with identical content at constant subject scale.
  If blind raters' importance-ordering accuracy and preference do not differ
  beyond rater noise, the principle is unsupported for that content type.

**TP-E02 Intent-first transition priority (after Murch).**
- Problem: section transitions are tuned for geometric tidiness (grid
  continuity) at the expense of what the reader should feel or understand next.
- Effect: transitions that serve intended feeling and narrative before
  layout continuity.
- Mechanism: Murch's ordering (EV-E001) is a lexical priority: emotion, then
  story, then rhythm, then eye-trace, then planar and spatial continuity.
  The transfer is the ordering as a **decision rule**, not the percentages.
- Conditions: the page has a stated emotional objective and a narrative order.
- Counterexample: transactional forms, where spatial continuity (field
  alignment, stable control positions) dominates and "emotion-first" would
  move controls. Murch's own critics note the ordering was written for
  narrative film (EV-E001).
- Cost: requires an explicit written intent per section; slows review.
- A11y/responsive: breaking planar continuity must never break DOM/reading
  order or focus order.
- Failure modes: "emotion" used to justify arbitrary inconsistency.
- Application: a review checklist in which each section boundary is assessed
  in Murch's order and a lower criterion may be violated only if a named
  higher one is served.
- Falsifier: two refinement passes on the same baseline, one using the
  priority rule and one using layout-continuity-first; blind human ratings
  of emotional fit. No difference, or the continuity-first variant wins,
  contradicts the transfer.

**TP-E03 Focal handoff (eye-trace; cut on action).**
- Problem: after a transition (scroll snap, route change, accordion open)
  the new focal element appears far from where the user was looking.
- Effect: lower reorientation cost; transitions feel continuous.
- Mechanism: continuity editing places the post-cut point of interest where
  attention already is and hides the cut inside motion (EV-E003).
- Conditions: there is a discrete transition and a predictable gaze location
  (the element just activated).
- Counterexample: free scrolling has no "cut"; the user controls the
  viewport, so there is nothing to hide. Edit blindness reportedly depends
  partly on audio (EV-E003), which pages usually lack.
- Cost: per-transition choreography; shared-element transitions.
- A11y/responsive: motion used to mask change must have a reduced-motion
  equivalent that still preserves position; focus must move to the new
  content programmatically.
- Failure modes: masking a change the user needed to notice.
- Application: activating a list row expands detail whose heading occupies
  the same screen position as the row label that was activated.
- Falsifier: eye-tracking or first-click latency after transition, handoff
  vs displaced variants. Equal reorientation time falsifies.

**TP-E04 Establishing view before detail.**
- Problem: detail arrives before the reader knows the whole.
- Effect: faster formation of a mental model of scope.
- Mechanism: an overview supplies a schema into which details are placed
  (general cognitive account, R); film uses an establishing shot for spatial
  orientation.
- Conditions: the whole can be depicted compactly and truthfully.
- Counterexample: returning expert users; pages whose purpose is one action.
  Deliberately withholding the whole is the basis of TP-E14 (reveal) — the
  two principles conflict and must be chosen between, not combined.
- Cost: an overview graphic that must stay synchronised with content.
- A11y/responsive: the overview needs a text equivalent (a real list of
  parts); on mobile it must not push primary action below the fold.
- Failure modes: decorative overview that does not map to the sections.
- Application: an opening band that is a labelled diagram of the page's five
  parts, each label linking to its part.
- Falsifier: after 10 s exposure, ask participants to list what the page
  contains; overview vs no-overview. No recall difference falsifies.

### 3.2 Music

**TP-E05 Expectation then resolution (tension/release).**
- Problem: a uniformly regular page generates no anticipation; a uniformly
  irregular one cannot be predicted at all.
- Effect: a small, felt "arrival" when an established pattern resolves.
- Mechanism: ITPRA (EV-E004): a regular pattern lets the perceiver predict;
  delay raises tension; confirmed prediction is rewarded. Transfer to
  spatial/scroll sequence is H.
- Conditions: at least three repetitions establish the pattern before any
  delay or deviation; the resolution is something the reader wanted.
- Counterexample: task pages, where any delay before the needed item is
  pure cost. Expectation effects in music rely on enculturated schemas; a
  first-time visitor has no schema for this page's "metre".
- Cost: sequencing effort; some content is deliberately postponed.
- A11y/responsive: screen-reader and reduced-motion users must reach the
  resolving content without the delay device.
- Failure modes: tension with no pay-off; pay-off that is merely a sign-up form.
- Application: three sections each end with one unanswered question in the
  margin; the fourth section answers all three in a single composed figure.
- Falsifier: remove the set-up (present the figure first). If rated
  satisfaction and recall of the figure do not drop, the set-up did nothing.

**TP-E06 Motif and variation.**
- Problem: cohesion achieved by exact repetition reads as template; variety
  achieved by unrelated devices reads as incoherent.
- Effect: recognisable identity with perceptible development.
- Mechanism: a recurring element with one parameter varied per recurrence is
  both predicted (fluency) and informative (change) (H; fluency literature
  is covered by other packages).
- Conditions: the motif is simple enough to be recognised after transformation.
- Counterexample: design systems for dense applications, where variation in
  a repeated control is a usability defect.
- Cost: a parametric motif rather than a fixed asset.
- A11y/responsive: variation must not alter the semantics of a control.
- Failure modes: variation so strong the motif is not recognised (testable).
- Application: a single diagonal rule recurs in every section; its angle
  steepens by a fixed step each time and becomes vertical in the last.
- Falsifier: after viewing, participants pick "which element recurred" from
  foils. Chance-level identification means the motif did not register; if
  the exact-repetition control is rated equally distinctive, variation added
  nothing.

**TP-E07 Dynamic range budget.**
- Problem: every section is at maximum emphasis.
- Effect: the loudest moment is perceived as loudest.
- Mechanism: salience is relative to local and global context (R; see the
  perception registry of team D). A fixed budget (e.g. one fortissimo) keeps
  contrast available.
- Conditions: the page has one thing that deserves the maximum.
- Counterexample: catalogues with many equal items; emergency information.
- Cost: negotiation — stakeholders must accept quieter sections.
- A11y/responsive: "quiet" must not mean low text contrast; dynamics are
  carried by scale, weight and space, never by reducing legibility.
- Failure modes: quiet sections become illegible; the loud moment is not
  the important one.
- Application: a page specification that assigns each section a level
  (pp, p, mf, f, ff) and permits exactly one ff.
- Falsifier: saliency-model and human "what stood out" responses on the
  budgeted variant vs an all-forte variant; if the intended peak is not
  named more often, the budget did not work.

### 3.3 Architecture

**TP-E08 Compression then release.**
- Problem: a large open composition has no felt size because nothing
  precedes it for comparison.
- Effect: the open section feels larger than its pixels.
- Mechanism: successive contrast in apparent enclosure (H). The
  architectural practice is attributed from recall (R).
- Conditions: the compressed passage is short and still usable.
- Counterexample: if the compressed band holds content users need, they
  experience crowding, not anticipation; on a 390 px viewport everything is
  already compressed and the contrast range is small.
- Cost: sacrifices comfortable density in one band.
- A11y/responsive: compressed band must still meet text-spacing and
  target-size requirements; at 200 % text it may no longer be "compressed".
- Failure modes: release without content worth the space.
- Application: a narrow, single-column band of small captioned thumbnails
  with tight margins, followed by one full-bleed image with a single line.
- Falsifier: same full-bleed section preceded by (a) compressed band,
  (b) neutral band; participants estimate or rate the size/impact of the
  open section. No difference falsifies.

**TP-E09 Marked threshold.**
- Problem: zones with different purposes (reading vs acting) merge.
- Effect: users notice they have changed mode.
- Mechanism: an explicit boundary event segments experience (event
  segmentation, R); architecture marks entrances with a change of light,
  level or material (R).
- Conditions: the two zones really differ in task.
- Counterexample: over-segmented pages where every section is a "new place"
  and no continuity remains.
- Cost: low — one background, measure or type-voice change — but it must be
  used sparingly to keep meaning.
- A11y/responsive: the threshold needs a semantic counterpart (landmark
  region, heading); colour change alone is insufficient.
- Failure modes: threshold contradicts structure (looks like a footer mid-page).
- Application: the editorial part of a page is serif on a warm ground; the
  ordering part begins after a full-width rule, on a cool ground, in a
  tabular sans, with a heading naming the new mode.
- Falsifier: participants mark where "the page changes what it is for";
  agreement with the designed boundary no better than in a no-threshold
  control falsifies.

**TP-E10 Overview with enclosure (prospect–refuge).**
- Problem: an immersive reading area hides where one is in the whole; a
  permanent overview distracts from reading.
- Effect: comfort in staying, with confidence about what lies beyond.
- Mechanism: Appleton's proposal that settings affording outlook and
  shelter are preferred (EV-E007). **Empirical status U**; transfer to
  interfaces is a metaphor.
- Conditions: long-form or exploratory content.
- Counterexample: Stamps's verdict on the neighbouring preference-matrix
  theory (EV-E008) is a warning that environmental-preference theories of
  this family have reproduced poorly.
- Cost: a persistent, quiet orientation device.
- A11y/responsive: persistent elements consume scarce mobile height and can
  obscure focused content (WCAG 2.2 focus-not-obscured, R).
- Failure modes: the "prospect" element is itself attention-grabbing.
- Application: a bounded text column with generous side walls and a thin,
  low-contrast margin strip showing the position of the current section
  among all sections.
- Falsifier: reading-comfort ratings and lostness questions with and
  without the strip. Given U status, a null result should be expected and
  would retire the principle.

**TP-E11 Partial reveal of the next view (serial vision).**
- Problem: section ends look like page ends ("false floor"), or the next
  section is fully predictable.
- Effect: continued scrolling; mild anticipation.
- Mechanism: Cullen's existing/emerging view (EV-E006): a glimpse of what
  follows creates a reason to move. Kaplan's "mystery" makes a related
  claim with disputed support (EV-E008).
- Conditions: the next section has a visually distinct leading edge.
- Counterexample: when existing and emerging views are identical (a uniform
  list) there is nothing to glimpse — and for lists that is correct.
- Cost: viewport-height-dependent layout; brittle across devices.
- A11y/responsive: must hold at arbitrary viewport heights and zoom; never
  rely on a glimpse as the only indication that content continues.
- Failure modes: cropped element looks like a rendering bug.
- Application: each section's closing band lets the top 10–15 % of the next
  section's lead image or oversized initial enter the viewport.
- Falsifier: scroll-depth in a live A/B test (not available here) or, in the
  lab, proportion of participants who scroll past each boundary. No
  difference falsifies.

### 3.4 Exhibition design

**TP-E12 Hero object, value ratio and rest.**
- Problem: long pages lose attention; runs of similar modules are skipped.
- Effect: more of the page is attended; the key item gets engagement.
- Mechanism: Bitgood's capture → focus → engagement with value =
  benefit/cost (EV-E009); satiation from similar items in sequence
  (EV-E00A). A rest area lowers cost before a demanding item; a hero object
  raises capture.
- Conditions: the page is browsed, not searched.
- Counterexample: Bitgood himself reframes "fatigue" as rational selection
  (EV-E00A): users may skip because the content has low value, and no
  pacing fixes that. Scroll cost is far lower than walking cost.
- Cost: fewer items per page; curation.
- A11y/responsive: "rest" bands must not be empty landmarks announced to
  screen readers; on mobile, rest = one short line, not a blank screen.
- Failure modes: hero object unrelated to the page's purpose.
- Application: after every three comparable modules, one band containing a
  single sentence in large type and nothing else; one object on the page is
  given its own isolated plinth-like field.
- Falsifier: lab attention proxy (dwell per band) across rest vs no-rest
  variants; attention decline with position should be shallower. If the
  slope is unchanged, rest did nothing.

### 3.5 Editorial and publishing

**TP-E13 Spread pacing and typographic voice.**
- Problem: every "spread" (viewport) uses the same grid division and one
  typographic register.
- Effect: a publication-like sense of authored sequence; the opening spread
  sets a contract for tone.
- Mechanism: a stable grid makes deviations legible as intentional
  (R, grid tradition); changing the number of columns occupied, and the
  type register (display, text, caption, data), signals content kind.
- Conditions: content has distinct kinds (feature, sidebar, data, quote).
- Counterexample: documentation, where register changes slow lookup.
- Cost: more templates; editorial judgement per page.
- A11y/responsive: on one-column mobile the grid variation disappears;
  pacing must then be carried by type register and spacing. Voice changes
  must keep minimum sizes and contrast.
- Failure modes: grid variation with no content reason.
- Application: a 12-unit grid where sections occupy, in order, 12, 5+7,
  3+6+3, 12, 8+4 units, with exactly three type registers.
- Falsifier: blind human rating of "authored vs templated" for the varied
  sequence vs constant 12/12/12; additionally, team F's layout-diversity
  metric should separate them — if humans do not, diversity is not what
  they perceive as authorship.

### 3.6 Theatre

**TP-E14 Staged reveal.**
- Problem: everything is disclosed at once; nothing is discovered.
- Effect: a remembered moment of disclosure.
- Mechanism: interest requires novelty plus comprehensibility (EV-E010);
  withholding then disclosing creates a prediction error that is resolved
  (EV-E004). Staging ("blocking") places the revealed element where
  attention already is.
- Conditions: the withheld thing is worth it and is not required for a task.
- Counterexample: conflicts with TP-E04; hiding prices, terms or navigation
  is a dark pattern, not a reveal.
- Cost: interaction or scroll choreography; state to test.
- A11y/responsive: revealed content must be in the DOM or reachable by
  keyboard and assistive technology; no hover-only reveals; reduced-motion
  variant shows the end state.
- Failure modes: reveal of something trivial; reveal that blocks the task.
- Application: a single dark field with one line of text; a user-initiated
  control widens an aperture to show the composed scene the text described.
- Falsifier: ablation — same end state shown immediately. Equal recall and
  rating after a delay falsifies the reveal's contribution.

### 3.7 Game environment art direction

**TP-E15 Landmark, guiding line, environmental evidence.**
- Problem: users do not know where to go next or what a place is about
  without reading.
- Effect: orientation and inferred narrative from the environment itself.
- Mechanism: a persistent distant landmark gives a goal (EV-E00B);
  converging lines bias gaze direction (R); objects arranged as traces of
  activity let the viewer infer a story (EV-E00C).
- Conditions: a spatial or quasi-spatial page; a destination worth marking.
- Counterexample: players are intrinsically motivated to move; web users
  may simply leave. Evidence for weenies is practitioner lore (EV-E00B).
- Cost: illustration or art-directed imagery; maintenance when content changes.
- A11y/responsive: wayfinding must also exist as real navigation;
  environmental "evidence" needs text alternatives that convey the inference.
- Failure modes: the landmark is the logo (no destination); lines that lead
  the eye off the page.
- Application: a long page where a small fixed-position emblem of the final
  section grows by a constant step as the reader approaches it.
- Falsifier: participants asked mid-page "what is at the end?"; correct
  answers no higher than control falsifies the landmark.

### 3.8 Photography

**TP-E16 Subject isolation by light and depth.**
- Problem: the subject competes with its surroundings.
- Effect: unambiguous figure–ground.
- Mechanism: luminance contrast, selective focus and separation in depth
  cues segregate figure from ground (R; standard perception).
- Conditions: one subject per frame.
- Counterexample: informational images where context is the subject (maps,
  group scenes); heavy blur and vignette read as a stock look.
- Cost: art-directed imagery or generated graphics with controlled lighting.
- A11y/responsive: text over images needs measured contrast at every crop;
  focal point must survive aspect-ratio changes (object-position per
  breakpoint).
- Failure modes: isolation applied to UI chrome (blurred glass everywhere).
- Application: a single object lit from one side on a field whose luminance
  falls away from it; all UI is placed in the darker two-thirds.
- Falsifier: saliency model peak location and human first-fixation or
  "what is this picture of?" agreement vs an evenly lit variant.

### 3.9 Industrial design

**TP-E17 Material honesty and resolved detail.**
- Problem: surfaces imitate materials or capabilities they do not have;
  junctions between components are unresolved.
- Effect: perceived integrity and care.
- Mechanism: normative, from Rams (EV-E00D): do not make a product appear
  more than it is; leave nothing arbitrary. Whether users perceive "honesty"
  is H.
- Conditions: the medium's own properties are identified (pixels, type,
  layout reflow, state change) and used as the material.
- Counterexample: skeuomorphic cues can aid recognition for novices (R);
  "honesty" is itself a period style and culturally Northern-European in
  origin.
- Cost: detailing time at every junction (see craft catalogue, RR-0E03).
- A11y/responsive: honest affordances (things that look pressable are
  pressable) align with accessibility; flatness that removes affordance cues
  does not.
- Failure modes: austerity mistaken for honesty; removed affordances.
- Application: a component set in which every visual property corresponds
  to a state or a structural fact (elevation only where something overlaps,
  borders only where regions meet).
- Falsifier: human ratings of trust and "care" for a detailed vs a
  first-pass variant of the same design (see ablation design in RR-0E03).

### 3.10 Conflicts between principles

| Pair | Conflict | Resolution rule (D) |
| --- | --- | --- |
| TP-E04 vs TP-E14 | Show the whole first vs withhold | Decide by purpose: task and reference pages take E04; narrative pages may take E14 for non-task content only. |
| TP-E07 vs TP-E12 | One peak vs periodic heroes | Heroes are local peaks below the single global maximum. |
| TP-E08 vs accessibility gates | Compression vs spacing minima | Gates win; compression is expressed by measure and image scale, not by sub-minimum spacing. |
| TP-E05/E11 vs performance and task speed | Anticipation is delay | Never delay content required for the primary action. |

## 4. Hypotheses (transfer)

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E001 | A wide→medium→close subject-scale ladder improves perceived importance ordering relative to constant scale. | Larger final image is simply more salient; novelty of large imagery. | TP-E01 falsifier, with total image area matched. | untested | — |
| HY-VE-VX-2026-E002 | Applying Murch's ordering as a decision rule for section transitions yields higher human-rated emotional fit than continuity-first refinement. | Any explicit rubric improves output; rater demand effects. | TP-E02 falsifier plus a third arm using an unrelated rubric. | untested | EV-E001 |
| HY-VE-VX-2026-E003 | Placing post-transition focal content at the pre-transition gaze location reduces reorientation time. | Shorter travel distance for the pointer, not gaze. | TP-E03 falsifier with pointer distance controlled. | untested | EV-E003 |
| HY-VE-VX-2026-E004 | A set-up of at least three repetitions before a resolving figure increases recall of that figure. | Position (later = more recent); the figure benefits from repetition of content, not expectation. | TP-E05 falsifier with position counterbalanced. | untested | EV-E004 |
| HY-VE-VX-2026-E005 | A compressed band immediately before an open composition increases rated impact of the open composition. | Fatigue relief; the compressed band is merely disliked. | TP-E08 falsifier, including a rating of the compressed band itself. | untested | — |
| HY-VE-VX-2026-E006 | Rest bands reduce the decline of attention with page position. | Rest bands lengthen the page and lower content density, mechanically changing dwell per band. | TP-E12 falsifier with attention per content item, not per pixel. | untested | EV-E009, EV-E00A |
| HY-VE-VX-2026-E007 | A staged reveal improves delayed recall of the revealed content relative to immediate display. | Interaction itself (generation/enactment effect) rather than staging; longer exposure. | TP-E14 falsifier with exposure time matched and an interaction-without-reveal arm. | untested | EV-E010 |
| HY-VE-VX-2026-E008 | Transfer principles that depend on enculturated schemas (E02, E05, E13) show larger between-culture variance in effect than those resting on low-level perception (E16). | Sampling differences. | Requires cross-cultural participants; cannot be tested in this programme. | untested | EV-E012 |

## 5. Rhythm over time: an operational model

### 5.1 Definitions (D)

A scroll page is modelled as an ordered sequence of **sections**
`S = (s_1 … s_n)`. Each section has a state vector:

| Symbol | Variable | Operationalisation from a full-page capture |
| --- | --- | --- |
| `F` | focal scale | Height of the largest text line or the largest single image in the section, as a fraction of viewport height. |
| `D` | density | Fraction of non-background pixels, or edge density, within the section. |
| `I` | image/text balance | image area ÷ (image area + text area). |
| `C` | complexity | Count of distinct visual groups, or compressed-size proxy per unit area. |
| `R` | rest | Boolean: `D` below a threshold **and** at most one focal element. |
| `L` | length | Section height in viewports. |

Two segmentations are possible and give different answers:

1. **Fixed bands** — slices one viewport high. Reproducible, needs no
   judgement, and is what another team computes as the "per-band density
   sequence, variance, lag-1 autocorrelation" proxy. But band edges are not
   section edges: a section boundary falling mid-band averages a rest and a
   crescendo into "medium". This is an aliasing problem.
2. **Semantic sections** — DOM landmarks or annotated boundaries. Matches
   the designed unit but needs annotation and an agreement check.

Recommendation (D): compute the fixed-band proxy for every capture, and for
lab stimuli additionally compute section-aligned sequences from known
section boundaries, then report how far the two disagree. Half-viewport
bands with a half-band offset are a cheap sensitivity check.

Rhythm descriptors over any per-unit sequence `x_1 … x_n`:

- level: mean; spread: variance (dynamic range);
- **lag-1 autocorrelation `r1`**: positive = gradual ramps; negative =
  alternation (dense/sparse/dense); near zero = no first-order structure;
- mean absolute step `mean(|x_i − x_{i−1}|)`: average contrast at boundaries;
- rest share: proportion of units below the rest threshold;
- peak count and position of the global maximum as a fraction of length
  (where the crescendo sits);
- rest-before-peak: proportion of local peaks immediately preceded by rest.

### 5.2 Measurement limits (stated before any corpus result)

- **Sample size per page.** At 1440×900 with a 12 000 px cap, `n ≤ 13`
  bands. The large-sample standard error of `r1` under no autocorrelation
  is about `1/√n ≈ 0.28`. Per-page `r1` is therefore only informative when
  extreme; cohort comparisons must aggregate across pages. Capped pages are
  truncated and bias every positional statistic.
- **Density is not attention.** A dark full-bleed photograph scores as
  dense by a non-background-pixel measure yet may function as rest. `D`
  needs an edge-density or complexity variant alongside.
- **Captures are static.** Scroll-triggered states, pinned sections and
  lazy-loaded media distort full-page captures; pinned sections occupy one
  band but many seconds.
- **Time is not length.** Rhythm as experienced depends on scroll velocity
  and dwell, which captures do not contain. The model measures the
  *score*, not the *performance*.
- **Viewport dependence.** Mobile stacking raises `n`, lowers `I` contrast
  between bands, and can turn alternation into monotony; desktop and mobile
  sequences must be reported separately.
- **Gaming.** Inserting empty bands raises variance and rest share
  mechanically. No rhythm statistic may be rewarded as such in any index.

### 5.3 Reference computation (functional, side-effect free)

```js
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const variance = (xs) => {
  const m = mean(xs);
  return mean(xs.map((x) => (x - m) ** 2));
};
const lag1 = (xs) => {
  const m = mean(xs);
  const den = xs.reduce((a, x) => a + (x - m) ** 2, 0);
  const num = xs.slice(1).reduce((a, x, i) => a + (x - m) * (xs[i] - m), 0);
  return den === 0 ? null : num / den;
};
const meanAbsStep = (xs) =>
  mean(xs.slice(1).map((x, i) => Math.abs(x - xs[i])));
const restShare = (xs, t) => xs.filter((x) => x <= t).length / xs.length;
const peakIndices = (xs) =>
  xs.map((_, i) => i)
    .filter((i) => i > 0 && i < xs.length - 1 && xs[i] > xs[i - 1] && xs[i] > xs[i + 1]);
const restBeforePeak = (xs, t) => {
  const idx = peakIndices(xs);
  return idx.length === 0 ? null : idx.filter((i) => xs[i - 1] <= t).length / idx.length;
};
export const rhythmSummary = (xs, t = 0.25) => ({
  n: xs.length, mean: mean(xs), variance: variance(xs), lag1: lag1(xs),
  lag1ApproxSE: 1 / Math.sqrt(xs.length), meanAbsStep: meanAbsStep(xs),
  restShare: restShare(xs, t), peaks: peakIndices(xs).length,
  restBeforePeak: restBeforePeak(xs, t),
});
```

### 5.4 Worked example on synthetic sequences (EV-E013; V for arithmetic)

Four invented 12-band density sequences were run through the code above in
this session. They are **not** pages.

| Sequence | Values | variance | lag-1 | mean abs step | rest share | peaks | rest-before-peak |
| --- | --- | --- | --- | --- | --- | --- | --- |
| flat | 0.5 ± 0.02 throughout | 0.000 | 0.000 | 0.011 | 0.000 | 2 | 0.0 |
| alternating | 0.8, 0.2, 0.7, 0.15, … | 0.081 | −0.878 | 0.559 | 0.500 | 5 | 1.0 |
| ramp | 0.15 → 0.8, then 0.2 → 0.7 | 0.045 | 0.382 | 0.159 | 0.250 | 1 | 0.0 |
| arc | 0.2, 0.6, 0.65, 0.2, 0.7, 0.75, 0.15, 0.9, 0.5, 0.2, 0.45, 0.2 | 0.063 | −0.349 | 0.364 | 0.417 | 4 | 0.5 |

Findings from the toy run:

1. The descriptors do separate the four shapes, so the vocabulary is at
   least internally usable.
2. **A defect was found**: the naive peak detector reports 2 "peaks" in the
   flat sequence, produced by ±0.02 noise. Peak detection needs a minimum
   prominence (for example 0.1 of the range) before any corpus use. This is
   recorded as a failed first design.
3. The ramp's `r1 = 0.38` and the arc's `r1 = −0.35` are each little more
   than one standard error (0.29) from zero. Two shapes a designer would
   call obviously different are **not** reliably distinguished by `r1` at
   `n = 12`. Variance and mean absolute step separate them better.

### 5.5 Hypotheses about rest and crescendo

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E009 | Award cohort pages (W+N) have higher band-density variance and mean absolute step than controls (P+C) at desktop. | Award pages use more full-bleed media, which inflates variance for reasons unrelated to pacing; page-length differences; capture cap truncation. | Cliff's delta with bootstrap interval on the corpus, repeated with an edge-density measure and with page length matched. Interval spanning zero on holdout = not supported. | untested (depends on corpus team's features) | — |
| HY-VE-VX-2026-E00A | In human-rated "well-paced" pages, local density peaks are preceded by rest more often than chance placement would give. | Designers place heroes after headings, which are sparse by construction. | Permutation test: shuffle band order within page, compare rest-before-peak; requires human pacing ratings. | untested | EV-E013 (method only) |
| HY-VE-VX-2026-E00B | Pages perceived as "templated" have near-zero variance in focal scale `F` across sections regardless of density variance. | Perceived templating is driven by recognisable components, not scale. | Lab: hold components constant, vary `F` sequence only; blind "templated vs authored" rating. | untested | — |
| HY-VE-VX-2026-E00C | The global maximum of focal scale in rated-excellent narrative pages lies either in the first band or in the final third, not the middle. | Convention (hero first); footers with large type. | Histogram of normalised peak position by cohort; uniform distribution falsifies. | untested | — |
| HY-VE-VX-2026-E00D | Desktop-to-mobile transformation reduces mean absolute step in `I` (image/text balance) by more than it reduces variance in `D`. | Arithmetic consequence of single-column stacking rather than a design decision. | Compute both viewports for the same pages; if no reduction, falsified. This is checkable without humans. | untested | — |
| HY-VE-VX-2026-E00E | A long-range (1/f-like) structure in section lengths, by analogy with shot lengths, is associated with sustained attention. | The film finding is itself disputed (EV-E002); pages have ~10 sections, far too few to estimate a spectrum. | Not testable per page with current captures; recorded as **speculative** and probably unmeasurable. | untested | EV-E002 |

The peak–end literature (EV-E011) suggests that if a page visit behaves
like a short single-dimension episode, the strongest section and the final
section would dominate retrospective evaluation. That predicts investing in
the **last** content section, which many pages neglect. It is recorded as a
lead, not a hypothesis with a test, because the boundary conditions make it
unclear whether a page visit qualifies.

### 5.6 A pacing notation for specifications (D)

For briefs and critiques, a page may be scored as a line of section tokens:

```text
section :  1     2     3     4     5     6     7
level   :  f     p     mf    pp    ff    p     mf
scale   :  wide  med   med   —     close med   wide
kind    :  image text  data  rest  image text  action
```

The notation is a communication device. It has no validated relationship to
any human outcome.

## 6. Counter-evidence and unresolved questions

- The strongest general counter-position is Bitgood's own: declining
  attention can be rational selection (EV-E00A). If so, pacing devices
  re-arrange attention without creating value.
- Environmental-preference theories that motivate E10 and E11 have a poor
  reproducibility record according to at least one meta-analyst (EV-E008).
- Film findings come from passive, externally paced viewing with sound.
  Scrolling is self-paced and silent. The direction of this difference for
  each principle is unknown.
- Unresolved (U): empirical status of prospect–refuge; whether a page visit
  is a peak–end-governed episode; whether any rhythm statistic predicts any
  human judgement; appropriate band height on mobile.

## 7. Sources

All retrieved 2026-12-19 unless marked R. URLs are listed in section 2.
Retrieval failures are listed in EV-VE-VX-2026-E014.
