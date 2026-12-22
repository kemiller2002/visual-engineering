---
id: RR-VE-VX-2026-0D01
title: Perception and Aesthetics Evidence Registry (WP3)
project: visual-excellence
document_type: evidence-registry
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team D)
purposes: [verify, reference]
audiences: [researcher]
---

# Perception and Aesthetics Evidence Registry (WP3)

Academic evidence base for the Phase II constructs: first impression,
complexity / prototypicality / fluency, aesthetic measurement, memorability,
emotion and trust, attention and saliency, computational and AI aesthetics,
culture and expertise, and novelty versus convention. Confirming **and**
falsifying studies are recorded side by side.

Nothing in this registry is a finding of this programme. Every record is a
statement about what an external source reports, bounded by how deeply that
source was retrieved here.

## 1. How to read the grades

The protocol grades (`RR-VE-VX-2026-0001` §3) are used, with a retrieval-depth
qualifier because "sourced" covers very different depths:

| Grade | Meaning here |
| --- | --- |
| **S-FT** | Sourced, full text retrieved on 2026-12-19 (PDF or HTML read; the quoted numbers were located in the text). |
| **S-AB** | Sourced, abstract only. Abstract retrieved on 2026-12-19 from the OpenAlex API (`https://api.openalex.org/works?search=<title>`), which returned the title, authors, venue, DOI and abstract. The DOI landing page was **not** fetched. Numbers are those in the abstract; methods were not inspected. |
| **S-SN** | Sourced only through a web-search result summary or through another retrieved paper's description of it. Weakest sourced grade; treat numbers as needing confirmation. |
| **R** | Recalled from model background knowledge; not retrieved. A lead, not evidence. |
| **U** | Unresolved / gap: searched for and not found, or contradictory. |

Counts by primary grade: 102 records — 9 S-FT, 78 S-AB, 7 S-SN, 7 R, 1 U
(94 retrieved in some form, 7 recalled only, 1 recorded gap). Several records
carry more than one source or a mixed grade; each record states which part
has which grade, and about eight further recalled secondary sources are named
inside records and marked R there. Retrieval failures are logged in §13.

Record IDs run D001–D102 as a plain sequence inside the team-D block.

Each record gives: claim, source, grade, sample/method, result (quantities
only where retrieved), limits, replication status where known, relevance.

## 2. Relationship to existing repository records (no duplication)

| Existing record | Status here |
| --- | --- |
| `EV-BDE-001`–`004` (Kurosu & Kashimura; Tractinsky et al. 2000; Sonderegger & Sauer 2010; Sonderegger et al. 2012) | Built on, not repeated. D012–D014 add the meta-analytic and null-result counterweight. |
| `EV-BDE-005` Reber, Schwarz & Winkielman 2004 | **Duplicate avoided.** Abstract re-retrieved (S-AB) and consistent with the BDE record; no new record. D017 and D028 add empirical tests. |
| `EV-BDE-006` Graf & Landwehr 2015 (PIA theory) | Built on. D017 adds the 2017 empirical test. |
| `EV-BDE-007` Yoo, Jasko & Winkielman 2024 | Not re-retrieved; cited as is. |
| `EV-BDE-008` Tuch et al. 2012 | **Partial duplicate.** D006 adds only what BDE lacks: the exposure durations per study. |
| `EV-BDE-009` Lavie & Tractinsky 2004; `EV-BDE-010` Moshagen & Thielsch 2010 (VisAWI) | **Duplicates avoided.** OpenAlex returned no abstract for VisAWI; D034–D035 add the short form and cut-points only. |
| `EV-BDE-011` Fogg et al. 2003 prominence study | Built on. D067 adds the 2001 quantitative study. |
| `HY-BEAUTY-002`, `-007`, `-008`, `-013`, `-014`, `-017` | The hypotheses in `RR-VE-VX-2026-0D02` refine these for award-level work; mapping is given there. |
| `EX-COMP-012` First Glance Versus Verified Understanding (composition-science) | Proposed timed-exposure experiment on comprehension. The protocol in `RR-VE-VX-2026-0D03` covers aesthetic/affective first impression instead and reuses its masking logic. |
| `rep-ve-evl-001`, measurement audit v0.1 | Validity and falsification rules followed; D034–D050 supply the reliability literature the audit asks for. |
| `content/concepts/{perception,attention,cognition,composition,color,typography,hierarchy}/index.md` | Stubs listing related documents only; no evidence records to duplicate. None of the listed documents covers first-impression timing, memorability, or AI-judge validity. |

---

## 3. Topic 1 — First impressions at brief exposure

