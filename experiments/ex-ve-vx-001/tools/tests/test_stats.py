"""Run: python3 -m unittest discover -s experiments/ex-ve-vx-001/tools/tests -p 'test_*.py' -v"""
import os
import sys
import unittest

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import stats as S  # noqa: E402


class CliffsDelta(unittest.TestCase):
    def test_extremes_and_zero(self):
        self.assertEqual(S.cliffs_delta([5, 6, 7], [1, 2, 3]), 1.0)
        self.assertEqual(S.cliffs_delta([1, 2, 3], [5, 6, 7]), -1.0)
        self.assertEqual(S.cliffs_delta([1, 2, 3], [1, 2, 3]), 0.0)

    def test_known_value_and_missing(self):
        # pairs: (1,2)<, (3,2)>  -> 0 ; with None ignored
        self.assertEqual(S.cliffs_delta([1, 3, None], [2]), 0.0)
        self.assertAlmostEqual(S.cliffs_delta([2, 3], [1, 2]), (3 - 0) / 4)
        self.assertIsNone(S.cliffs_delta([], [1]))

    def test_bootstrap_is_seeded_and_brackets_estimate(self):
        rng = np.random.default_rng(1)
        a, b = list(rng.normal(1, 1, 30)), list(rng.normal(0, 1, 30))
        ci1 = S.bootstrap_ci(a, b, S.cliffs_delta, n_boot=300, seed=5)
        ci2 = S.bootstrap_ci(a, b, S.cliffs_delta, n_boot=300, seed=5)
        self.assertEqual(ci1, ci2)
        d = S.cliffs_delta(a, b)
        self.assertTrue(ci1[0] <= d <= ci1[1])
        self.assertIsNone(S.bootstrap_ci([1], [1, 2], S.cliffs_delta))


class Descriptives(unittest.TestCase):
    def test_describe(self):
        d = S.describe([1, 2, 3, 4, None])
        self.assertEqual((d["n"], d["median"], d["min"], d["max"], d["mean"]), (4, 2.5, 1.0, 4.0, 2.5))
        self.assertEqual(S.describe([])["n"], 0)

    def test_relative_difference(self):
        self.assertEqual(S.relative_difference(0, 0), 0.0)
        self.assertAlmostEqual(S.relative_difference(90, 110), 0.2)
        self.assertEqual(S.relative_difference(5, 5), 0.0)
        self.assertIsNone(S.relative_difference(None, 1))
        self.assertEqual(S.relative_difference(0, 1), 2.0)


class Classifier(unittest.TestCase):
    def test_nearest_centroid_separable_and_majority(self):
        X = np.array([[0.0, 0.0], [0.1, 0.2], [5.0, 5.0], [5.2, 4.9], [np.nan, 5.1]])
        y = ["a", "a", "b", "b", "b"]
        self.assertEqual(S.nearest_centroid_predict(X, y, np.array([[0.0, 0.1], [5.0, 5.0]])), ["a", "b"])
        self.assertEqual(S.majority_predict(y, 2), ["b", "b"])

    def test_leave_group_out_never_trains_on_test_group(self):
        X = np.arange(12, dtype=float).reshape(6, 2)
        y = ["a", "a", "a", "b", "b", "b"]
        groups = ["g1", "g1", "g2", "g3", "g3", "g4"]
        seen = []

        def spy(Xtr, ytr, Xte):
            seen.append((len(ytr), len(Xte)))
            return ["a"] * len(Xte)

        pred = S.leave_group_out(X, y, groups, spy)
        self.assertEqual(sorted(seen), sorted([(4, 2), (5, 1), (4, 2), (5, 1)]))
        self.assertEqual(pred, ["a"] * 6)
        self.assertEqual(S.accuracy(y, pred), 0.5)
        self.assertEqual(S.balanced_accuracy(y, pred), 0.5)

    def test_random_labels_do_not_beat_chance_much(self):
        rng = np.random.default_rng(0)
        X = rng.normal(size=(200, 5))
        y = [("a" if v else "b") for v in rng.integers(0, 2, 200)]
        pred = S.leave_group_out(X, y, list(range(200)), S.nearest_centroid_predict)
        self.assertLess(abs(S.accuracy(y, pred) - 0.5), 0.12)


if __name__ == "__main__":
    unittest.main()
