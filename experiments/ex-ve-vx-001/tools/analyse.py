#!/usr/bin/env python3
"""Pre-stated pilot analysis (protocol v0.1 §7). Reads the corpus JSON, writes the analysis JSON.

Usage: python3 analyse.py --corpus <corpus-pilot-v0-1.json> --out <corpus-pilot-analysis-v0-1.json>
All randomness is seeded. No p-value thresholds are applied; nothing here is a causal claim.
"""
import json
import os
import sys
from collections import Counter

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stats as S  # noqa: E402

SEED = 20261219
N_BOOT = 2000
N_PERM = 500
PRIMARY_KEY = "desktop-1440x900/default"
# Pre-stated comparisons (protocol §7): label -> (group, feature)
PRESTATED = [
    ("whitespace_ratio (fold)", "fold", "whitespace_ratio"),
    ("colour_count_q (fold)", "fold", "colour_count_q"),
    ("colour_entropy_bits (fold)", "fold", "colour_entropy_bits"),
    ("edge_density (fold)", "fold", "edge_density"),
    ("text_area_share (fold)", "dom", "text_area_share_fold"),
    ("type_size_ratio largest/body", "dom", "type_size_ratio"),
    ("type_distinct_families", "dom", "type_distinct_families"),
    ("dom_node_count", "dom", "dom_node_count"),
    ("image_area_share (fold)", "dom", "image_area_share_fold"),
    ("page weight: transfer_bytes_cdp", "dom", "transfer_bytes_cdp"),
    ("load time: load_event_end_ms", "dom", "load_event_end_ms"),
]
SKIP = {"feature_version", "width_px", "height_px", "rhythm_band_height_px"}


def numeric_features(site, key):
    """Flatten {group: {name: number}} to {'group.name': number} for one capture key (pure)."""
    groups = site["features"].get(key) or {}
    return {f"{g}.{n}": v for g, feats in groups.items() if feats for n, v in feats.items()
            if n not in SKIP and (v is None or isinstance(v, (int, float))) and not isinstance(v, bool)}


def value(site, key, group, name):
    feats = (site["features"].get(key) or {}).get(group)
    return None if not feats else feats.get(name)


def compare(a, b, seed):
    d = S.cliffs_delta(a, b)
    return {"n_a": len(S.clean(a)), "n_b": len(S.clean(b)), "cliffs_delta": d,
            "ci95": S.bootstrap_ci(a, b, S.cliffs_delta, n_boot=N_BOOT, seed=seed),
            "median_a": S.describe(a)["median"], "median_b": S.describe(b)["median"]}


def ci_excludes_zero(c):
    return bool(c["ci95"] and (c["ci95"][0] > 0 or c["ci95"][1] < 0))


def comparisons(sites, key, pairs, in_a, in_b):
    return {label: compare([value(s, key, g, n) for s in sites if in_a(s)], [value(s, key, g, n) for s in sites if in_b(s)], SEED + i)
            for i, (label, g, n) in enumerate(pairs)}


def repeatability(sites, key):
    pairs = [(numeric_features(s, key), numeric_features({"features": s["recapture"]["features"]}, key)) for s in sites
             if s.get("recapture") and key in s["features"] and key in s["recapture"]["features"]]
    names = sorted({n for a, _ in pairs for n in a})
    table = {}
    for n in names:
        rd = [S.relative_difference(a.get(n), b.get(n)) for a, b in pairs]
        ok = S.clean(rd)
        table[n] = {"n_pairs": len(ok), "median_rel_diff": float(np.median(ok)) if ok else None,
                    "max_rel_diff": float(np.max(ok)) if ok else None,
                    "share_identical": float(np.mean([r == 0 for r in ok])) if ok else None}
    return {"n_site_pairs": len(pairs), "per_feature": table}