### EV-VE-VX-2026-D001 — Visual appeal ratings are consistent at 50 ms and 500 ms
- **Source:** Lindgaard, G., Fernandes, G., Dudek, C., & Brown, J. (2006). Attention web designers: You have 50 milliseconds to make a good first impression! *Behaviour & Information Technology*, 25(2), 115–126. <https://doi.org/10.1080/01449290500330448>
- **Grade:** S-AB; the correlation figure is S-SN (reported in D004's full text).
- **Method:** three studies; homepages rated twice for visual appeal at 500 ms; Study 3 added a 50 ms condition with the same stimuli.
- **Result:** abstract: ratings "highly correlated" between phases and between 50 ms and 500 ms. D004 describes 50 stimuli and r = .95 between the 50 ms and 500 ms groups in both phases.
- **Limits:** the correlations are between **stimulus means**, not individual judgments; stimuli were repeated; the sample spanned deliberately good and bad pages (range inflates r); 2006-era websites. The "50 ms" title is a consistency claim, not a perceptual threshold.
- **Replication:** partially replicated (D002, D004 at 500 ms); weakened at 50 ms once repetition is controlled (D003, D004).
- **Relevance:** origin of the 50 ms condition in the mandate. Supports using 50 ms as an experimental condition only.

### EV-VE-VX-2026-D002 — 500 ms ratings track 10 s ratings
- **Source:** Tractinsky, N., Cokhavi, A., Kirschenbaum, M., & Sharfi, T. (2006). Evaluating the consistency of immediate aesthetic perceptions of web pages. *IJHCS*, 64(11), 1071–1083. <https://doi.org/10.1016/j.ijhcs.2006.06.009>
- **Grade:** S-SN (no abstract in OpenAlex; details from D004's full text and a search summary).
- **Method/result:** 50 web-page screenshots rated after 500 ms and again after 10 s; D004 reports r = .92 between the two phases. A search summary gives 40 participants for Experiment 1 and "considerable individual differences".
- **Limits:** stimulus-level correlation; same participants saw each page twice; not confirmed against the primary text.
- **Relevance:** justifies 500 ms and 10 s as comparison conditions.

### EV-VE-VX-2026-D003 — Trust and usability judgments at 50 ms are driven by visual appeal
- **Source:** Lindgaard, G., Dudek, C., Sen, D., Sumegi, L., & Noonan, P. (2011). An exploration of relations between visual appeal, trustworthiness and perceived usability of homepages. *ACM TOCHI*, 18(1), 1. <https://doi.org/10.1145/1959022.1959023>
- **Grade:** S-AB; lowered replication correlation is S-SN (D004).
- **Method:** three experiments at 50 ms with the 2006 stimuli; Experiment 1 used a paradigm that disrupts post-offset processing; Experiments 2–3 compared appeal, usability and trust within and between subjects.
- **Result:** abstract: all three judgment types "largely driven by visual appeal"; more demanding judgments are processed differently and use partly different attributes. D004 reports that this replication found a lower consistency (r = .73) than the 2006 r = .95.
- **Limits:** "trust at 50 ms" is a halo from appearance, not evidence that trust is warranted.
- **Relevance:** brief-exposure trust ratings measure appearance-based inference; they must not be reported as credibility.

### EV-VE-VX-2026-D004 — Repetition inflates ultra-rapid agreement; only low spatial frequencies matter at 50 ms
- **Source:** Thielsch, M. T., & Hirschfeld, G. (2012). Spatial frequencies in aesthetic website evaluations – explaining how ultra-rapid evaluations are formed. *Ergonomics*, 55(7), 731–742. <https://doi.org/10.1080/00140139.2012.665496>. Author draft read: <https://uni-muenster.de/OWMS/uploads/drafts_thielsch/pdf/thielsch_hirschfeld_2012.pdf>
- **Grade:** S-FT (author draft; page numbers differ from the journal).
- **Method:** N = 92; 3 × 3 mixed design, presentation time (50, 500, 10 000 ms) × spatial filtering (low-pass, high-pass, unfiltered).
- **Result:** at 10 s, high-pass versions correlated r = .76 and low-pass r = .53 with unfiltered. At 50 ms within-subject, unfiltered–low-pass r = .66 and unfiltered–high-pass r = .47; in the between-subject comparison (no repetition) only unfiltered–low-pass was significant, r = .32. The authors state correlations with repetition were about twice those without. 500 ms and 10 s ratings stayed highly correlated even between subjects.
- **Limits:** one laboratory; German sample; 2012 websites.
- **Replication status:** this is itself the main methodological critique of D001.
- **Relevance:** **key falsifier** of the strong "50 ms" claim. At 50 ms observers get coarse layout/colour blobs, not typography or detail. Any 50 ms condition must be between-subject or first-exposure-only.

### EV-VE-VX-2026-D005 — Brief-exposure ratings predict post-use ratings poorly
- **Source:** van Schaik, P., & Ling, J. (2009). The role of context in perceptions of the aesthetics of web pages over time. *IJHCS*, 67(1), 79–89. <https://doi.org/10.1016/j.ijhcs.2008.09.012>
- **Grade:** S-SN (no abstract in OpenAlex; figures from D004's full text).
- **Result as described in D004:** correlations between 500 ms screenshot ratings and ratings after actually using the site were small (.04 ≤ r ≤ .32) in Experiment 1 and .18 ≤ r ≤ .54 in Experiment 2.
- **Limits:** secondary description; primary not read.
- **Relevance:** **counter-evidence** to "first impression is lasting". Supports `HY-BEAUTY-007` and `-017` (screenshot ≠ experience).

### EV-VE-VX-2026-D006 — Exposure durations in Tuch et al. (extends EV-BDE-008)
- **Source:** Tuch, A. N., et al. (2012). *IJHCS*, 70(11), 794–811. <https://doi.org/10.1016/j.ijhcs.2012.06.003>
- **Grade:** S-SN (search summary of the abstract; Google Research mirror listed at <https://research.google/pubs/pub38315/> not fetched).
- **Result:** Study 1: 119 screenshots, complexity (low/medium/high) × prototypicality (low/high), presentation time between subjects at 50, 500, 1000 ms. Study 2: 17, 33, 50 ms. Complexity and prototypicality effects appear by 17 ms; the prototypicality effect is weaker than complexity at the shortest durations and catches up with time.
- **Limits:** screenshots, company-site genre, Swiss/German-speaking samples (R). Prototypical-and-simple is what wins **at a glance**; nothing here speaks to award-level distinctiveness.
- **Relevance:** direct tension with the programme's interest in originality (see §12, C2).

### EV-VE-VX-2026-D007 — Colourfulness and complexity models explain about half of 500 ms appeal variance
- **Source:** Reinecke, K., Yeh, T., Miratrix, L., Mardiko, R., Zhao, Y., Liu, J., & Gajos, K. Z. (2013). Predicting users' first impressions of website aesthetics with a quantification of perceived visual complexity and colorfulness. *CHI '13*. <https://doi.org/10.1145/2470654.2481281>
- **Grade:** S-AB.
- **Method/result:** 450 websites, 548 online volunteers; models of perceived complexity and colourfulness plus demographics "explain approximately half of the variance" in appeal after 500 ms.
- **Limits:** variance of **mean** ratings; a sample that includes poor sites; demographics are part of the model, so appeal is not a property of the page alone.
- **Relevance:** baseline that any richer Visual Excellence feature set must beat; the other half of variance is unexplained.

### EV-VE-VX-2026-D008 — Automatic metrics work at 150 ms and 4 s
- **Source:** Miniukovich, A., & De Angeli, A. (2015). Computation of interface aesthetics. *CHI '15*. <https://doi.org/10.1145/2702123.2702575>
- **Grade:** S-AB.
- **Result:** eight screenshot metrics; two exploratory studies (webpages, N = 62; iPhone apps, N = 53 — the abstract does not say whether N counts participants or stimuli); immediate (150 ms) and deliberate (4 s) impressions; best models explained up to 49 % (webpages) and up to 32 % (apps, with genre).
- **Limits:** exploratory, authors' own description; genre matters.
- **Relevance:** precedent for comparing a brief and a deliberate exposure in one design.

### EV-VE-VX-2026-D009 — Aesthetics dominates first impression; content dominates revisit intention
- **Source:** Thielsch, M. T., Blotenberg, I., & Jaron, R. (2014). User evaluation of websites: From first impression to recommendation. *Interacting with Computers*, 26(1), 89–102. <https://doi.org/10.1093/iwc/iwt033>
- **Grade:** S-AB.
- **Result:** Study 1 (n = 330) users rank content first; Study 2 (n = 300, four sites) path model: aesthetics had the largest influence on first impression, only content significantly predicted intention to revisit or recommend; Study 3 (n = 512, 42 sites) replicated, with a small significant aesthetics effect on revisit/recommend.
- **Limits:** self-reported intentions, not behaviour.
- **Relevance:** first impression is not the business outcome; separates "impact" from "return".

### EV-VE-VX-2026-D010 — Inspiration and usability drive favourable first impressions of destination sites
- **Source:** Kim, H., & Fesenmaier, D. R. (2008). Persuasive design of destination web sites: An analysis of first impression. *Journal of Travel Research*, 47(1), 3–13. <https://doi.org/10.1177/0047287507312405>
- **Grade:** S-AB (no quantities in abstract).
- **Limits:** tourism genre; abstract only.
- **Relevance:** one of few studies naming "inspiration" as a first-impression driver — relevant to emotional art direction.

### EV-VE-VX-2026-D011 — Beauty–usability correlations vary widely and may be mediated by "goodness"
- **Source:** Hassenzahl, M., & Monk, A. (2010). The inference of perceived usability from beauty. *Human–Computer Interaction*, 25(3), 235–260. <https://doi.org/10.1080/07370024.2010.500139>
- **Grade:** S-AB.
- **Result:** review of 15 papers with 25 independent correlations showed "remarkably high variability"; products rarely sampled systematically; mediation through overall goodness proposed.
- **Relevance:** warns against treating the aesthetic–usability effect as a constant; extends `EV-BDE-001`–`003`.

### EV-VE-VX-2026-D012 — Meta-analysis: aesthetics has a small, heterogeneous effect on objective performance
- **Source:** Thielsch, M. T., Scharfen, J., Masoudi, E., & Reuter, M. (2019). Visual aesthetics and performance: A first meta-analysis. *Mensch und Computer 2019*. <https://doi.org/10.1145/3340764.3340794>
- **Grade:** S-AB.
- **Result:** 25 studies, 101 effects, 3,025 participants; overall g = 0.12; high heterogeneity; no tested moderator significant.
- **Limits:** conference paper; moderators underpowered.
- **Relevance:** beauty is not a reliable route to task performance; excellence claims must not borrow usability credit.

### EV-VE-VX-2026-D013 — Null effect of website aesthetics on performance (N = 331)
- **Source:** Thielsch, M. T., Haines, R., & Flacke, L. (2019). Experimental investigation on the effects of website aesthetics on user performance in different virtual tasks. *PeerJ*, 7, e6516. <https://doi.org/10.7717/peerj.6516>
- **Grade:** S-AB.
- **Result:** 2 × 2 between-subject web experiment; manipulation checks significant; no significant main or interaction effects on accuracy or response time across search, creative and transfer tasks.
- **Relevance:** falsifying instance for "beautiful is usable" at the performance level.

### EV-VE-VX-2026-D014 — Hedonic qualities are stable over use; goodness tracks usability
- **Source:** Hassenzahl, M. (2004). The interplay of beauty, goodness, and usability in interactive products. *Human–Computer Interaction*, 19(4), 319–349. <https://doi.org/10.1207/s15327051hci1904_2>
- **Grade:** S-AB.
- **Result:** four MP3-player skins; beauty depended mainly on "identification"; usability and goodness changed with experience, beauty and hedonic attributes did not.
- **Limits:** four stimuli.
- **Relevance:** beauty and overall quality are different judgments and should be different scales.

### EV-VE-VX-2026-D015 — Willis & Todorov 100 ms face impressions (lead only)
- **Source:** Willis, J., & Todorov, A. (2006). First impressions: Making up your mind after a 100-ms exposure to a face. *Psychological Science*, 17(7), 592–598.
- **Grade:** R. Not retrieved.
- **Relevance:** often cited to legitimise rapid judgment; faces are not web pages.

---

## 4. Topic 2 — Complexity, prototypicality, fluency, interest and novelty

### EV-VE-VX-2026-D016 — Berlyne's inverted-U (lead only)
- **Source:** Berlyne, D. E. (1971). *Aesthetics and Psychobiology*. Appleton-Century-Crofts.
- **Grade:** R. Hedonic value is predicted to peak at intermediate arousal potential (complexity, novelty). The empirical status is carried by D018–D024.

### EV-VE-VX-2026-D017 — Empirical test of the Pleasure–Interest model
- **Source:** Graf, L. K. M., & Landwehr, J. R. (2017). Aesthetic pleasure versus aesthetic interest: The two routes to aesthetic liking. *Frontiers in Psychology*, 8, 15. <https://doi.org/10.3389/fpsyg.2017.00015>
- **Grade:** S-AB (open access; abstract only read).
- **Method/result:** abstract art; Study 1 was 3 (fluency) × 2 (processing style) × 2 (pleasure vs interest). Fluency → pleasure via a gut-level fluency experience; interest arises through **disfluency reduction** — disfluent stimuli that become more fluent with effort become interesting.
- **Limits:** abstract art, not interfaces; authors testing their own model.
- **Relevance:** mechanism candidate for "concept-led" sites: initial difficulty that resolves. Predicts a time-course difference (pleasure early, interest later) that the D03 exposure-duration protocol can test.

### EV-VE-VX-2026-D018 — MAYA: typicality and novelty jointly predict preference and suppress each other
- **Source:** Hekkert, P., Snelders, D., & van Wieringen, P. C. W. (2003). 'Most advanced, yet acceptable': Typicality and novelty as joint predictors of aesthetic preference in industrial design. *British Journal of Psychology*, 94(1), 111–124. <https://doi.org/10.1348/000712603762842147>
- **Grade:** S-AB.
- **Result:** three studies on consumer products. Zero-order correlations of typicality and of novelty with preference were not significant; each became highly significant with the other partialled out. Expertise did not change the relative weights (Study 2).
- **Limits:** physical products (R: e.g. telephones, kettles); correlational.
- **Relevance:** analysis rule — never test novelty or typicality alone; model both. Core support for `HY-BEAUTY-002`.

### EV-VE-VX-2026-D019 — Inverted-U for novelty in chairs
- **Source:** Hung, W.-K., & Chen, L.-L. (2012). Effects of novelty and its dimensions on aesthetic preference in product design. *International Journal of Design*, 6(2), 81–90. (No DOI in OpenAlex.)
- **Grade:** S-AB.
- **Result:** 88 chairs; moderate novelty rated most beautiful; trendiness, complexity and emotion each rose linearly with novelty.
- **Limits:** one product category, semantic differential.
- **Relevance:** confirming instance of the inverted-U for novelty.

### EV-VE-VX-2026-D020 — No meaningful complexity–beauty relation once complexity is decomposed
- **Source:** Nadal, M., Munar, E., Marty, G., & Cela-Conde, C. J. (2010). Visual complexity and beauty appreciation: Explaining the divergence of results. *Empirical Studies of the Arts*, 28(2), 173–191. <https://doi.org/10.2190/EM.28.2.d>
- **Grade:** S-AB.
- **Result:** 120 stimuli, 94 participants; "failed to detect any meaningful influence of complexity on beauty ratings"; three forms of complexity identified — amount/variety of elements, organisation, asymmetry.
- **Relevance:** **counter-evidence** to a single inverted-U; complexity is not one variable. Feature extractors must separate element count from disorganisation.

### EV-VE-VX-2026-D021 — The inverted-U can be an artefact of averaging opposite individual trends
- **Source:** Güçlütürk, Y., Jacobs, R. H. A. H., & van Lier, R. (2016). Liking versus complexity: Decomposing the inverted U-curve. *Frontiers in Human Neuroscience*, 10, 112. <https://doi.org/10.3389/fnhum.2016.00112>
- **Grade:** S-AB.
- **Result:** 30 participants, generated greyscale images; clustering showed one group liking less with complexity and another liking more; the aggregate looked like an inverted-U.
- **Limits:** small n; artificial stimuli.
- **Relevance:** **counter-evidence**; group-mean curves must be accompanied by per-participant slopes.

### EV-VE-VX-2026-D022 — Complexity raises arousal reliably, hedonic tone inconsistently
- **Source:** Marin, M. M., Lampatz, A., Wandl, M., & Leder, H. (2016). Berlyne revisited: Evidence for the multifaceted nature of hedonic tone in the appreciation of paintings and music. *Frontiers in Human Neuroscience*, 10, 536. <https://doi.org/10.3389/fnhum.2016.00536>
- **Grade:** S-AB (abstract truncated by the API at ~2,400 characters).
- **Result:** Experiment 1: 96 scenes, 96 cartoons, 96 paintings; 5 s exposure; 206 female participants. Complexity–arousal positive in all conditions; for scenes and cartoons no significant complexity–hedonic-tone association.
- **Limits:** female-only sample.
- **Relevance:** complex design may be arousing without being liked; measure arousal and valence separately.

### EV-VE-VX-2026-D023 — Review: order × complexity literature is "diffuse and contradictory"
- **Source:** Van Geert, E., & Wagemans, J. (2020). Order, complexity, and aesthetic appreciation. *Psychology of Aesthetics, Creativity, and the Arts*, 14(2), 135–154. <https://doi.org/10.1037/aca0000224>
- **Grade:** S-AB (review; no pooled estimate).
- **Relevance:** supports treating order and complexity as separate, interacting factors.

### EV-VE-VX-2026-D024 — For webpages: inverse linear, with the U-shape removed by cleaning confounds
- **Source:** Miniukovich, A., & Marchese, M. (2020). Relationship between visual complexity and aesthetics of webpages. *CHI '20*. <https://doi.org/10.1145/3313831.3376602>
- **Grade:** S-AB.
- **Result:** ratings re-collected for five previously used datasets; mixed, suggesting an inverse linear relationship with a weaker U-shaped sub-component; confounds included pages looking broken or archaic; controlling these "generally eliminates the u-shaped tendency", for a homogeneous English-speaking sample.
- **Limits:** ordinary web corpora; few or no deliberately art-directed sites.
- **Replication status:** this is a re-collection across five datasets — the strongest web-specific evidence found.
- **Relevance:** **falsifies a simple inverted-U for ordinary webpages.** Also shows legacy datasets are contaminated by datedness, which threatens any award-vs-control comparison using old captures.

### EV-VE-VX-2026-D025 — Music: 50 of 57 studies compatible with an inverted-U
- **Source:** Chmiel, A., & Schubert, E. (2017). Back to the inverted-U for music preference: A review of the literature. *Psychology of Music*, 45(6), 886–909. <https://doi.org/10.1177/0305735617697507>
- **Grade:** S-AB.
- **Result:** 50/57 (87.7 %) compatible, 5 mixed, 2 incompatible, under a "segmented" inverted-U reading.
- **Limits:** vote counting; "segmented" compatibility is permissive; different modality.
- **Relevance:** confirming side; shows the model is not dead, but also hard to falsify as stated.

### EV-VE-VX-2026-D026 — Mere exposure follows an inverted-U over repetitions
- **Source:** Montoya, R. M., Horton, R. S., Vevea, J. L., Citkowicz, M., & Lauber, E. A. (2017). A re-examination of the mere exposure effect. *Psychological Bulletin*, 143(5), 459–498. <https://doi.org/10.1037/bul0000085>
- **Grade:** S-AB.
- **Result:** 268 curve estimates from 81 articles; positive slope with negative quadratic term; held for visual but not auditory stimuli; authors conclude existing models do not account for the data.
- **Relevance:** liking rises then falls with repetition — relevant to return visits and to repeated-measures designs (order effects). Supports `HY-BEAUTY-014`.

### EV-VE-VX-2026-D027 — Typical designs win early, atypical designs win with exposure
- **Source:** Landwehr, J. R., Wentzel, D., & Herrmann, A. (2013). Product design for the long run: Consumer responses to typical and atypical designs at different stages of exposure. *Journal of Marketing*, 77(5), 92–107. <https://doi.org/10.1509/jm.11.0286>
- **Grade:** S-AB.
- **Result:** three studies, automobiles; typical liked more at low exposure, atypical at high exposure; Study 2 found the interaction in real sales data; Study 3 manipulated the constructs.
- **Limits:** cars; sales analysis is observational.
- **Relevance:** **important moderator**: a single brief-exposure test is biased against distinctive design. Requires a repeated-exposure arm.

### EV-VE-VX-2026-D028 — Felt fluency, not just objective fluency, predicts liking
- **Source:** Forster, M., Leder, H., & Ansorge, U. (2013). It felt fluent, and I liked it. *Emotion*, 13(2), 280–289. <https://doi.org/10.1037/a0030115>
- **Grade:** S-AB.
- **Result:** two experiments manipulating fluency by subliminal priming and by presentation duration; more fluent images liked more; effect stronger when analysed by felt fluency.
- **Relevance:** longer exposure itself raises fluency and liking — a confound between exposure duration and liking in the D03 protocol that must be modelled.

### EV-VE-VX-2026-D029 — Interest = novelty/complexity appraisal × coping potential
- **Source:** Silvia, P. J. (2005). What is interesting? Exploring the appraisal structure of interest. *Emotion*, 5(1), 89–102. <https://doi.org/10.1037/1528-3542.5.1.89>
- **Grade:** S-AB.
- **Result:** four experiments (polygons, art, poetry); interest predicted by novelty-complexity and by ability to understand; structure specific to interest, not enjoyment.
- **Relevance:** a testable account of when unconventional sites are interesting rather than confusing: comprehensibility must be measured alongside novelty.

### EV-VE-VX-2026-D030 — Moderate schema incongruity is evaluated most favourably
- **Source:** Meyers-Levy, J., & Tybout, A. M. (1989). Schema congruity as a basis for product evaluation. *Journal of Consumer Research*, 16(1), 39–54. <https://doi.org/10.1086/209192>
- **Grade:** S-AB.
- **Result:** three experiments; moderately incongruent products evaluated more favourably than congruent or extremely incongruent ones.
- **Limits:** verbal product descriptions (R); replication record across consumer research is mixed (R, unverified).
- **Relevance:** consumer-research counterpart of MAYA.

### EV-VE-VX-2026-D031 — Perceived complexity tracks structural element counts
- **Source:** Michailidou, E., Harper, S., & Bechhofer, S. (2008). Visual complexity and aesthetic perception of web pages. *SIGDOC '08*. <https://doi.org/10.1145/1456536.1456581>
- **Grade:** S-AB (no coefficients in abstract).
- **Relevance:** supports DOM-derived complexity proxies; weak evidence.

### EV-VE-VX-2026-D032 — Screenshot complexity metrics explain up to half of rating variance
- **Source:** Miniukovich, A., & De Angeli, A. (2014). Quantification of interface visual complexity. *AVI '14*. <https://doi.org/10.1145/2598153.2598173>
- **Grade:** S-AB.
- **Result:** six metrics over five determinants; explained up to 51 % of aesthetics and 50 % of complexity ratings for immediate impressions. The paper **assumes** complexity determinants also determine aesthetics.
- **Relevance:** baseline features (clutter, symmetry, contour density, figure–ground contrast, colour variability).

### EV-VE-VX-2026-D033 — Bornstein's exposure meta-analysis (lead only)
- **Source:** Bornstein, R. F. (1989). Exposure and affect: Overview and meta-analysis of research, 1968–1987. *Psychological Bulletin*, 106(2), 265–289. <https://doi.org/10.1037/0033-2909.106.2.265>
- **Grade:** S-AB for existence (OpenAlex returned only a French summary without numbers); effect sizes R, not recorded.

---

## 5. Topic 3 — Measurement instruments, pairwise models, rater agreement

### EV-VE-VX-2026-D034 — VisAWI-S: four-item short form
- **Source:** Moshagen, M., & Thielsch, M. T. (2013). A short version of the visual aesthetics of websites inventory. *Behaviour & Information Technology*, 32(12), 1305–1311. <https://doi.org/10.1080/0144929X.2012.694910>
- **Grade:** S-AB (the item count of four is R; not in the abstract).
- **Result:** three studies, 1,673 participants; single dimension; good approximation of the full VisAWI; strong relation to overall appeal, weaker to usability/content, no significant relation to mood; related to revisit intention.
- **Limits:** developed in German-speaking samples (R); measures general appeal, not originality or art direction.
- **Relevance:** candidate covariate in D03; does not measure "excellence".

### EV-VE-VX-2026-D035 — VisAWI cut-point of 4.5 on a 7-point scale
- **Source:** Hirschfeld, G., & Thielsch, M. T. (2015). Establishing meaningful cut points for online user ratings. *Ergonomics*, 58(2), 310–320. <https://doi.org/10.1080/00140139.2014.965228>
- **Grade:** S-AB.
- **Result:** two studies, 972 participants; ROC against global ratings and rankings; 4.5 proposed as a reasonable goal; cut-points "variable, but only within a certain range".
- **Relevance:** a floor, not an excellence threshold.

### EV-VE-VX-2026-D036 — UEQ short form
- **Source:** Schrepp, M., Hinderks, A., & Thomaschewski, J. (2017). Design and evaluation of a short version of the User Experience Questionnaire (UEQ-S). *IJIMAI*, 4(6), 103–108. <https://doi.org/10.9781/ijimai.2017.09.001>
- **Grade:** S-AB.
- **Result:** UEQ is a 26-item semantic differential (3–5 min); UEQ-S has 8 items; "first validations".
- **Limits:** reliability coefficients not in abstract. Original UEQ paper (Laugwitz, Held & Schrepp 2008, <https://doi.org/10.1007/978-3-540-89350-9_6>) had no abstract in OpenAlex — its scale structure (attractiveness, perspicuity, efficiency, dependability, stimulation, novelty) is **R**.
- **Relevance:** UEQ's "novelty" and "stimulation" scales are the nearest validated items to originality.

### EV-VE-VX-2026-D037 — AttrakDiff (lead only)
- **Source:** Hassenzahl, M., Burmester, M., & Koller, F. (2003). AttrakDiff. In *Mensch & Computer 2003*.
- **Grade:** R. Pragmatic quality, hedonic quality (identity, stimulation), attractiveness as 7-point semantic differentials. Not retrieved; D014 is the nearest retrieved source for the constructs.

### EV-VE-VX-2026-D038 — UX studies often use unvalidated self-made questionnaires
- **Source:** Bargas-Avila, J. A., & Hornbæk, K. (2011). Old wine in new bottles or novel challenges. *CHI '11*. <https://doi.org/10.1145/1978942.1979336>
- **Grade:** S-AB.
- **Result:** 51 publications (2005–2009), 66 studies; "many studies use self-developed questionnaires without providing items or statistical validations".
- **Relevance:** the provisional Visual Excellence Index is exactly such an instrument until validated; say so.

### EV-VE-VX-2026-D039 — Private taste is about as strong as shared taste (faces)
- **Source:** Hönekopp, J. (2006). Once more: Is beauty in the eye of the beholder? *JEP: Human Perception and Performance*, 32(2), 199–209. <https://doi.org/10.1037/0096-1523.32.2.199>
- **Grade:** S-AB.
- **Result:** three experiments; private taste "about as powerful as" shared taste; argues that high Cronbach's alpha across raters was misread as agreement.
- **Relevance:** **measurement rule** — alpha/ICC(k) of a rater panel rises with panel size and says nothing about how much two individuals agree. Report single-rater ICC and variance components.

### EV-VE-VX-2026-D040 — Private taste is larger for cultural artefacts
- **Source:** Leder, H., Goller, J., Rigotti, T., & Forster, M. (2016). Private and shared taste in art and face appreciation. *Frontiers in Human Neuroscience*, 10, 155. <https://doi.org/10.3389/fnhum.2016.00155>
- **Grade:** S-AB.
- **Result:** 95 women, 100 abstract artworks, 100 faces; private taste 75 % for abstract art versus 40 % for faces.
- **Limits:** female-only; abstract art is an extreme case.
- **Relevance:** websites are cultural artefacts; expect substantial private taste. No retrieved study reports this decomposition for websites (gap, D096).

### EV-VE-VX-2026-D041 — Shared taste is higher for natural than for human-made domains
- **Sources:** Vessel, E. A., & Rubin, N. (2010). Beauty and the beholder. *Journal of Vision*, 10(2), 18. <https://doi.org/10.1167/10.2.18> (S-AB). Vessel, E. A., Maurer, N., Denker, A. H., & Starr, G. G. (2018). Stronger shared taste for natural aesthetic domains than for artifacts of human culture. *Cognition*, 179, 121–131. <https://doi.org/10.1016/j.cognition.2018.06.009> (S-SN).
- **Result:** 2010: individually reliable preferences but much lower across-observer agreement for abstract than real-world images. 2018 (search summary): faces and landscapes high shared taste; architecture and artworks strong individual differences; within-subject replication for landscapes vs exterior architecture with no difference in reliability.
- **Relevance:** low agreement on design is expected and is **not** rater noise if within-rater reliability is high. D03 therefore includes a retest subset.

### EV-VE-VX-2026-D042 — Forced-choice pairwise comparison has the smallest measurement variance
- **Source:** Mantiuk, R. K., Tomaszewska, A., & Mantiuk, R. (2012). Comparison of four subjective methods for image quality assessment. *Computer Graphics Forum*, 31(8), 2478–2491. <https://doi.org/10.1111/j.1467-8659.2012.03188.x>
- **Grade:** S-AB.
- **Result:** single-stimulus, double-stimulus, forced-choice pairwise and similarity judgments compared; forced-choice pairwise gave the smallest variance and was most time-efficient for a moderate number of conditions.
- **Limits:** image **quality** (distortion), not aesthetic preference; transfer assumed.
- **Relevance:** method choice for D03 part (c).

### EV-VE-VX-2026-D043 — Scaling pairwise data: outliers, confidence intervals, priors
- **Source:** Perez-Ortiz, M., & Mantiuk, R. K. (2017). A practical guide and software for analysing pairwise comparison experiments. arXiv:1712.03686. <https://doi.org/10.48550/arXiv.1712.03686>
- **Grade:** S-AB.
- **Result:** describes Thurstone-style scaling with outlier analysis, confidence intervals, statistical testing, and a prior that reduces error with few observers.
- **Relevance:** analysis template; cross-check for the Bradley–Terry fit.

### EV-VE-VX-2026-D044 — Crowd-BT: annotator quality and active pair selection
- **Source:** Chen, X., Bennett, P. N., Collins-Thompson, K., & Horvitz, E. (2013). Pairwise ranking aggregation in a crowdsourced setting. *WSDM '13*. <https://doi.org/10.1145/2433396.2433420>
- **Grade:** S-AB.
- **Relevance:** option for incomplete designs. Caution: down-weighting "low-quality" annotators presumes a single true ranking, which D039–D041 dispute for aesthetics.

### EV-VE-VX-2026-D045 — Bradley–Terry and Thurstone models (leads only)
- **Sources:** Bradley, R. A., & Terry, M. E. (1952). Rank analysis of incomplete block designs I. *Biometrika*, 39, 324–345. Thurstone, L. L. (1927). A law of comparative judgment. *Psychological Review*, 34, 273–286.
- **Grade:** R. Standard models; not retrieved (the OpenAlex query returned an unrelated paper).

### EV-VE-VX-2026-D046 — ICC reporting guideline and interpretation bands
- **Source:** Koo, T. K., & Li, M. Y. (2016). A guideline of selecting and reporting intraclass correlation coefficients for reliability research. *Journal of Chiropractic Medicine*, 15(2), 155–163. <https://doi.org/10.1016/j.jcm.2016.02.012>
- **Grade:** S-AB.
- **Result:** ten ICC forms; report model, type, definition; based on the 95 % CI, < 0.5 poor, 0.5–0.75 moderate, 0.75–0.9 good, > 0.9 excellent.
- **Limits:** clinical-measurement convention; thresholds are conventions, not laws.
- **Relevance:** reporting standard for WP9.

### EV-VE-VX-2026-D047 — Art experts and non-experts: low single-rater agreement, different weighting of originality
- **Source:** Hekkert, P., & van Wieringen, P. C. W. (1996). Beauty in the eye of expert and nonexpert beholders. *American Journal of Psychology*, 109(3), 389–407. <https://doi.org/10.2307/1423013>
- **Grade:** S-AB.
- **Result:** intraclass coefficients for originality, craftsmanship, quality were .17, .21, .22 (experts) and .19, .08, .16 (non-experts). Groups agreed on originality, not on craftsmanship or quality. Originality–quality correlation r = .88 for experts versus r = .40 for non-experts.
- **Limits:** artworks by young artists; 1996; small sets (10–20 slides).
- **Relevance:** **directly relevant to award juries**: experts equate quality with originality far more than laypeople do. Predicts juror–visitor divergence.

### EV-VE-VX-2026-D048 — Designers' intended impressions are not reliably received by users
- **Source:** Park, S., Choi, D., & Kim, J. (2004). Critical factors for the aesthetic fidelity of web pages. *Interacting with Computers*, 16(2), 351–376. <https://doi.org/10.1016/j.intcom.2003.07.001>
- **Grade:** S-AB (no quantities in abstract).
- **Result:** "aesthetic fidelity" = degree to which users feel the impression designers intended; related to variability of user perception and appropriateness of visual elements.
- **Relevance:** defines a measurable construct — intended-versus-received emotion — used in D03 part (c) as "emotional fit".

### EV-VE-VX-2026-D049 — Professional designers disagree substantially on UI pairwise preference
- **Source:** DesignPref: Capturing Personal Preferences in Visual Design Generation. arXiv:2511.20513 (2025). <https://arxiv.org/html/2511.20513v1>
- **Grade:** S-FT (HTML; author list not captured in the retrieved text).
- **Result:** 12,000 pairwise comparisons of generated UI designs by 20 professional designers; Krippendorff's alpha = 0.25 for binary preference; 28.5 % of comparisons had very high pairwise disagreement as reported; disagreement attributed to differing weights on design aspects.
- **Limits:** preprint; AI-generated UIs, not award work.
- **Relevance:** **ceiling on any judge model**; majority-vote "ground truth" is not well defined.

### EV-VE-VX-2026-D050 — Twelve designers rating UI pairs: alpha = 0.37
- **Source:** Wu, J., Peng, Y.-H., Li, A., Swearngin, A., Bigham, J. P., & Nichols, J. (2024). UIClip: A data-driven model for assessing user interface design. *UIST '24*. <https://doi.org/10.1145/3654777.3676408>; arXiv HTML read: <https://arxiv.org/html/2404.12500v1>
- **Grade:** S-FT for the reliability figure; S-AB for the headline claim.
- **Result:** about 1,200 ratings, 892 usable pairs, from 12 designers; Krippendorff's alpha on 10 common pairs = 0.37, attributed by the authors to subjectivity and platform familiarity. UIClip had the highest agreement with the designers' rankings among baselines including proprietary VLMs.
- **Limits:** alpha estimated on 10 pairs; mobile UIs.
- **Relevance:** second independent indication that designer agreement on UI quality is low.

---

## 6. Topic 4 — Memorability

### EV-VE-VX-2026-D051 — Memorability is a stable image property, and aesthetic images are *less* memorable
- **Source:** Isola, P., Xiao, J., Parikh, D., Torralba, A., & Oliva, A. (2014). What makes a photograph memorable? *IEEE TPAMI*, 36(7), 1469–1482. <https://doi.org/10.1109/TPAMI.2013.200>. Full text read: <https://people.csail.mit.edu/torralba/publications/Isola_memorabilityPhotos_PAMI2014.pdf>. Conference version: Isola et al. (2011), *CVPR*, <https://doi.org/10.1109/CVPR.2011.5995721> (S-AB).
- **Grade:** S-FT.
- **Method:** repeat-detection "memory game" on Mechanical Turk; 2,222 target photographs among 8,220 fillers; 665 workers; each target scored by 78 participants on average; split-half consistency analysis. Aesthetics and interestingness judged in a separate task ("Is this an aesthetic image?").
- **Result:** memorability consistent across observers and delays. Aesthetics and interestingness strongly correlated with each other (ρ = 0.85) but **negatively** with memorability: ρ = −0.36 (aesthetics), ρ = −0.23 (interestingness). The eight most aesthetic images had mean memorability 57 %; the eight most interesting, 70 % (figure captions). People's intuitions about what is memorable were poor.
- **Limits:** scene photographs; delays of minutes; recognition of the exact image, not recall of a brand or message; binary aesthetic judgment.
- **Replication:** consistency replicated at scale (D052) and at longer delays (D054).
- **Relevance:** **strongest counter-evidence** to "beautiful → memorable". Memorability must be measured, never inferred from aesthetic scores.

### EV-VE-VX-2026-D052 — LaMem: little to no aesthetics–memorability correlation; awe images among the least memorable
- **Source:** Khosla, A., Raju, A. S., Torralba, A., & Oliva, A. (2015). Understanding and predicting image memorability at a large scale. *ICCV 2015*. <https://doi.org/10.1109/ICCV.2015.275>. Full text read: <https://people.csail.mit.edu/khosla/papers/iccv2015_khosla.pdf>
- **Grade:** S-FT.
- **Result:** 60,000 images; model rank correlation 0.64 against human consistency 0.68. Aesthetic score (AVA subset) and memorability have "little to no correlation". Images evoking disgust were more memorable than most other emotions; images portraying **awe and contentment tended to be the least memorable**. Most-memorable quartile had higher popularity scores.
- **Limits:** natural photographs; emotion labels from an affective-image dataset; "awe" there is mostly scenic vistas.
- **Relevance:** challenges the assumption that wonder produces recall. The awe result may be a content confound (landscapes are mutually similar) rather than an emotion effect — untested for designed pages.

### EV-VE-VX-2026-D053 — Face memorability is intrinsic and not reducible to rated traits
- **Source:** Bainbridge, W. A., Isola, P., & Oliva, A. (2013). The intrinsic memorability of face photographs. *JEP: General*, 142(4), 1323–1334. <https://doi.org/10.1037/a0033872>
- **Grade:** S-AB.
- **Result:** consistent across observers; 20 traits (including atypicality, kindness, trustworthiness) contribute but do not suffice to explain variance.
- **Relevance:** distinctiveness helps but does not fully explain memorability.

### EV-VE-VX-2026-D054 — Memorability rankings hold at 20 minutes, one day and one week
- **Source:** Goetschalckx, L., Moors, P., & Wagemans, J. (2018). Image memorability across longer time intervals. *Memory*, 26(5), 581–588. <https://doi.org/10.1080/09658211.2017.1383435>
- **Grade:** S-AB.
- **Result:** conventional long-term recognition task; consistency in line with earlier work and **increasing** with retention interval; consistency versus number of responses follows Spearman–Brown; raw scores decline log-linearly, memorable images decline less.
- **Relevance:** supports the D03 retention intervals and a log-time analysis; Spearman–Brown gives the responses-per-stimulus arithmetic.

### EV-VE-VX-2026-D055 — Unique visualization types are more memorable than common charts
- **Source:** Borkin, M. A., Vo, A. A., Bylinskii, Z., Isola, P., Sunkavalli, S., Oliva, A., & Pfister, H. (2013). What makes a visualization memorable? *IEEE TVCG*, 19(12), 2306–2315. <https://doi.org/10.1109/TVCG.2013.234>
- **Grade:** S-AB.
- **Result:** 2,070 single-panel visualizations; memorability scores for hundreds via Mechanical Turk; observers consistent; colour and human-recognisable objects increase memorability; "common graphs are less memorable than unique visualization types".
- **Limits:** recognition of the image, not of the data; brief exposure.
- **Relevance:** closest designed-artefact analogue; confirming evidence for distinctiveness → recognition.

### EV-VE-VX-2026-D056 — Recognition and recall of visualizations; titles and text carry the message
- **Source:** Borkin, M. A., Bylinskii, Z., Kim, N. W., Bainbridge, C. M., Yeh, C. S., Borkin, D., Pfister, H., & Oliva, A. (2016). Beyond memorability: Visualization recognition and recall. *IEEE TVCG*, 22(1), 519–528. <https://doi.org/10.1109/TVCG.2015.2467732>
- **Grade:** S-AB.
- **Result:** 393 visualizations; eye movements of 33 participants; thousands of text descriptions; titles and supporting text should carry the message; pictograms do not interfere and can improve recognition; redundancy helps; visualizations memorable at a glance also conveyed their message.
- **Relevance:** template for scoring free recall by content coding; recognising an image and recalling what it was about are separate outcomes.

### EV-VE-VX-2026-D057 — Embellished charts recalled better after 2–3 weeks, with no accuracy cost
- **Source:** Bateman, S., Mandryk, R. L., Gutwin, C., Genest, A., McDine, D., & Brooks, C. (2010). Useful junk? *CHI '10*. <https://doi.org/10.1145/1753326.1753716>
- **Grade:** S-AB.
- **Limits:** small sample and few charts (R: about 20 participants, 14 charts — unverified); one illustrator's style; criticised by minimalists (R).
- **Relevance:** only retrieved study with a **weeks-long** delay on designed stimuli; supports including a days-scale interval.

### EV-VE-VX-2026-D058 — Picture recognition capacity is very large and detailed
- **Sources:** Standing, L. (1973). Learning 10,000 pictures. *QJEP*, 25(2), 207–222. <https://doi.org/10.1080/14640747308400340> (S-AB). Brady, T. F., Konkle, T., Alvarez, G. A., & Oliva, A. (2008). Visual long-term memory has a massive storage capacity for object details. *PNAS*, 105(38), 14325–14329. <https://doi.org/10.1073/pnas.0803390105> (S-AB).
- **Result:** Standing: recognition capacity for pictures "almost limitless" under appropriate conditions; pictures exceed words. Brady: 2,500 objects over 5.5 h; two-alternative accuracy 92 % (novel category foil), 88 % (same category), 87 % (same object, different state).
- **Relevance:** **design warning** — old/new recognition with dissimilar foils will be near ceiling and uninformative. Foils must be same-genre, and same-site-different-state where possible.

### EV-VE-VX-2026-D059 — Semantic features predict memorability more than perceptual ones; typicality relation is not simple
- **Source:** Kramer, M. A., Hebart, M. N., Baker, C. I., & Bainbridge, W. A. (2023). The features underlying the memorability of objects. *Science Advances*, 9(17), eadd2981. <https://doi.org/10.1126/sciadv.add2981>
- **Grade:** S-AB.
- **Result:** more than 1 million memory ratings for 26,107 object images; semantic features stronger than perceptual; memorability–typicality relation "more complex than a simple positive or negative association".
- **Relevance:** **counter-evidence to a naive von Restorff reading**: atypical is not uniformly better remembered. What a page is *about* may matter more than how it looks.

### EV-VE-VX-2026-D060 — Context and observer state modulate memorability
- **Source:** Bylinskii, Z., Isola, P., Bainbridge, C., Torralba, A., & Oliva, A. (2015). Intrinsic and extrinsic effects on image memorability. *Vision Research*, 116, 165–178. <https://doi.org/10.1016/j.visres.2015.03.005>
- **Grade:** S-SN (no abstract in OpenAlex; search summary of the PubMed abstract, <https://pubmed.ncbi.nlm.nih.gov/25796976/>, not fetched).
- **Result (summary):** image context and observer behaviour (eye movements) add to intrinsic memorability; distinctiveness relative to the surrounding set matters (R for the last clause).
- **Relevance:** memorability of a site depends on what else was seen in the session — the study set composition is a manipulated variable, not a nuisance.

### EV-VE-VX-2026-D061 — von Restorff isolation effect (lead only)
- **Source:** Hunt, R. R. (1995). The subtlety of distinctiveness: What von Restorff really did. *Psychonomic Bulletin & Review*, 2(1), 105–112. <https://doi.org/10.3758/BF03214414>
- **Grade:** R (record exists in OpenAlex; no abstract). Recalled content: isolation effects occur even when the isolate appears early, so the effect is not simply surprise; distinctiveness is relative to context.

### EV-VE-VX-2026-D062 — Salient banners are often missed: distinctiveness versus blindness
- **Source:** Sun, Y., Lim, K. H., & Peng, J. Z. (2013). Solving the distinctiveness–blindness debate: A unified model for understanding banner processing. *JAIS*, 14(2), 49–71. <https://doi.org/10.17705/1jais.00324>
- **Grade:** S-AB (conceptual model, no data).
- **Relevance:** visual salience does not guarantee attention or memory once users have learned to suppress a pattern; habituation and task type moderate. Applies to hero animations that resemble advertising.

### EV-VE-VX-2026-D063 — Website / brand memorability from page design: gap
- **Grade:** U. Searches of OpenAlex ("website memorability recognition memory for web page screenshots", "brand recall website design distinctiveness memory experiment") and arXiv (`all:"website" AND all:memorability`) on 2026-12-19 returned no controlled study of how visual design affects later recognition or recall of websites. Returned items concerned password memorability, usability-questionnaire "memorability", or page thumbnails for re-finding (Teevan et al. 2009, <https://doi.org/10.1145/1518701.1519008>, S-AB).
- **Relevance:** the programme's memorability claims have **no direct web evidence**; everything is transferred from photographs, faces, objects and charts. Absence in two indexes is not proof of absence.

---

## 7. Topic 5 — Emotion, awe, trust and colour

### EV-VE-VX-2026-D064 — PAD regression for colour: saturation and brightness dominate, not hue
- **Source:** Valdez, P., & Mehrabian, A. (1994). Effects of color on emotions. *JEP: General*, 123(4), 394–409. <https://doi.org/10.1037/0096-3445.123.4.394>
- **Grade:** S-AB.
- **Result:** Munsell chips; Pleasure = .69B + .22S; Arousal = −.31B + .60S; Dominance = −.76B + .32S (standardised; B brightness, S saturation). Blue to purple hues most pleasant; yellow and green-yellow least.
- **Limits:** isolated chips, US students (R), 1994; not colours in a composition.
- **Relevance:** hue-meaning folklore is weaker than lightness/chroma effects. PAD (Mehrabian & Russell 1974) itself is R.

### EV-VE-VX-2026-D065 — SAM and PrEmo (leads only)
- **Sources:** Bradley, M. M., & Lang, P. J. (1994). Measuring emotion: The Self-Assessment Manikin and the semantic differential. *J. Behav. Ther. Exp. Psychiatry*, 25(1), 49–59. <https://doi.org/10.1016/0005-7916(94)90063-9>. Desmet, P. M. A. (2003). Measuring emotion: Development and application of an instrument to measure emotional responses to products. In *Funology*. <https://doi.org/10.1007/1-4020-2967-5_12>
- **Grade:** R for content (both exist in OpenAlex without abstracts). Recalled: SAM is a pictorial 9-point valence/arousal/dominance scale; PrEmo uses animated characters for a set of positive and negative product emotions.
- **Relevance:** candidate instruments; licensing and exact item sets must be checked before use.

### EV-VE-VX-2026-D066 — Awe: vastness and need for accommodation; AWE-S
- **Sources:** Keltner, D., & Haidt, J. (2003). Approaching awe, a moral, spiritual, and aesthetic emotion. *Cognition & Emotion*, 17(2), 297–314. <https://doi.org/10.1080/02699930302297> (S-AB). Yaden, D. B., et al. (2019). The development of the Awe Experience Scale (AWE-S). *Journal of Positive Psychology*, 14(4), 474–488. <https://doi.org/10.1080/17439760.2018.1484940> (S-AB).
- **Result:** two central appraisals (perceived vastness; need for accommodation). AWE-S: Study 1 N = 501, six factors, α ≥ .80 per factor; Study 2 N = 636, CFI = .905, RMSEA = .054.
- **Limits:** AWE-S was built on recalled intense life experiences, not on seconds of screen viewing; 30 items (R) is long for a per-stimulus measure.
- **Relevance:** "wonder" has a definable appraisal structure; whether any website reaches it is untested. A two-item probe (vastness, accommodation) is a design choice, not a validated scale.

### EV-VE-VX-2026-D067 — Credibility elements: large survey
- **Source:** Fogg, B. J., et al. (2001). What makes Web sites credible? A report on a large quantitative study. *CHI '01*. <https://doi.org/10.1145/365024.365037>
- **Grade:** S-AB.
- **Result:** over 1,400 participants (US and Europe) rated 51 elements; credibility increased by "real-world feel", ease of use, expertise, trustworthiness, tailoring; reduced by commercial implications and amateurism.
- **Limits:** stated beliefs about elements, not responses to real sites; 2001.
- **Relevance:** complements `EV-BDE-011`. "Amateurism" hurting credibility is a floor effect; it does not show that exceptional polish adds credibility beyond competent.

### EV-VE-VX-2026-D068 — Design appeal drives rejection; content drives selection
- **Source:** Sillence, E., Briggs, P., Fishwick, L., & Harris, P. (2004). Trust and mistrust of online health sites. *CHI '04*. <https://doi.org/10.1145/985692.985776>
- **Grade:** S-AB.
- **Result:** 15 women over four weeks; staged model — design appeal predicted rejection (mistrust), credibility and personalisation of content predicted selection (trust).
- **Limits:** n = 15, qualitative, health.
- **Relevance:** design as a gate rather than a driver; consistent with a threshold model of polish.

### EV-VE-VX-2026-D069 — Trust cues can reduce discrimination between good and bad vendors
- **Source:** Riegelsberger, J., Sasse, M. A., & McCarthy, J. D. (2003). Shiny happy people building trust? *CHI '03*. <https://doi.org/10.1145/642611.642634>
- **Grade:** S-AB.
- **Result:** 115 participants, 12 e-commerce sites, financially incentivised trust measure; photos had no significant average effect, but reduced participants' ability to tell reputable from disreputable vendors.
- **Relevance:** **ethical counter-evidence** — appearance-based trust can be miscalibrated trust. Excellence metrics must not reward unwarranted trust.

### EV-VE-VX-2026-D070 — Colour–emotion associations: broadly shared, locally modulated
- **Source:** Jonauskaite, D., et al. (2020). Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity. *Psychological Science*, 31(10), 1245–1260. <https://doi.org/10.1177/0956797620948810>
- **Grade:** S-AB.
- **Result:** 4,598 participants, 30 nations, 22 languages; 20 emotion concepts × 12 colour **terms**; average pattern similarity r = .88; nation predicted associations beyond the universal pattern.
- **Limits:** colour words, not seen colours; associations, not felt emotion.
- **Relevance:** supports cautious cross-cultural defaults; does not show that a palette induces an emotion.

### EV-VE-VX-2026-D071 — Colour preferences are not universal
- **Sources:** Taylor, C., Clifford, A., & Franklin, A. (2013). Color preferences are not universal. *JEP: General*, 142(4), 1015–1027. <https://doi.org/10.1037/a0030273> (S-AB; OpenAlex lists the second author as Grandison). Palmer, S. E., & Schloss, K. B. (2010). An ecological valence theory of human color preference. *PNAS*, 107(19), 8877–8882. <https://doi.org/10.1073/pnas.0906172107> (S-AB).
- **Result:** British and Himba preferences "share few characteristics"; no single model fit both. Palmer & Schloss: preferences follow affect toward colour-associated objects.
- **Relevance:** **counter-evidence** to universal palette rules; preference is learned association.

### EV-VE-VX-2026-D072 — Colour-psychology effects are small, heterogeneous and shrinking
- **Sources:** Elliot, A. J., & Maier, M. A. (2014). Color psychology. *Annual Review of Psychology*, 65, 95–120. <https://doi.org/10.1146/annurev-psych-010213-115035> (S-AB). Lehmann, G. K., Elliot, A. J., & Calin-Jageman, R. J. (2018). Meta-analysis of the effect of red on perceived attractiveness. *Evolutionary Psychology*, 16(4). <https://doi.org/10.1177/1474704918802412> (S-AB).
- **Result:** review calls the literature "at a nascent stage" needing work on boundary conditions before recommendations. Meta-analysis: d = 0.26 [0.12, 0.40] (men rating women, N = 2,961, I² = 89 %) and d = 0.13 [0.01, 0.25] (women rating men, N = 2,739), with evidence of upward bias, decline over time, and smaller effects in preregistered studies.
- **Relevance:** quality benchmark for colour–emotion claims: treat single-study colour effects as unreliable.

### EV-VE-VX-2026-D073 — Website colour appeal across cultures (lead only)
- **Source:** Cyr, D., Head, M., & Larios, H. (2010). Colour appeal in website design within and across cultures. *IJHCS*, 68(1–2), 1–21. <https://doi.org/10.1016/j.ijhcs.2009.08.005>
- **Grade:** R (exists in OpenAlex; no abstract). Recalled: Canada, Germany, Japan; colour appeal related to trust and satisfaction with cultural differences. Unverified.

---

## 8. Topic 6 — Attention, saliency and hierarchy

### EV-VE-VX-2026-D074 — FiWI: webpage-specific saliency dataset
- **Source:** Shen, C., & Zhao, Q. (2014). Webpage saliency. *ECCV 2014*, LNCS 8695, 33–46. <https://doi.org/10.1007/978-3-319-10584-0_3>. Project page listed: <https://www-users.cse.umn.edu/~qzhao/webpage_saliency.html>
- **Grade:** S-SN (PDF download timed out; details from a search summary).
- **Result:** 149 webpages (pictorial, textual, mixed), free viewing by 11 subjects aged 21–25. Model accuracy figures **not retrieved**.
- **Limits:** 11 observers; free viewing; 2014 pages.
- **Relevance:** small ground truth; free-viewing saliency is not task attention.

### EV-VE-VX-2026-D075 — Classic saliency fits mobile UIs weakly; expectations and location dominate
- **Source:** Leiva, L. A., Xue, Y., Bansal, A., Tavakoli, H. R., Köroğlu, T., Du, J., Dayama, N. R., & Oulasvirta, A. (2020). Understanding visual saliency in mobile user interfaces. *MobileHCI '20*. <https://doi.org/10.1145/3379503.3403557>
- **Grade:** S-AB.
- **Result:** 30 participants, 193 mobile UIs; strong bias to top-left, text and images; bottom-up features such as colour or size "affected saliency less"; classic parameter-free models "showed a weak fit"; data-driven models improved when trained on the dataset (NSS 0.66 → 0.84).
- **Relevance:** **counter-evidence** to using an off-the-shelf saliency map as a hierarchy score.

### EV-VE-VX-2026-D076 — UEyes: saliency differs across UI types
- **Source:** Jiang, Y., Leiva, L. A., Rezazadegan Tavakoli, H., Houssel, P. R. B., Kylmälä, J., & Oulasvirta, A. (2023). UEyes: Understanding visual saliency across user interface types. *CHI '23*. <https://doi.org/10.1145/3544548.3581096>
- **Grade:** S-AB.
- **Result:** 62 participants, 1,980 screenshots across webpage, desktop, mobile, poster; biases in colour, location and gaze direction differ by type; dataset and models public.
- **Relevance:** best available public ground truth for validating a hierarchy proxy before using it on the corpus.

### EV-VE-VX-2026-D077 — A saliency model predicts fixations on web pages (confirming)
- **Source:** Still, J. D., & Masciocchi, C. M. (2010). A saliency model predicts fixations in web interfaces. *MDDAUI 2010*, CEUR Workshop Proceedings. (No DOI.)
- **Grade:** S-AB.
- **Result:** 50 screenshots; model predicted fixated locations above chance; proposed as a cheaper alternative to eye tracking.
- **Limits:** workshop paper; above chance is not accurate; no effect size in abstract.

### EV-VE-VX-2026-D078 — Task changes viewing of web pages in ways feature re-weighting cannot explain
- **Source:** Betz, T., Kietzmann, T. C., Wilming, N., & König, P. (2010). Investigating task-dependent top-down effects on overt visual attention. *Journal of Vision*, 10(3), 15. <https://doi.org/10.1167/10.3.15>
- **Grade:** S-AB.
- **Result:** web pages viewed under free viewing, content awareness and information search; significant task differences with only minor changes in feature–fixation correlations; supports a strong top-down account.
- **Relevance:** hierarchy must be evaluated per task; a single saliency map cannot represent it.

### EV-VE-VX-2026-D079 — Salience models fail outside free picture viewing
- **Source:** Tatler, B. W., Hayhoe, M. M., Land, M. F., & Ballard, D. H. (2011). Eye guidance in natural vision: Reinterpreting salience. *Journal of Vision*, 11(5), 5. <https://doi.org/10.1167/11.5.5>
- **Grade:** S-AB (review/critique).
- **Result:** salience schemes "can fail dramatically" in natural task performance; gaze better explained by reward and uncertainty reduction.

### EV-VE-VX-2026-D080 — Buscher et al.: 20 users, 361 pages, task-dependent attention
- **Source:** Buscher, G., Cutrell, E., & Morris, M. R. (2009). What do you see when you're surfing? Using eye tracking to predict salient regions of web pages. *CHI '09*. Listed: <https://www.microsoft.com/en-us/research/publication/what-do-you-see-when-youre-surfing-using-eye-tracking-to-predict-salient-regions-of-web-pages/> (not fetched).
- **Grade:** S-SN.
- **Result (summary):** information-foraging and page-recognition tasks; location-based regularities dependent on task and demographics.

### EV-VE-VX-2026-D081 — Importance models trained on clicks and annotations, not eye movements
- **Sources:** Bylinskii, Z., et al. (2017). Learning visual importance for graphic designs and data visualizations. *UIST '17*. <https://doi.org/10.1145/3126594.3126653> (S-AB). Fosco, C., et al. (2020). Predicting visual importance across graphic design types. *UIST '20*. <https://doi.org/10.1145/3379337.3415825> (S-AB).
- **Result:** neural models trained on crowdsourced importance for hundreds of designs; UMSI unifies posters, infographics, mobile UIs and natural images; Imp1k dataset.
- **Limits:** "importance" is an annotation construct; agreement with eye tracking is analysed but no figure is in the abstracts.
- **Relevance:** candidate proxy; must be validated against D076 before use.

### EV-VE-VX-2026-D082 — Concentrated early attention correlates with higher rated aesthetics
- **Source:** Gu, Z., Jin, C., Dong, Z., & Chang, D. (2018). Predicting webpage aesthetics with heatmap entropy. arXiv:1803.01537. <http://arxiv.org/abs/1803.01537v1>
- **Grade:** S-AB (arXiv abstract via API).
- **Result:** 30 observers, 40 pages shown 3 s each; relative visual-attention entropy correlated r = −0.65 with perceived aesthetics; about 85 % accuracy separating good- from bad-looking pages.
- **Limits:** preprint; 40 pages; real eye-tracking entropy, not predicted saliency; good/bad extremes.
- **Relevance:** the only retrieved evidence linking focal hierarchy to appeal; motivates the saliency-entropy hypothesis and shows the link was established with **measured** gaze.

### EV-VE-VX-2026-D083 — F-pattern is a failure mode of unformatted text, not a layout law
- **Source:** Pernice, K. (2017). F-shaped pattern of reading on the web: Misunderstood, but still relevant (even on mobile). Nielsen Norman Group. <https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/>
- **Grade:** S-FT (practitioner article; not peer reviewed; underlying data unpublished).
- **Result:** pattern identified in 2006; occurs when a page has unformatted text, the user wants efficiency and is not interested enough to read fully; other patterns named (layer-cake, spotted, marking, bypassing, commitment); described as bad for users and businesses; good formatting prevents it. The 2006 sample size (R: 232 users) is not on the page.
- **Relevance:** **critique** — designing "for the F" misreads the source. Useful as a detector of weak hierarchy.

### EV-VE-VX-2026-D084 — Faraday's salience scanning model has weaknesses under eye tracking
- **Source:** Grier, R., Kortum, P., & Miller, J. (2007). How users view web pages: An exploration of cognitive and perceptual mechanisms. In *Human Computer Interaction Research in Web Design and Evaluation*. <https://doi.org/10.4018/978-1-59904-246-6.ch002>
- **Grade:** S-AB (chapter abstract; specifics not given).
- **Relevance:** an early salience-based web scanning model did not survive testing intact.

### EV-VE-VX-2026-D085 — Users hold stable location expectations for web objects
- **Sources:** Roth, S. P., Schmutz, P., Pauwels, S. L., Bargas-Avila, J. A., & Opwis, K. (2010). Mental models for web objects. *Interacting with Computers*, 22(2), 140–152. <https://doi.org/10.1016/j.intcom.2009.10.004> (S-AB). Bernard, M. L. (2001). Developing schemas for the location of common web objects. *Proc. HFES*, 45(15), 1161–1165. <https://doi.org/10.1177/154193120104501502> (S-AB).
- **Result:** Roth: pre-study 136, main study 516 participants; distinct mental models per page type (shop, news, company); agreement on many but not all objects; robust to gender and web expertise. Bernard: expectations form within the first year of web use.
- **Limits:** 2001 and 2010 conventions; Roth et al. (2013) eye-tracking follow-up (<https://doi.org/10.1016/j.ijhcs.2012.09.001>) is R — no abstract retrieved.
- **Relevance:** expectation, not salience, guides where people look first; unconventional placement trades against it (Topic 9).

---

## 9. Topic 7 — Computational aesthetics and AI judges

### EV-VE-VX-2026-D086 — Early layout and image-statistic metrics
- **Sources:** Zheng, X. S., Chakraborty, I., Lin, J. J.-W., & Rauschenberger, R. (2009). Correlating low-level image statistics with users' rapid aesthetic and affective judgments of web pages. *CHI '09*. <https://doi.org/10.1145/1518701.1518703> (S-AB). Purchase, H. C., Hamer, J., Jamieson, A., & Ryan, O. (2011). Investigating objective measures of web page aesthetics and usability. *AUIC 2011* (S-AB). Zen, M., & Vanderdonckt, J. (2014). Towards an evaluation of graphical user interfaces aesthetics based on metrics. *RCIS 2014*. <https://doi.org/10.1109/RCIS.2014.6861050> (S-AB). Ngo, D. C. L., Teo, L. S., & Byrne, J. G. (2003). Modelling interface aesthetics. *Information Sciences*, 152, 25–46 (R).
- **Result:** quadtree symmetry/balance/equilibrium correlate with rapid ratings ("several … quite large", no figures in abstract); of 14 layout metrics, one whole-layout metric captured appeal but not perceived usability, and image placement predicted both.
- **Limits:** small stimulus sets; hand-picked metrics; no held-out validation reported in abstracts.

### EV-VE-VX-2026-D087 — Aalto Interface Metrics
- **Source:** Oulasvirta, A., et al. (2018). Aalto Interface Metrics (AIM): A service and codebase for computational GUI evaluation. *UIST '18 Adjunct*. <https://doi.org/10.1145/3266037.3266087>
- **Grade:** S-AB.
- **Result:** 17 metrics from clutter to visual learnability, pooled from prior validated models, open code.
- **Limits:** each metric inherits its original study's validity limits; pooling is not revalidation.
- **Relevance:** reuse candidate for WP2 features.

### EV-VE-VX-2026-D088 — Few computational aesthetics approaches are evaluated for reliability or validity
- **Source:** de Souza Lima, A. L., & Gresse von Wangenheim, C. (2022). Assessing the visual esthetics of user interfaces: A ten-year systematic mapping. *IJHCI*, 38(2), 144–164. <https://doi.org/10.1080/10447318.2021.1926118>
- **Grade:** S-AB.
- **Result:** 27 articles (2010–2020); most use metrics or feature extraction; mostly web; "few approaches have been comprehensively evaluated regarding reliability and validity".
- **Relevance:** field-level validity warning for WP9.

### EV-VE-VX-2026-D089 — Deep models for webpage aesthetics (numbers not retrieved)
- **Sources:** Dou, Q., Zheng, X. S., Sun, T., & Heng, P.-A. (2019). Webthetics: Quantifying webpage aesthetics with deep learning. *IJHCS*, 124, 56–66. <https://doi.org/10.1016/j.ijhcs.2018.11.006> (S-SN). Delitzas, A., Chatzidimitriou, K. C., & Symeonidis, A. L. (2023). Calista: A deep learning-based system for understanding and evaluating website aesthetics. *IJHCS*, 175, 103019. <https://doi.org/10.1016/j.ijhcs.2023.103019> (S-SN; existence and code repository <https://github.com/calista-ai/calista-engine> only).
- **Result:** Webthetics trained on user ratings; a search summary mentions a 398-screenshot rating set (R: Reinecke's). Reported correlations **not retrieved**.
- **Limits:** trained on ~2013-era ordinary sites; no evidence they rank award-level work sensibly. D024 shows those datasets contain datedness confounds.

### EV-VE-VX-2026-D090 — Popularity signals used as aesthetic ground truth
- **Source:** Xing, B., Cao, H., Shi, L., Si, H., & Zhao, L. (2022). AI-driven user aesthetics preference prediction for UI layouts via deep convolutional neural networks. *Cognitive Computation and Systems*, 4(3). <https://doi.org/10.1049/ccs2.12055>
- **Grade:** S-AB.
- **Result:** 12,186 UI images; views and likes used as ground truth.
- **Relevance:** **validity caution** — likes measure exposure and community taste. The same objection applies to award-vote data.

### EV-VE-VX-2026-D091 — MLLM-as-UI-judge: agreement depends on the dimension
- **Source:** Luera, R. A., Rossi, R., Dernoncourt, F., Basu, S., et al. (2025). MLLM as a UI judge: Benchmarking multimodal LLMs for predicting human perception of user interfaces. arXiv:2510.08783. <https://arxiv.org/html/2510.08783v1>
- **Grade:** S-FT (preprint HTML).
- **Method:** 30 UIs; 500 Mechanical Turk participants, 15,000 responses; nine factors on Likert scales; Claude 3.5 Sonnet, GPT-4o, Llama-3.2-11B-Vision compared on absolute scores and pairwise preference.
- **Result:** all models had ±1 accuracy above 75 %. Rank agreement varied by factor: for "aesthetic pleasure" Pearson r = 0.62 (Claude 3.5), 0.21 (GPT-4o), 0.51 (Llama 3.2); for "interesting" 0.85, 0.63, 0.61; for "cognitive ease of use" −0.05, 0.19, 0.23; for "comfort" −0.12, −0.29, 0.22. Across all factors Claude 3.5 reached r = 0.69. Pairwise accuracy was better when human score differences were large.
- **Limits:** n = 30 UIs gives wide intervals (at r = 0.62 the 95 % CI is roughly 0.33–0.80, computed here by Fisher z); crowd means compress to mid-scale, which inflates ±1 accuracy; preprint; models now superseded; evaluator and several authors are from one company.
- **Relevance:** **central for AI-judge validity** — supports use for coarse triage on some dimensions, and falsifies blanket claims of human equivalence (negative correlations on ease and comfort).

### EV-VE-VX-2026-D092 — LLM UI critique does not yet match human evaluators
- **Sources:** Duan, P., Cheng, C.-Y., Li, G., Hartmann, B., & Li, Y. (2024). UICrit. *UIST '24*. <https://doi.org/10.1145/3654777.3676381> (S-AB). Duan, P., Warner, J., Li, Y., & Hartmann, B. (2024). Generating automatic feedback on UI mockups with large language models. *CHI '24*. <https://doi.org/10.1145/3613904.3642782> (S-AB).
- **Result:** UICrit: 3,059 critiques and ratings for 983 mobile UIs from seven designers; "current LLM-based techniques do not yet match the performance of human evaluators"; few-shot and visual prompting gave a 55 % gain. CHI: GPT-4 heuristic evaluation on 51 UIs, 12 expert designers; useful for subtle errors and text, utility decreased over iterations.
- **Relevance:** critique agents need grounding examples; diminishing returns over iterations is relevant to multi-pass pipelines (WP10).

### EV-VE-VX-2026-D093 — VLM graphic-design aesthetics benchmarks show gaps
- **Sources:** An, A., Sun, S., Huang, D., Cheng, M., Gao, Y., et al. (2026). Can vision language models assess graphic design aesthetics? arXiv:2603.01083 (listed by OpenAlex as ICLR). <https://doi.org/10.48550/arXiv.2603.01083> (S-AB). Huang, Y., Yuan, Q., Sheng, X., Yang, Z., et al. (2024). AesBench. arXiv:2401.08276. <http://arxiv.org/abs/2401.08276v1> (S-AB).
- **Result:** AesEval-Bench: four dimensions, twelve indicators, three tasks; "clear performance gaps" for proprietary, open-source and reasoning VLMs. AesBench: expert-labelled image-aesthetics benchmark for MLLMs.
- **Limits:** no numbers in abstracts; graphic design and photographs, not live sites.

### EV-VE-VX-2026-D094 — A statistical framework for AI-judge "expert equivalence"
- **Source:** Edwards, K. M., Tehranchi, F., Miller, S. R., & Ahmed, F. (2025). AI judges in design: Statistical perspectives on achieving human expert equivalence with vision-language models. *ASME IDETC/CIE 2025*. <https://doi.org/10.1115/DETC2025-169508>
- **Grade:** S-AB.
- **Result:** equivalence-testing framework applied to four VLM judges on engineering sketches (uniqueness, creativity, usefulness, drawing quality); best judge reached expert-level agreement on uniqueness and drawing quality and matched or beat trained novices.
- **Limits:** concept sketches; abstract truncated by the API.
- **Relevance:** **method to adopt** — judge validity as an equivalence test against the human–human agreement margin, with trained novices as a comparison arm.

---

## 10. Topic 8 — Culture and expertise

### EV-VE-VX-2026-D095 — Peak-appeal levels of colourfulness and complexity vary by demographics and country
- **Source:** Reinecke, K., & Gajos, K. Z. (2014). Quantifying visual preferences around the world. *CHI '14*. <https://doi.org/10.1145/2556288.2557052>
- **Grade:** S-AB.
- **Result:** 2.4 million ratings from nearly 40,000 participants; women liked colourful sites more than men; higher education lowered preference for colourfulness; country-specific patterns (e.g. Russia lower complexity, Macedonia highest colourfulness).
- **Limits:** volunteer web sample (LabintheWild, R); 500 ms exposures (R); c. 2012 screenshots.
- **Relevance:** no single optimum; target audience must be a variable in any index.

### EV-VE-VX-2026-D096 — HCI evidence is drawn mostly from Western samples; website-specific taste decomposition is missing
- **Source:** Linxen, S., Sturm, C., Brühlmann, F., Cassau, V., Opwis, K., & Reinecke, K. (2021). How WEIRD is CHI? *CHI '21*. <https://doi.org/10.1145/3411764.3445488>
- **Grade:** S-AB; the gap statement is U.
- **Result:** 73 % of CHI 2016–2020 study findings based on Western samples, representing under 12 % of world population.
- **Gap (U):** no retrieved study reports a private-versus-shared taste decomposition, or expert-versus-lay agreement, for **websites**. D047 (art) and D049–D050 (UI designers) are the nearest. `EV-BDE` gap 4 remains open. Che et al. (2018), *Cross-cultural empirical aesthetics* (<https://doi.org/10.1016/bs.pbr.2018.03.002>), exists without abstract — R.
- **Relevance:** award juries are themselves a narrow expert, largely Western sample; generalisation to visitors is an open question, not a default.

Records on expertise that sit under other topics: D018 (expertise did not change novelty/typicality weights), D047 (experts weight originality), D049–D050 (designer disagreement), D085 (location expectations robust to expertise).

---

## 11. Topic 9 — Novelty and creative risk versus usability

### EV-VE-VX-2026-D097 — "Jakob's law" was stated without data
- **Source:** Nielsen, J. (2000). End of Web Design. Nielsen Norman Group. <https://www.nngroup.com/articles/end-of-web-design/>
- **Grade:** S-FT (practitioner article).
- **Result:** states that users prefer sites that work like the sites they already know because they spend most of their time elsewhere. The article cites no study, data or numbers.
- **Relevance:** a plausible heuristic consistent with D085 and schema research, **not an empirical law**. It should be cited as a design heuristic (grade H in programme terms).

### EV-VE-VX-2026-D098 — Violating visual conventions costs performance at first; users adapt quickly
- **Source:** Santa-Maria, L., & Dyson, M. C. (2008). The effect of violating visual conventions of a website on user performance and disorientation: How bad can it be? *SIGDOC '08*. <https://doi.org/10.1145/1456536.1456547>
- **Grade:** S-AB.
- **Result:** 28 participants in two groups (conventional vs convention-violating site); violating group performed worse and was more disoriented initially; by the end of part one performance was equivalent; in part two no difference.
- **Limits:** n = 14 per group, so "equivalent" is weakly supported; students (R); one site.
- **Relevance:** the cost of unconventional design is front-loaded. For sites visited once and briefly, front-loaded cost is the whole cost; for return visits it amortises.

### EV-VE-VX-2026-D099 — Left versus right navigation: no significant time difference
- **Source:** Kalbach, J., & Bosenick, T. (2003). Web page layout: A comparison between left- and right-justified site navigation menus. *Journal of Digital Information*, 4(1). (No DOI.)
- **Grade:** S-AB.
- **Result:** 64 participants, five tasks, stopwatch timing; hypothesis that left navigation is faster was not supported.
- **Limits:** absence of a significant difference at n = 32 per group is not equivalence; coarse timing.
- **Relevance:** **counter-evidence** to treating every convention as load-bearing; some are arbitrary.

### EV-VE-VX-2026-D100 — Hidden navigation reduces use and discoverability
- **Source:** Pernice, K., & Budiu, R. (2016). Hamburger menus and hidden navigation hurt UX metrics. Nielsen Norman Group. <https://www.nngroup.com/articles/hamburger-menus/>
- **Grade:** S-FT (practitioner study; not peer reviewed; raw data unpublished).
- **Result:** 179 participants, six live sites, remote unmoderated tests. Desktop navigation use: hidden 27 %, visible 48 %, combination 50 %. Mobile: hidden 57 %, combination 86 %. Content discoverability more than 20 % lower with hidden navigation; desktop task time at least 39 % longer; rated difficulty hidden 2.6, combination 2.3, visible 2.1 on a 1–7 scale. Time-to-navigation difference only marginally significant.
- **Limits:** 2016 familiarity with the icon; site differences confounded with navigation type to an unknown degree.
- **Relevance:** the best-quantified cost of an "immersive" convention common on award sites; candidate independent gate.

### EV-VE-VX-2026-D101 — Parallax scrolling raised perceived fun only
- **Source:** Frederick, D., Mohler, J., Vorvoreanu, M., & Glotzbach, R. (2015). The effects of parallax scrolling on user experience in web design. *Journal of Usability Studies*, 10(2), 87–95. (No DOI.)
- **Grade:** S-AB (abstract truncated before the final sentence).
- **Result:** 86 students, two groups of 43; of usability, satisfaction, enjoyment, fun and visual appeal, only perceived fun differed significantly in favour of parallax. Motion-sickness reports by some participants are R (the truncated sentence).
- **Limits:** one site pair; 2015 implementation.
- **Relevance:** a motion technique produced an affective benefit without a measured appeal or usability gain — and a possible vestibular cost that belongs in the accessibility gate.

### EV-VE-VX-2026-D102 — Surprise as a design strategy (argument, not test)
- **Source:** Ludden, G. D. S., Schifferstein, H. N. J., & Hekkert, P. (2008). Surprise as a design strategy. *Design Issues*, 24(2), 28–38. <https://doi.org/10.1162/desi.2008.24.2.28>
- **Grade:** S-AB (opening text; conceptual).
- **Result:** argues surprise counters habituation and can increase attention, recall and word of mouth, citing others.
- **Relevance:** source of the "signature moment → recall" idea; it is an argument. No retrieved experiment tests it for websites (see D063).

---

## 12. Contradictions and unresolved questions

| # | Contradiction | Evidence for | Evidence against | Status |
| --- | --- | --- | --- | --- |
| C1 | "Users judge a site in 50 ms and the judgment sticks." | D001, D002, D003 | D004 (repetition roughly doubles agreement; only coarse low-frequency information at 50 ms), D005 (r as low as .04 after real use), D009 (content, not aesthetics, predicts revisit) | The durable part is 500 ms ↔ 10 s agreement on **stimulus means**. Persistence through real use is unsupported. No retrieved replication on modern or award-level sites. |
| C2 | Simple and prototypical wins (D006, D024) versus award culture rewarding originality. | D006, D024, D028 | D018 (novelty helps once typicality is controlled), D027 (atypical wins with exposure), D017 and D029 (interest route), D047 (experts weight originality) | Probably not a contradiction but a population × exposure × construct interaction: brief exposure, lay viewers and "appeal" favour typicality; repeated exposure, experts and "interest" favour novelty. **Untested on websites.** |
| C3 | Inverted-U for complexity. | D019, D025, D026 (for repetition) | D020, D021, D022, D024 | For ordinary webpages the best evidence is a negative linear trend. The U may be an averaging artefact. Complexity is at least three variables. |
| C4 | Distinctive → memorable. | D055, D057, D053 (partly) | D059 (typicality relation complex; semantics dominate), D062 (salient yet ignored) | Supported for recognising a distinctive image among dissimilar ones; unknown for recalling a brand or message. |
| C5 | Beautiful → memorable. | none retrieved | D051 (ρ = −0.36), D052 | Contradicted for photographs. Unknown for designed pages (D063). |
| C6 | Awe/wonder → memorable. | D102 (argument) | D052 (awe images least memorable) | Unresolved; the negative result may be a content confound. |
| C7 | Saliency map = visual hierarchy. | D077, D082 (measured gaze) | D075, D078, D079, D085 | Free-viewing saliency is a weak proxy on UIs; expectation and task dominate. Only UI-trained models are defensible, and only after validation. |
| C8 | Design polish → trust. | D003, D067, `EV-BDE-011` | D068 (design gates rejection only), D069 (cues miscalibrate trust) | Appearance changes trust judgments; whether that is desirable is an ethics question, not a metric to maximise. |
| C9 | Aesthetics → better use. | `EV-BDE-001`–`003` (perceived usability) | D012 (g = 0.12), D013 (null), D011 (variable correlations) | Perceived usability yes; objective performance small and heterogeneous. |
| C10 | AI judges agree with humans on design quality. | D091 (some dimensions), D094 (sketches) | D091 (negative r on ease and comfort), D092, D093; ceiling set by D049–D050 (α 0.25–0.37) | Dimension-specific. With human–human alpha this low, "agreement with humans" needs a stated human reference: mean of many laypeople, or individual experts. |
| C11 | Colour carries emotion universally. | D070 (r = .88 for colour **terms**) | D071, D072 | Associations broadly shared; preferences and behavioural effects are not robust. |
| C12 | Conventions must be followed. | D085, D100 | D098 (rapid adaptation), D099 (no difference), D097 (law stated without data) | Some conventions are costly to break (visible navigation), others arbitrary. Needs per-convention evidence. |

### Unresolved research questions

1. Does any of the brief-exposure literature replicate on 2026-era sites, on mobile viewports, or on award-level work? All retrieved first-impression studies use 2006–2013 desktop screenshots.
2. What are the single-rater ICC and private/shared taste proportions for websites, for laypeople and for professional designers separately?
3. Does a page's distinctiveness predict recognition after days once same-genre foils are used, and does it predict **brand** recall at all?
4. Is the negative aesthetics–memorability relation in photographs present for designed pages?
5. Can any UI-trained saliency or importance model predict where first fixations land on highly art-directed pages, which are outside its training distribution?
6. On which rating dimensions, and for which human reference group, are current VLM judges within the human–human disagreement margin?
7. How quickly does the front-loaded cost of unconventional navigation amortise, and is the first-visit cost acceptable for single-visit campaign sites?
8. Motion and scroll-driven effects: beyond D101 no controlled evidence was retrieved on affect, comprehension or vestibular cost.

---

## 13. Retrieval log and failures (2026-12-19)

| Source / host | Outcome |
| --- | --- |
| `api.openalex.org` | Reachable. 150 title queries; used for all S-AB records. About 20 queries matched the wrong paper (discarded) and 27 correct records had no abstract (mostly Elsevier and Springer). |
| `api.crossref.org` | HTTP 429 on first request; not retried. |
| `api.semanticscholar.org` | Reachable but abstract field elided for the tested paper; not used. |
| `pubmed.ncbi.nlm.nih.gov` | Returned a proof-of-work interstitial (HTTP 203) to `curl`; not bypassed. |
| `export.arxiv.org` API | Reachable; 10 queries. |
| `arxiv.org/html` | Reachable; three papers read (D049, D050, D091). |
| `people.csail.mit.edu`, `uni-muenster.de` | Reachable; PDFs read (D051, D052, D004). |
| `www-users.cse.umn.edu` (FiWI PDF) | Connection timed out; D074 left at S-SN. |
| `www.nngroup.com` | Reachable; three articles read (D083, D097, D100). |
| ScienceDirect / Springer / ACM DL landing pages | Not attempted; abstracts taken from OpenAlex instead. |
| Wrong or empty matches (not recorded as evidence) | Buscher 2009 (wrong match twice), "aesthetic-usability meta-analysis" (unrelated), "visual aesthetics in HCI review" (unrelated), "website memorability" (unrelated), Bradley–Terry 1952 (unrelated), AttrakDiff 2003 (unrelated), "banner blindness" primary studies (unrelated), "culture and website aesthetics / Hofstede" (one small unrelated study), "designers versus non-designers interface preference" (unrelated). |

Scratch files (queries, raw API responses, extracted text) are in the session
scratchpad under `team-d/` and are not part of the repository.

## 14. Revision history

| Version | Date | Change |
| --- | --- | --- |
| 0.1 | 2026-12-19 | Initial registry: records D001–D102, contradictions C1–C12, retrieval log. |
