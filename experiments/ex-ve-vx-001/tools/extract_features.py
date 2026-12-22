#!/usr/bin/env python3
"""Deterministic image features for screenshots (Visual Excellence pilot, v0.1).

Usage:  python3 extract_features.py <png>... > out.json
        (or: node extract-features.mjs <png>... > out.json — a thin wrapper)

All functions are pure (ndarray in, numbers out); file IO happens only in
`load_rgb`, `encoded_sizes` and `main`. Definitions, ranges, failure modes and
gaming risks are in feature-definitions-v0-1.json. Every feature is an
UNVALIDATED PROXY: none has been validated against human judgement here.
"""
import io
import json
import math
import sys

import numpy as np
from PIL import Image

VERSION = "0.1"
BG_TOLERANCE = 16          # max per-channel distance (0-255) to count as "near dominant colour"
QUANT_BITS = 4             # bits per channel for colour quantisation (4096 bins)
COLOUR_MIN_SHARE = 0.001   # a quantised colour is counted if it covers >= 0.1 % of pixels
EDGE_THRESHOLD = 0.25      # Sobel gradient magnitude threshold (luma in 0..1; max magnitude ~5.66)
CHROMA_MIN_S = 0.2
CHROMA_MIN_V = 0.2
DEFAULT_BAND_HEIGHT = {1440: 900, 390: 844}


def load_rgb(path):
    with Image.open(path) as im:
        return np.asarray(im.convert("RGB"), dtype=np.uint8)


def luma(rgb):
    """Rec. 709 luma on gamma-encoded sRGB values, 0..1 (not linearised)."""
    f = rgb.astype(np.float32) / 255.0
    return 0.2126 * f[..., 0] + 0.7152 * f[..., 1] + 0.0722 * f[..., 2]


def quantised_bins(rgb, bits=QUANT_BITS):
    q = (rgb >> (8 - bits)).astype(np.int32)
    return (q[..., 0] << (2 * bits)) | (q[..., 1] << bits) | q[..., 2]


def bin_histogram(rgb, bits=QUANT_BITS):
    return np.bincount(quantised_bins(rgb, bits).ravel(), minlength=1 << (3 * bits))


def dominant_colour(rgb, bits=QUANT_BITS):
    """Mean RGB of the pixels in the modal quantised bin."""
    bins = quantised_bins(rgb, bits)
    modal = int(np.argmax(np.bincount(bins.ravel(), minlength=1 << (3 * bits))))
    return rgb[bins == modal].reshape(-1, 3).astype(np.float64).mean(axis=0)


def background_mask(rgb, colour, tol=BG_TOLERANCE):
    return np.max(np.abs(rgb.astype(np.int16) - np.round(colour).astype(np.int16)), axis=-1) <= tol


def whitespace_ratio(rgb):
    return float(background_mask(rgb, dominant_colour(rgb)).mean())


def colour_count(rgb, min_share=COLOUR_MIN_SHARE):
    h = bin_histogram(rgb)
    return int((h >= min_share * h.sum()).sum())


def colour_entropy_bits(rgb):
    h = bin_histogram(rgb).astype(np.float64)
    p = h[h > 0] / h.sum()
    return float(-(p * np.log2(p)).sum()) + 0.0


def hsv(rgb):
    f = rgb.astype(np.float32) / 255.0
    mx = f.max(axis=-1)
    mn = f.min(axis=-1)
    d = mx - mn
    s = np.where(mx > 0, d / np.maximum(mx, 1e-12), 0.0)
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    safe = np.maximum(d, 1e-12)
    h = np.where(mx == r, ((g - b) / safe) % 6.0, np.where(mx == g, (b - r) / safe + 2.0, (r - g) / safe + 4.0))
    h = np.where(d > 0, h * 60.0, 0.0)
    return h, s, mx


def hue_stats(rgb):
    """Circular mean hue (deg), concentration (resultant length 0..1) over chromatic pixels, and their share."""
    h, s, v = hsv(rgb)
    mask = (s >= CHROMA_MIN_S) & (v >= CHROMA_MIN_V)
    share = float(mask.mean())
    if not mask.any():
        return {"chromatic_share": 0.0, "hue_mean_deg": None, "hue_concentration": None}
    ang = np.deg2rad(h[mask].astype(np.float64))
    c, sn = np.cos(ang).mean(), np.sin(ang).mean()
    return {
        "chromatic_share": share,
        "hue_mean_deg": float(math.degrees(math.atan2(sn, c)) % 360.0),
        "hue_concentration": float(math.hypot(c, sn)),
    }