def hash_repeat(sites):
    rows = []
    for s in sites:
        if not s.get("recapture"):
            continue
        second = {(c["viewport"], c["state"]): c for c in s["recapture"]["captures"]}
        for c in s["captures"]:
            c2 = second.get((c["viewport"], c["state"]))
            if c2 and c["status"] == "ok" and c2["status"] == "ok":
                rows.append({"site_id": s["site_id"], "key": f"{c['viewport']}/{c['state']}",
                             "fold_hash_equal": c["above_fold_sha256"] == c2["above_fold_sha256"],
                             "full_hash_equal": c["full_page_sha256"] is not None and c["full_page_sha256"] == c2["full_page_sha256"],
                             "full_height_equal": c["full_page_height"] == c2["full_page_height"]})
    n = len(rows)
    return {"n_capture_pairs": n,
            "fold_hash_equal_share": float(np.mean([r["fold_hash_equal"] for r in rows])) if n else None,
            "full_hash_equal_share": float(np.mean([r["full_hash_equal"] for r in rows])) if n else None,
            "full_height_equal_share": float(np.mean([r["full_height_equal"] for r in rows])) if n else None,
            "recapture_status": {s["site_id"]: [c["status"] for c in s["recapture"]["captures"]] for s in sites if s.get("recapture")}}


def blank_band_share(site, key):
    """Share of full-page bands after the first whose non-background density is below 1 % (pure). None if < 2 bands."""
    full = (site["features"].get(key) or {}).get("full")
    bands = (full or {}).get("rhythm_band_density") or []
    return None if len(bands) < 2 else float(np.mean([d < 0.01 for d in bands[1:]]))


def motion_and_reveal(sites, key):
    groups = {"award (W+N)": [s for s in sites if s["cohort"] in "WN"], "control (P+C)": [s for s in sites if s["cohort"] in "PC"]}
    share = lambda xs: float(np.mean(xs)) if len(xs) else None
    v = lambda s, n: value(s, key, "dom", n)
    per_group = {g: {
        "n": len(ss),
        "share_css_animations_running": share([(v(s, "dom_animations_running") or 0) > 0 for s in ss]),
        "median_css_animations_running": S.describe([v(s, "dom_animations_running") for s in ss])["median"],
        "median_elements_with_transition": S.describe([v(s, "dom_elements_with_transition") for s in ss])["median"],
        "share_webgl_context_requested": share([v(s, "dom_webgl_present") == 1 for s in ss]),
        "share_canvas_present": share([(v(s, "dom_canvas_count") or 0) > 0 for s in ss]),
        "share_fold_unstable_over_3s_gap": share([v(s, "fold_stable_over_gap") == 0 for s in ss]),
        "share_single_viewport_page": share([(v(s, "page_height_viewports") or 0) <= 1.05 for s in ss]),
        "blank_band_share": S.describe([blank_band_share(s, key) for s in ss]),
        "share_sites_with_half_or_more_blank_bands": share([b >= 0.5 for b in [blank_band_share(s, key) for s in ss] if b is not None]),
    } for g, ss in groups.items()}
    per_site = [{"site_id": s["site_id"], "cohort": s["cohort"], "css_animations_running": v(s, "dom_animations_running"),
                 "elements_with_transition": v(s, "dom_elements_with_transition"), "webgl": v(s, "dom_webgl_present"),
                 "fold_stable_over_gap": v(s, "fold_stable_over_gap"), "page_height_viewports": v(s, "page_height_viewports"),
                 "blank_band_share": blank_band_share(s, key)} for s in sites]
    return {"note": "Indicators only. document.getAnimations() sees CSS/Web Animations, not requestAnimationFrame/GSAP/WebGL motion, so scroll-linked reveal cannot be identified directly. blank_band_share (full-page bands after the first that are >= 99 % background) is a proxy for unrevealed or lazy content in the unscrolled capture; it is also high for genuinely sparse pages.",
            "external_findings": ["Team H, RR-VE-VX-2026-0802 section 4.3: an unscrolled full-page screenshot of a scroll-revealed page captured 3.8-5.7 % of content ink; pre-scrolling fixed only the IntersectionObserver variant.",
                                  "Team E: with <= 13 bands lag-1 autocorrelation has SE of about 0.28 per page; lag-1 features are flagged unreliable per page."],
            "by_group": per_group, "per_site": per_site}


