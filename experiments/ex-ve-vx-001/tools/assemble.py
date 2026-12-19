#!/usr/bin/env python3
"""Assemble corpus site records (schema v0.1) from a pilot list and capture run directories.

Usage:
  python3 assemble.py --list pilot-list-v0-1.json --run1 <captures>/run1 [--run2 <captures>/run2] \
      --source-log inputs/source-reachability-2026-12-19.json --out-corpus <corpus.json> --out-exclusions <exclusions.json>

Reads screenshots from the (out-of-repo) capture directory, computes image features with
extract_features.py, and writes ONLY derived numbers, hashes and metadata. No screenshot,
page text or box geometry is written to the outputs.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extract_features as F  # noqa: E402

SCHEMA_CAPTURE_FIELDS = ["viewport", "state", "captured_at", "status", "http_status", "final_url", "browser",
                         "above_fold_sha256", "full_page_sha256", "full_page_height", "height_capped", "failure_reason"]
EXTRA_CAPTURE_FIELDS = ["goto_ms", "settle_ms", "load_event_reached", "fold_stable_over_gap", "full_page_failure",
                        "transfer_bytes_cdp", "requests_finished_cdp"]
PRELOADER = re.compile(r"^\s*(\d{1,3}\s*%|loading\b|0\s*$)", re.I)
BAND_KEYS = ("rhythm_band_density", "rhythm_band_edge_density", "rhythm_band_colourfulness")
CONFOUNDERS = [
    "current site captured, not the judged version (version_matches_award unknown)",
    "single awarding body for W/N (CSS Winner); tiers not comparable with other bodies",
    "W/N are recent submissions (Nov-Dec 2026 SOTD/Nominee/Star; SOTM Apr-Nov 2026); controls have no date constraint",
    "controls sampled from Wikidata industry frames: organisation notability and age differ from W/N",
    "headless Chromium, software GL, no scroll/interaction: preloaders, scroll-triggered and WebGL content under-captured",
]


def read_json(path):
    with open(path, "r", encoding="utf-8") as fh:
        return json.load(fh)


def backfill_steps(feats):
    """Pure: add mean-absolute-step rhythm features (added after first caching) from the stored band sequences."""
    if "rhythm_density_mean_abs_step" in feats:
        return feats
    ok = feats["rhythm_band_count"] >= 3
    step = lambda key: F.mean_abs_step(feats[key]) if ok else None
    return {**feats, "rhythm_density_mean_abs_step": step("rhythm_band_density"),
            "rhythm_edge_mean_abs_step": step("rhythm_band_edge_density"),
            "rhythm_colourfulness_mean_abs_step": step("rhythm_band_colourfulness")}


def cached_image_features(png_path):
    cache = png_path + ".features.json"
    if os.path.exists(cache):
        return backfill_steps(read_json(cache))
    feats = F.extract(F.load_rgb(png_path))
    with open(cache, "w", encoding="utf-8") as fh:
        json.dump(feats, fh)
    return feats


def qa_flags(capture, fold_feats):
    """Pure: QA flags for one ok capture (heuristics; not validated)."""
    raw = capture.get("dom_raw", {})
    flags = []
    if raw.get("node_count", 0) < 60:
        flags.append("thin_dom")
    if fold_feats and fold_feats["whitespace_ratio"] >= 0.97:
        flags.append("near_blank_fold")
    if PRELOADER.search(raw.get("body_text_head", "") or "") or raw.get("text_chars_visible", 0) < 20:
        flags.append("preloader_or_no_text_suspected")
    if capture.get("load_event_reached") is False:
        flags.append("load_event_not_reached")
    if capture.get("fold_stable_over_gap") is False:
        flags.append("fold_unstable_over_gap")
    if capture.get("full_page_failure"):
        flags.append("full_page_screenshot_failed")
    return flags


def capture_features(capture):
    """Features and QA flags for one capture record (reads the PNGs named in the record)."""
    if capture.get("status") != "ok":
        return None, []
    files = capture.get("files", {})
    fold = cached_image_features(files["fold"]) if files.get("fold") else None
    full = cached_image_features(files["full"]) if files.get("full") else None
    return {"dom": capture.get("dom_features"), "fold": fold, "full": full}, qa_flags(capture, fold)


def slim_capture(capture, robots):
    base = {k: capture.get(k) for k in SCHEMA_CAPTURE_FIELDS}
    extra = {k: capture.get(k) for k in EXTRA_CAPTURE_FIELDS if k in capture}
    return {**base, "height_capped": bool(base.get("height_capped")), **extra,
            "robots_allowed": None if robots is None else robots.get("allowed"),
            "robots_note": None if robots is None else robots.get("note")}


def load_run(run_dir, site_id):
    path = os.path.join(run_dir, site_id, "capture.json")
    return read_json(path) if os.path.exists(path) else None


def missing_list(features):
    out = []
    for key, groups in features.items():
        for group, feats in groups.items():
            if feats is None:
                out.append(f"{key}:{group}:all")
                continue
            out.extend(f"{key}:{group}:{name}" for name, v in feats.items() if v is None)
    return out


def build_record(site, run1, run2):
    caps = run1["captures"] if run1 else []
    computed = [(c, *capture_features(c)) for c in caps]
    features = {f"{c['viewport']}/{c['state']}": f for c, f, _ in computed if f is not None}
    flags = {f"{c['viewport']}/{c['state']}": q for c, f, q in computed if f is not None and q}
    primary = next((c for c in caps if c["viewport"].startswith("desktop") and c["state"] == "default"), None)
    included = bool(primary and primary["status"] == "ok")
    rec = {
        "site_id": site["site_id"], "url": site["url"], "cohort": site["cohort"], "award": site["award"],
        "industry": site["industry"], "purpose": site["purpose"], "agency": site["agency"], "family": site["family"],
        "region": site["region"], "version_matches_award": site["version_matches_award"],
        "captures": [slim_capture(c, run1.get("robots")) for c in caps] if run1 else [],
        "features": features,
        "annotations": [],
        "missingness": (missing_list(features) if included else ["no usable desktop default capture"]) + ([] if run1 else ["not captured"]),
        "confounders": CONFOUNDERS,
        "split": site["split"],
        "provenance": {"collector": "Anthropic Claude (subagent, team B+G), automated", "collected_at": (caps[0]["captured_at"] if caps else None),
                       "method": "capture.mjs v0.1 + extract_features.py v0.1 (experiments/ex-ve-vx-001/tools)", "selection": site["selection"]},
        "qa_flags": flags,
        "analysis_included": included,
    }
    if run2:
        comp2 = [(c, *capture_features(c)) for c in run2["captures"]]
        rec["recapture"] = {
            "captures": [slim_capture(c, run2.get("robots")) for c in run2["captures"]],
            "features": {f"{c['viewport']}/{c['state']}": f for c, f, _ in comp2 if f is not None},
        }
    return rec


def exclusion_entries(rec):
    if not rec["captures"]:
        return [{"site_id": rec["site_id"], "url": rec["url"], "cohort": rec["cohort"], "stage": "capture", "scope": "site", "reason": "not captured (run incomplete)"}]
    out = []
    for c in rec["captures"]:
        if c["status"] != "ok":
            out.append({"site_id": rec["site_id"], "url": rec["url"], "cohort": rec["cohort"], "stage": "capture",
                        "scope": f"{c['viewport']}/{c['state']}", "status": c["status"], "http_status": c["http_status"], "reason": c["failure_reason"],
                        "site_excluded_from_analysis": not rec["analysis_included"]})
        elif c.get("full_page_failure"):
            out.append({"site_id": rec["site_id"], "url": rec["url"], "cohort": rec["cohort"], "stage": "capture",
                        "scope": f"{c['viewport']}/{c['state']}:full-page", "status": "failed", "http_status": c["http_status"],
                        "reason": f"full-page screenshot {c['full_page_failure']}", "site_excluded_from_analysis": False})
    return out


def strip_bands(rec):
    """Per-band arrays are dropped from the recapture copy only (kept in the primary features)."""
    return rec


def main(argv):
    opts = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2) if argv[i].startswith("--")}
    sites = read_json(opts["list"])
    records = [build_record(s, load_run(opts["run1"], s["site_id"]), load_run(opts["run2"], s["site_id"]) if "run2" in opts else None) for s in sites]
    source_log = read_json(opts["source-log"]) if "source-log" in opts else None
    exclusions = {
        "id": "corpus-pilot-exclusions-v0-1", "created": "2026-12-19", "work_item": "WI-0024",
        "note": "Every failed/blocked/excluded capture state and every source-level exclusion. A site is excluded from analysis when its desktop/default capture is not ok.",
        "source_level": source_log,
        "capture_level": [e for r in records for e in exclusion_entries(r)],
        "sites_excluded_from_analysis": [{"site_id": r["site_id"], "url": r["url"], "cohort": r["cohort"]} for r in records if not r["analysis_included"]],
    }
    corpus = {
        "id": "corpus-pilot-v0-1", "schema": "corpus-schema-v0-1.json", "created": "2026-12-19", "work_item": "WI-0024",
        "seed": "vx-pilot-1", "evaluator": "none (deterministic features only; no ratings)",
        "feature_definitions": "experiments/ex-ve-vx-001/tools/feature-definitions-v0-1.json",
        "note": "Third-party screenshots are not stored. Extra per-record fields beyond the schema: qa_flags, analysis_included, recapture.",
        "sites": records,
    }
    with open(opts["out-corpus"], "w", encoding="utf-8") as fh:
        json.dump(corpus, fh, indent=1)
        fh.write("\n")
    with open(opts["out-exclusions"], "w", encoding="utf-8") as fh:
        json.dump(exclusions, fh, indent=1)
        fh.write("\n")
    print(f"sites={len(records)} included={sum(r['analysis_included'] for r in records)} capture_exclusions={len(exclusions['capture_level'])}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