def sobel_magnitude(l):
    p = np.pad(l, 1, mode="edge")
    gx = (p[:-2, 2:] + 2 * p[1:-1, 2:] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[1:-1, :-2] + p[2:, :-2])
    gy = (p[2:, :-2] + 2 * p[2:, 1:-1] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[:-2, 1:-1] + p[:-2, 2:])
    return np.sqrt(gx * gx + gy * gy)


def edge_density(l, threshold=EDGE_THRESHOLD):
    return float((sobel_magnitude(l) >= threshold).mean())


def symmetry_lr(l):
    return float(1.0 - np.abs(l - l[:, ::-1]).mean())


def symmetry_tb(l):
    return float(1.0 - np.abs(l - l[::-1, :]).mean())


def ink_map(rgb):
    """Per-pixel 'visual mass': mean absolute RGB distance from the dominant colour, 0..1."""
    return np.abs(rgb.astype(np.float32) - dominant_colour(rgb).astype(np.float32)).mean(axis=-1) / 255.0


def mass_balance(ink):
    h, w = ink.shape
    total = float(ink.sum())
    if total <= 0:
        return {"balance_lr": 1.0, "balance_tb": 1.0, "mass_centre_x": 0.5, "mass_centre_y": 0.5,
                "quadrant_mass_share": [0.25, 0.25, 0.25, 0.25], "quadrant_balance": 1.0}
    left = float(ink[:, : w // 2].sum())
    right = float(ink[:, w - w // 2:].sum())
    top = float(ink[: h // 2, :].sum())
    bottom = float(ink[h - h // 2:, :].sum())
    quads = [float(ink[: h // 2, : w // 2].sum()), float(ink[: h // 2, w - w // 2:].sum()),
             float(ink[h - h // 2:, : w // 2].sum()), float(ink[h - h // 2:, w - w // 2:].sum())]
    qs = sum(quads)
    shares = [q / qs for q in quads] if qs > 0 else [0.25] * 4
    cols = ink.sum(axis=0, dtype=np.float64)
    rows = ink.sum(axis=1, dtype=np.float64)
    return {
        "balance_lr": 1.0 - abs(left - right) / max(left + right, 1e-12),
        "balance_tb": 1.0 - abs(top - bottom) / max(top + bottom, 1e-12),
        "mass_centre_x": float((cols * (np.arange(w) + 0.5)).sum() / total / w),
        "mass_centre_y": float((rows * (np.arange(h) + 0.5)).sum() / total / h),
        "quadrant_mass_share": shares,
        # 1 - total variation distance from the uniform quadrant distribution, rescaled to 0..1
        "quadrant_balance": 1.0 - (sum(abs(s - 0.25) for s in shares) / 2.0) / 0.75,
    }


def colourfulness(rgb):
    """Hasler & Suesstrunk (2003) colourfulness metric M3 on 0..255 values (not validated here)."""
    f = rgb.astype(np.float32)
    rg = f[..., 0] - f[..., 1]
    yb = 0.5 * (f[..., 0] + f[..., 1]) - f[..., 2]
    return float(math.sqrt(rg.std() ** 2 + yb.std() ** 2) + 0.3 * math.sqrt(rg.mean() ** 2 + yb.mean() ** 2))


def encoded_sizes(rgb):
    """Bytes per pixel after deterministic re-encoding with Pillow (PNG level 6, JPEG quality 75)."""
    im = Image.fromarray(rgb)
    png, jpg = io.BytesIO(), io.BytesIO()
    im.save(png, format="PNG", compress_level=6)
    im.save(jpg, format="JPEG", quality=75, subsampling=2, optimize=False)
    n = rgb.shape[0] * rgb.shape[1]
    return {"png_bytes_per_pixel": png.tell() / n, "jpeg_bytes_per_pixel": jpg.tell() / n}


def variance(xs):
    return float(np.var(np.asarray(xs, dtype=np.float64))) if len(xs) > 0 else None


def lag1_autocorrelation(xs):
    """Lag-1 autocorrelation r1 = sum((x_t-m)(x_{t+1}-m)) / sum((x_t-m)^2); None if n<3 or zero variance."""
    x = np.asarray(xs, dtype=np.float64)
    if x.size < 3:
        return None
    d = x - x.mean()
    den = float((d * d).sum())
    return None if den <= 1e-18 else float((d[:-1] * d[1:]).sum() / den)


def mean_abs_step(xs):
    """Mean absolute difference between consecutive bands; None if fewer than 2 values."""
    x = np.asarray(xs, dtype=np.float64)
    return None if x.size < 2 else float(np.abs(np.diff(x)).mean())


def band_slices(height, band_height):
    """Viewport-height bands; a final partial band is kept only if it is at least half a band."""
    n_full = height // band_height
    rest = height - n_full * band_height
    edges = [(i * band_height, (i + 1) * band_height) for i in range(n_full)]
    return edges + ([(n_full * band_height, height)] if rest >= band_height / 2 else [])


def rhythm(rgb, l, band_height):
    bg = dominant_colour(rgb)
    mag = sobel_magnitude(l) >= EDGE_THRESHOLD
    non_bg = ~background_mask(rgb, bg)
    bands = band_slices(rgb.shape[0], band_height)
    dens = [float(non_bg[a:b].mean()) for a, b in bands]
    edges = [float(mag[a:b].mean()) for a, b in bands]
    colour = [colourfulness(rgb[a:b]) for a, b in bands]
    ok = len(bands) >= 3
    return {
        "rhythm_band_height_px": band_height,
        "rhythm_band_count": len(bands),
        "rhythm_density_variance": variance(dens) if ok else None,
        "rhythm_density_mean_abs_step": mean_abs_step(dens) if ok else None,
        "rhythm_edge_mean_abs_step": mean_abs_step(edges) if ok else None,
        "rhythm_colourfulness_mean_abs_step": mean_abs_step(colour) if ok else None,
        "rhythm_density_lag1": lag1_autocorrelation(dens) if ok else None,
        "rhythm_edge_variance": variance(edges) if ok else None,
        "rhythm_edge_lag1": lag1_autocorrelation(edges) if ok else None,
        "rhythm_colourfulness_variance": variance(colour) if ok else None,
        "rhythm_colourfulness_lag1": lag1_autocorrelation(colour) if ok else None,
        "rhythm_band_density": dens,
        "rhythm_band_edge_density": edges,
        "rhythm_band_colourfulness": colour,
    }


def extract(rgb, band_height=None):
    h, w = rgb.shape[:2]
    l = luma(rgb)
    hh, ss, vv = hsv(rgb)
    bh = band_height or DEFAULT_BAND_HEIGHT.get(w, min(h, 900))
    return {
        "feature_version": VERSION,
        "width_px": int(w),
        "height_px": int(h),
        "height_in_bands": h / bh,
        "whitespace_ratio": whitespace_ratio(rgb),
        "dominant_colour_rgb": [float(round(c, 2)) for c in dominant_colour(rgb)],
        "colour_count_q": colour_count(rgb),
        "colour_entropy_bits": colour_entropy_bits(rgb),
        **hue_stats(rgb),
        "mean_saturation": float(ss.mean()),
        "mean_luminance": float(l.mean()),
        "rms_contrast": float(l.std()),
        "edge_density": edge_density(l),
        "mean_edge_magnitude": float(sobel_magnitude(l).mean()),
        "symmetry_lr": symmetry_lr(l),
        "symmetry_tb": symmetry_tb(l),
        **mass_balance(ink_map(rgb)),
        "colourfulness_hs": colourfulness(rgb),
        **encoded_sizes(rgb),
        **rhythm(rgb, l, bh),
    }


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    opts = dict(a[2:].split("=", 1) for a in argv if a.startswith("--") and "=" in a)
    band = int(opts["band-height"]) if "band-height" in opts else None
    if not args:
        sys.stderr.write("usage: python3 extract_features.py [--band-height=N] <png>... > out.json\n")
        return 2
    out = {p: extract(load_rgb(p), band) for p in args}
    json.dump({"tool": "extract_features.py", "version": VERSION, "features": out}, sys.stdout, indent=1)
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