def classifier_check(sites, key):
    """Award (W+N) vs control (P+C) from the pre-stated features, nearest centroid vs majority baseline."""
    label = lambda s: "award" if s["cohort"] in "WN" else "control"
    X = np.array([[np.nan if value(s, key, g, n) is None else float(value(s, key, g, n)) for _, g, n in PRESTATED] for s in sites])
    X = np.where(np.isfinite(X), X, np.nan)
    # log-transform heavy-tailed positive counts/sizes (pre-stated transformation, applied to all rows)
    logcols = [i for i, (_, _, n) in enumerate(PRESTATED) if n in ("dom_node_count", "transfer_bytes_cdp", "load_event_end_ms", "colour_count_q")]
    X[:, logcols] = np.log10(np.maximum(X[:, logcols], 1.0))
    y = [label(s) for s in sites]
    fam = [s["family"] for s in sites]
    counts = Counter(y)
    if min(counts.get("award", 0), counts.get("control", 0)) < 15:
        return {"run": False, "reason": f"class counts {dict(counts)}: fewer than 15 sites in a class; a classifier check is not justified", "class_counts": dict(counts)}
    lofo = S.leave_group_out(X, y, fam, S.nearest_centroid_predict)
    base = S.leave_group_out(X, y, fam, lambda Xtr, ytr, Xte: S.majority_predict(ytr, len(Xte)))
    rng = np.random.default_rng(SEED)
    fams = sorted(set(fam))
    fam_label = {f: y[fam.index(f)] for f in fams}
    perm_acc = []
    for _ in range(N_PERM):
        shuffled = dict(zip(fams, rng.permutation([fam_label[f] for f in fams])))
        yp = [shuffled[f] for f in fam]
        perm_acc.append(S.balanced_accuracy(yp, S.leave_group_out(X, yp, fam, S.nearest_centroid_predict)))
    disc = [i for i, s in enumerate(sites) if s["split"] == "discovery"]
    hold = [i for i, s in enumerate(sites) if s["split"] == "holdout"]
    yd, yh = [y[i] for i in disc], [y[i] for i in hold]
    hold_ok = len(set(yd)) == 2 and len(set(yh)) == 2
    hp = S.nearest_centroid_predict(X[disc], yd, X[hold]) if hold_ok else None
    hb = S.majority_predict(yd, len(hold)) if hold_ok else None
    obs = S.balanced_accuracy(y, lofo)
    return {
        "run": True, "model": "nearest centroid on z-scored pre-stated features (median imputation, log10 on counts/sizes); no tuning",
        "features": [l for l, _, _ in PRESTATED], "class_counts": dict(counts), "n_families": len(fams),
        "leave_family_out": {"accuracy": S.accuracy(y, lofo), "balanced_accuracy": obs,
                             "majority_baseline_accuracy": S.accuracy(y, base), "majority_baseline_balanced_accuracy": S.balanced_accuracy(y, base)},
        "label_permutation_null_balanced_accuracy": {"n_permutations": N_PERM, "mean": float(np.mean(perm_acc)), "q95": float(np.quantile(perm_acc, 0.95)),
                                                     "share_of_permutations_ge_observed": float(np.mean([p >= obs for p in perm_acc]))},
        "holdout": ({"n_discovery": len(disc), "n_holdout": len(hold), "holdout_class_counts": dict(Counter(yh)),
                     "accuracy": S.accuracy(yh, hp), "balanced_accuracy": S.balanced_accuracy(yh, hp),
                     "majority_baseline_accuracy": S.accuracy(yh, hb), "majority_baseline_balanced_accuracy": S.balanced_accuracy(yh, hb)}
                    if hold_ok else {"run": False, "reason": "a split lacks one of the classes"}),
        "caveat": "Separating awarded from control sites here also separates 'recent creative-studio submissions' from 'Wikidata-listed organisations'; this is a pipeline feasibility check, not evidence about excellence.",
    }


