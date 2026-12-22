"""Small pure statistics helpers (numpy only). No scipy/sklearn is available by design."""
import numpy as np


def clean(xs):
    return [float(x) for x in xs if x is not None and not (isinstance(x, float) and np.isnan(x))]


def cliffs_delta(a, b):
    """P(a > b) - P(a < b) over all pairs; +1 means every a exceeds every b. None if a group is empty."""
    a, b = np.asarray(clean(a)), np.asarray(clean(b))
    if a.size == 0 or b.size == 0:
        return None
    diff = a[:, None] - b[None, :]
    return float(((diff > 0).sum() - (diff < 0).sum()) / (a.size * b.size))


def bootstrap_ci(a, b, stat, n_boot=2000, seed=20261219, level=0.95):
    """Percentile bootstrap interval, resampling independently within each group. Returns [lo, hi] or None."""
    a, b = np.asarray(clean(a)), np.asarray(clean(b))
    if a.size < 2 or b.size < 2:
        return None
    rng = np.random.default_rng(seed)
    vals = [stat(a[rng.integers(0, a.size, a.size)], b[rng.integers(0, b.size, b.size)]) for _ in range(n_boot)]
    lo, hi = np.quantile(vals, [(1 - level) / 2, 1 - (1 - level) / 2])
    return [float(lo), float(hi)]


def describe(xs):
    v = np.asarray(clean(xs))
    if v.size == 0:
        return {"n": 0, "mean": None, "median": None, "q1": None, "q3": None, "min": None, "max": None}
    q1, med, q3 = np.quantile(v, [0.25, 0.5, 0.75])
    return {"n": int(v.size), "mean": float(v.mean()), "median": float(med), "q1": float(q1), "q3": float(q3),
            "min": float(v.min()), "max": float(v.max())}


def relative_difference(x, y):
    """|x - y| / mean(|x|, |y|); 0 when both are 0; None when either is missing."""
    if x is None or y is None:
        return None
    den = (abs(x) + abs(y)) / 2.0
    return 0.0 if den == 0 else abs(x - y) / den


def standardise_fit(X):
    """Column medians (for imputation), means and SDs computed on training rows only (NaN-aware)."""
    med = np.nanmedian(X, axis=0)
    filled = np.where(np.isnan(X), med, X)
    mu = filled.mean(axis=0)
    sd = filled.std(axis=0)
    return {"median": med, "mean": mu, "sd": np.where(sd > 0, sd, 1.0)}


def standardise_apply(X, fit):
    filled = np.where(np.isnan(X), fit["median"], X)
    return (filled - fit["mean"]) / fit["sd"]


def nearest_centroid_predict(X_train, y_train, X_test):
    """Standardise on train, predict the class whose centroid is nearest (Euclidean). Ties -> lowest label."""
    fit = standardise_fit(X_train)
    Z, Zt = standardise_apply(X_train, fit), standardise_apply(X_test, fit)
    labels = sorted(set(y_train))
    cents = np.stack([Z[np.asarray(y_train) == c].mean(axis=0) for c in labels])
    d = ((Zt[:, None, :] - cents[None, :, :]) ** 2).sum(axis=-1)
    return [labels[i] for i in d.argmin(axis=1)]


def majority_predict(y_train, n):
    labels = sorted(set(y_train))
    counts = [list(y_train).count(c) for c in labels]
    return [labels[int(np.argmax(counts))]] * n


def leave_group_out(X, y, groups, predict):
    """Leave-one-group-out predictions; `predict(X_train, y_train, X_test)` -> labels."""
    y, groups = list(y), list(groups)
    out = [None] * len(y)
    for g in sorted(set(groups)):
        test = [i for i, gg in enumerate(groups) if gg == g]
        train = [i for i, gg in enumerate(groups) if gg != g]
        for i, p in zip(test, predict(X[train], [y[j] for j in train], X[test])):
            out[i] = p
    return out


def accuracy(y, p):
    return float(np.mean([a == b for a, b in zip(y, p)])) if len(y) else None


def balanced_accuracy(y, p):
    labels = sorted(set(y))
    recalls = [np.mean([pp == c for yy, pp in zip(y, p) if yy == c]) for c in labels]
    return float(np.mean(recalls)) if recalls else None