def main(argv):
    opts = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2)}
    corpus = json.load(open(opts["corpus"], encoding="utf-8"))
    all_sites = corpus["sites"]
    sites = [s for s in all_sites if s["analysis_included"]]
    cohorts = ["W", "N", "P", "C"]
    is_award = lambda s: s["cohort"] in "WN"
    is_ctrl = lambda s: s["cohort"] in "PC"
    names = sorted({n for s in sites for n in numeric_features(s, PRIMARY_KEY)})
    all_pairs = [(n, n.split(".", 1)[0], n.split(".", 1)[1]) for n in names]
    flagged = lambda s: any(f in ("thin_dom", "near_blank_fold", "preloader_or_no_text_suspected") for f in s["qa_flags"].get(PRIMARY_KEY, []))
    clean_sites = [s for s in sites if not flagged(s)]
    qa = json.load(open(opts["ai-qa"], encoding="utf-8")) if "ai-qa" in opts else None
    qa_excl = {i for c in qa["sensitivity_exclusion_set"] for i in qa["categories"][c]} if qa else set()
    qa_sites = [s for s in sites if s["site_id"] not in qa_excl]
    by_id = {s["site_id"]: s["cohort"] for s in sites}
    prestated = comparisons(sites, PRIMARY_KEY, PRESTATED, is_award, is_ctrl)
    exploratory = comparisons(sites, PRIMARY_KEY, all_pairs, is_award, is_ctrl)
    state_counts = Counter((s["cohort"], c["viewport"] + "/" + c["state"], c["status"]) for s in all_sites for c in s["captures"])
    reasons = Counter((s["cohort"], c["failure_reason"]) for s in all_sites for c in s["captures"][:1] if c["status"] != "ok")
    out = {
        "id": "corpus-pilot-analysis-v0-1", "created": "2026-12-19", "work_item": "WI-0024", "evaluator": "none (deterministic features; no human or AI ratings)",
        "primary_scope": "Above-fold (first viewport) image features and DOM features on desktop-1440x900/default are the primary comparison. Full-page ('full.*') and rhythm features come from an unscrolled capture and are treated as biased, exploratory descriptors (see motion_and_reveal_indicators).",
        "inputs": {"corpus": os.path.basename(opts["corpus"]), "primary_capture": PRIMARY_KEY, "bootstrap": {"n": N_BOOT, "seed": SEED, "method": "percentile, independent resampling of sites within each group"}},
        "sampling_flow": {
            "candidates": dict(Counter(s["cohort"] for s in all_sites)),
            "analysis_included": dict(Counter(s["cohort"] for s in sites)),
            "excluded": dict(Counter(s["cohort"] for s in all_sites if not s["analysis_included"])),
            "first_state_failure_reasons": {f"{c}|{r}": n for (c, r), n in sorted(reasons.items())},
            "capture_status_by_cohort_state": {f"{c}|{k}|{st}": n for (c, k, st), n in sorted(state_counts.items())},
            "split_by_cohort_included": {f"{c}|{sp}": n for (c, sp), n in sorted(Counter((s["cohort"], s["split"]) for s in sites).items())},
            "families_included": len({s["family"] for s in sites}),
            "qa_flag_counts_primary_by_cohort": {f"{c}|{f}": n for (c, f), n in sorted(Counter((s["cohort"], f) for s in sites for f in s["qa_flags"].get(PRIMARY_KEY, [])).items())},
            "sites_with_blank_or_preloader_flag_by_cohort": dict(Counter(s["cohort"] for s in sites if flagged(s))),
            "height_capped_by_cohort": dict(Counter(s["cohort"] for s in sites if any(c["height_capped"] for c in s["captures"] if c["viewport"].startswith("desktop") and c["state"] == "default"))),
        },
        "descriptives_by_cohort": {label: {c: S.describe([value(s, PRIMARY_KEY, g, n) for s in sites if s["cohort"] == c]) for c in cohorts} for label, g, n in PRESTATED},
        "descriptives_all_features_by_cohort": {label: {c: S.describe([value(s, PRIMARY_KEY, g, n) for s in sites if s["cohort"] == c]) for c in cohorts} for label, g, n in all_pairs},
        "prestated_award_vs_control": prestated,
        "prestated_sensitivity_excluding_blank_or_preloader_flagged": comparisons(clean_sites, PRIMARY_KEY, PRESTATED, is_award, is_ctrl),
        "ai_visual_qa": None if not qa else {
            "evaluator": "ai", "label": qa["label"], "limits": qa["limits"],
            "counts_by_category_and_cohort": {c: dict(Counter(by_id[i] for i in ids if i in by_id)) for c, ids in qa["categories"].items()},
            "n_sites_after_exclusion": dict(Counter(s["cohort"] for s in qa_sites)),
            "prestated_award_vs_control_excluding_ai_flagged": comparisons(qa_sites, PRIMARY_KEY, PRESTATED, is_award, is_ctrl)},
        "prestated_secondary": {
            "award_vs_P": comparisons(sites, PRIMARY_KEY, PRESTATED, is_award, lambda s: s["cohort"] == "P"),
            "award_vs_C": comparisons(sites, PRIMARY_KEY, PRESTATED, is_award, lambda s: s["cohort"] == "C"),
            "W_vs_N": comparisons(sites, PRIMARY_KEY, PRESTATED, lambda s: s["cohort"] == "W", lambda s: s["cohort"] == "N"),
            "P_vs_C": comparisons(sites, PRIMARY_KEY, PRESTATED, lambda s: s["cohort"] == "P", lambda s: s["cohort"] == "C"),
        },
        "prestated_mobile_default": comparisons(sites, "mobile-390x844/default", PRESTATED, is_award, is_ctrl),
        "exploratory_all_features_award_vs_control": exploratory,
        "multiple_comparisons": {
            "prestated_tests": len(prestated), "prestated_ci_excluding_zero": sum(ci_excludes_zero(c) for c in prestated.values()),
            "exploratory_tests": len(exploratory), "exploratory_ci_excluding_zero": sum(ci_excludes_zero(c) for c in exploratory.values()),
            "expected_false_exclusions_if_all_null": {"prestated": 0.05 * len(prestated), "exploratory": 0.05 * len(exploratory)},
            "note": "Intervals are unadjusted 95 % intervals; features are correlated, so the expected count is only a rough guide.",
        },
        "missingness_primary": {n: {c: float(np.mean([numeric_features(s, PRIMARY_KEY).get(n) is None for s in sites if s["cohort"] == c])) if any(s["cohort"] == c for s in sites) else None for c in cohorts}
                                for n in names if any(numeric_features(s, PRIMARY_KEY).get(n) is None for s in sites)},
        "reduced_motion_vs_default_desktop": {
            label: S.describe([S.relative_difference(value(s, PRIMARY_KEY, g, n), value(s, "desktop-1440x900/reduced-motion", g, n)) for s in sites])
            for label, g, n in PRESTATED},
        "reduced_motion_fold_hash_equal_share_by_group": {
            grp: (float(np.mean(v)) if v else None) for grp, v in {
                "award": [a["above_fold_sha256"] == b["above_fold_sha256"] for s in sites if is_award(s) for a, b in [(s["captures"][0], s["captures"][1])] if b["status"] == "ok"],
                "control": [a["above_fold_sha256"] == b["above_fold_sha256"] for s in sites if is_ctrl(s) for a, b in [(s["captures"][0], s["captures"][1])] if b["status"] == "ok"]}.items()},
        "repeatability": {"hashes": hash_repeat(all_sites), PRIMARY_KEY: repeatability(all_sites, PRIMARY_KEY), "mobile-390x844/default": repeatability(all_sites, "mobile-390x844/default")},
        "motion_and_reveal_indicators": motion_and_reveal(sites, PRIMARY_KEY),
        "unreliable_features": {"lag1_per_page": sorted(n for n in names if n.endswith("_lag1")), "biased_unscrolled_full_page": sorted(n for n in names if n.startswith("full."))},
        "classifier_check": classifier_check(sites, PRIMARY_KEY),
        "limits": [
            "Current site captured, not the judged version; version_matches_award is unknown for every W/N site.",
            "Pilot n is small; intervals are wide; no inferential claim is made.",
            "Many comparisons; unadjusted intervals; exploratory features were not pre-stated.",
            "W/N from a single awarding body (CSS Winner) and a narrow date window; cohort differences are confounded with site genre (creative portfolios vs organisations in Wikidata).",
            "Associations with award status are not causes of awards and say nothing validated about perceived quality.",
            "Full-page and rhythm features come from unscrolled captures and are biased for scroll-revealed pages, plausibly more for award cohorts (Team H); lag-1 rhythm features are unreliable per page (Team E).",
            "Bootstrap resamples sites, not families; a few families contribute more than one site.",
        ],
    }
    with open(opts["out"], "w", encoding="utf-8") as fh:
        json.dump(out, fh, indent=1)
        fh.write("\n")
    print("included", out["sampling_flow"]["analysis_included"], "classifier run:", out["classifier_check"]["run"])
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
