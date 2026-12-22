"""Synthetic-fixture tests proving each image feature behaves as defined.
Run: python3 -m unittest discover -s experiments/ex-ve-vx-001/tools/tests -p 'test_*.py' -v
"""
import os
import sys
import unittest

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import extract_features as F  # noqa: E402


def solid(h, w, colour):
    return np.full((h, w, 3), colour, dtype=np.uint8)


def checkerboard(h, w, cell):
    yy, xx = np.indices((h, w))
    m = ((yy // cell + xx // cell) % 2).astype(np.uint8) * 255
    return np.stack([m, m, m], axis=-1)


def noise(h, w, seed=7):
    return np.random.default_rng(seed).integers(0, 256, size=(h, w, 3), dtype=np.uint8)


class WhitespaceAndColour(unittest.TestCase):
    def test_blank_image_is_all_whitespace(self):
        f = F.extract(solid(100, 120, (255, 255, 255)))
        self.assertEqual(f["whitespace_ratio"], 1.0)
        self.assertEqual(f["colour_count_q"], 1)
        self.assertEqual(f["colour_entropy_bits"], 0.0)
        self.assertEqual(f["edge_density"], 0.0)
        self.assertEqual(f["rms_contrast"], 0.0)

    def test_quarter_ink_gives_three_quarter_whitespace(self):
        im = solid(100, 100, (255, 255, 255))
        im[:50, :50] = (0, 0, 0)
        self.assertAlmostEqual(F.whitespace_ratio(im), 0.75)

    def test_dark_background_counts_as_whitespace(self):
        im = solid(100, 100, (10, 10, 10))
        im[:10, :] = (250, 250, 250)
        self.assertAlmostEqual(F.whitespace_ratio(im), 0.9)

    def test_two_equal_colours_have_one_bit_entropy(self):
        im = solid(100, 100, (255, 0, 0))
        im[:, 50:] = (0, 0, 255)
        self.assertAlmostEqual(F.colour_entropy_bits(im), 1.0)
        self.assertEqual(F.colour_count(im), 2)

    def test_noise_has_high_entropy_and_many_colours(self):
        f = F.extract(noise(200, 200))
        self.assertGreater(f["colour_entropy_bits"], 11.0)
        self.assertLess(f["whitespace_ratio"], 0.05)

    def test_rare_colour_below_threshold_not_counted(self):
        im = solid(100, 100, (255, 255, 255))
        im[0, 0:5] = (255, 0, 0)  # 0.05 % < 0.1 %
        self.assertEqual(F.colour_count(im), 1)


class HueSaturationLuminance(unittest.TestCase):
    def test_pure_red_hue_and_saturation(self):
        f = F.extract(solid(50, 50, (255, 0, 0)))
        self.assertAlmostEqual(f["hue_mean_deg"], 0.0, places=3)
        self.assertAlmostEqual(f["hue_concentration"], 1.0, places=5)
        self.assertAlmostEqual(f["mean_saturation"], 1.0, places=5)
        self.assertEqual(f["chromatic_share"], 1.0)

    def test_pure_green_and_blue_hue(self):
        self.assertAlmostEqual(F.hue_stats(solid(10, 10, (0, 255, 0)))["hue_mean_deg"], 120.0, places=3)
        self.assertAlmostEqual(F.hue_stats(solid(10, 10, (0, 0, 255)))["hue_mean_deg"], 240.0, places=3)

    def test_grey_has_no_hue(self):
        f = F.extract(solid(50, 50, (128, 128, 128)))
        self.assertIsNone(f["hue_mean_deg"])
        self.assertEqual(f["chromatic_share"], 0.0)
        self.assertEqual(f["mean_saturation"], 0.0)

    def test_opposite_hues_have_low_concentration(self):
        im = solid(100, 100, (255, 0, 0))
        im[:, 50:] = (0, 255, 255)
        self.assertLess(F.hue_stats(im)["hue_concentration"], 1e-6)

    def test_luminance_and_contrast(self):
        self.assertAlmostEqual(F.extract(solid(20, 20, (255, 255, 255)))["mean_luminance"], 1.0, places=5)
        self.assertAlmostEqual(F.extract(solid(20, 20, (0, 0, 0)))["mean_luminance"], 0.0, places=5)
        half = solid(100, 100, (0, 0, 0))
        half[:, 50:] = (255, 255, 255)
        f = F.extract(half)
        self.assertAlmostEqual(f["mean_luminance"], 0.5, places=5)
        self.assertAlmostEqual(f["rms_contrast"], 0.5, places=5)


class EdgesAndComplexity(unittest.TestCase):
    def test_fine_checkerboard_has_high_edge_density(self):
        self.assertGreater(F.extract(checkerboard(128, 128, 2))["edge_density"], 0.9)

    def test_coarser_checkerboard_has_lower_edge_density(self):
        fine = F.edge_density(F.luma(checkerboard(128, 128, 2)))
        coarse = F.edge_density(F.luma(checkerboard(128, 128, 32)))
        self.assertGreater(fine, coarse)
        self.assertGreater(coarse, 0.0)

    def test_single_vertical_edge(self):
        half = solid(100, 100, (0, 0, 0))
        half[:, 50:] = (255, 255, 255)
        self.assertAlmostEqual(F.edge_density(F.luma(half)), 0.02)  # two pixel columns

    def test_low_contrast_step_below_threshold_is_not_an_edge(self):
        im = solid(100, 100, (200, 200, 200))
        im[:, 50:] = (210, 210, 210)
        self.assertEqual(F.edge_density(F.luma(im)), 0.0)

    def test_compression_proxy_orders_blank_below_noise(self):
        blank = F.encoded_sizes(solid(128, 128, (255, 255, 255)))
        noisy = F.encoded_sizes(noise(128, 128))
        self.assertLess(blank["png_bytes_per_pixel"], 0.05)
        self.assertGreater(noisy["png_bytes_per_pixel"], 2.5)
        self.assertLess(blank["jpeg_bytes_per_pixel"], noisy["jpeg_bytes_per_pixel"])

    def test_colourfulness_zero_for_grey_and_positive_for_colour(self):
        self.assertAlmostEqual(F.colourfulness(solid(20, 20, (90, 90, 90))), 0.0)
        self.assertGreater(F.colourfulness(noise(64, 64)), 50.0)


class SymmetryAndBalance(unittest.TestCase):
    def test_symmetric_image_scores_one(self):
        im = solid(100, 100, (255, 255, 255))
        im[40:60, 40:60] = (0, 0, 0)
        f = F.extract(im)
        self.assertAlmostEqual(f["symmetry_lr"], 1.0, places=6)
        self.assertAlmostEqual(f["symmetry_tb"], 1.0, places=6)
        self.assertAlmostEqual(f["balance_lr"], 1.0, places=6)
        self.assertAlmostEqual(f["quadrant_balance"], 1.0, places=6)
        self.assertAlmostEqual(f["mass_centre_x"], 0.5, places=6)

    def test_left_black_right_white_has_zero_lr_symmetry_full_tb(self):
        im = solid(100, 100, (0, 0, 0))
        im[:, 50:] = (255, 255, 255)
        l = F.luma(im)
        self.assertAlmostEqual(F.symmetry_lr(l), 0.0, places=5)
        self.assertAlmostEqual(F.symmetry_tb(l), 1.0, places=5)

    def test_all_mass_in_one_quadrant(self):
        im = solid(100, 100, (255, 255, 255))
        im[:20, :20] = (0, 0, 0)
        f = F.extract(im)
        self.assertAlmostEqual(f["balance_lr"], 0.0, places=6)
        self.assertAlmostEqual(f["balance_tb"], 0.0, places=6)
        self.assertAlmostEqual(f["quadrant_balance"], 0.0, places=6)
        self.assertAlmostEqual(f["quadrant_mass_share"][0], 1.0, places=6)
        self.assertLess(f["mass_centre_x"], 0.2)
        self.assertLess(f["mass_centre_y"], 0.2)


class Rhythm(unittest.TestCase):
    def test_band_slicing(self):
        self.assertEqual(F.band_slices(300, 100), [(0, 100), (100, 200), (200, 300)])
        self.assertEqual(len(F.band_slices(349, 100)), 3)   # 49 px remainder dropped
        self.assertEqual(len(F.band_slices(350, 100)), 4)   # 50 px remainder kept

    def test_lag1_known_values(self):
        self.assertAlmostEqual(F.lag1_autocorrelation([1, 0, 1, 0, 1, 0]), -5 / 6)
        self.assertGreater(F.lag1_autocorrelation([1, 2, 3, 4, 5, 6, 7, 8]), 0.5)
        self.assertIsNone(F.lag1_autocorrelation([1, 1, 1, 1]))
        self.assertIsNone(F.lag1_autocorrelation([1, 2]))

    def test_alternating_bands_give_negative_lag1_and_positive_variance(self):
        im = solid(600, 100, (255, 255, 255))
        for i in (0, 2, 4):
            im[i * 100:(i + 1) * 100] = checkerboard(100, 100, 2)
        f = F.extract(im, band_height=100)
        self.assertEqual(f["rhythm_band_count"], 6)
        self.assertLess(f["rhythm_edge_lag1"], -0.5)
        self.assertGreater(f["rhythm_edge_variance"], 0.1)
        self.assertLess(f["rhythm_density_lag1"], -0.5)

    def test_uniform_page_has_zero_variance_and_undefined_lag1(self):
        stripes = np.repeat(checkerboard(1, 100, 2), 600, axis=0)  # vertical stripes: identical in every band
        f = F.extract(stripes, band_height=100)
        self.assertAlmostEqual(f["rhythm_edge_variance"], 0.0, places=6)
        self.assertIsNone(f["rhythm_edge_lag1"])

    def test_mean_abs_step(self):
        self.assertAlmostEqual(F.mean_abs_step([0, 1, 0, 1]), 1.0)
        self.assertAlmostEqual(F.mean_abs_step([1, 2, 4]), 1.5)
        self.assertEqual(F.mean_abs_step([3, 3, 3]), 0.0)
        self.assertIsNone(F.mean_abs_step([1]))

    def test_alternating_bands_have_larger_step_than_uniform(self):
        im = solid(600, 100, (255, 255, 255))
        for i in (0, 2, 4):
            im[i * 100:(i + 1) * 100] = checkerboard(100, 100, 2)
        stripes = np.repeat(checkerboard(1, 100, 2), 600, axis=0)
        self.assertGreater(F.extract(im, band_height=100)["rhythm_edge_mean_abs_step"], 0.5)
        self.assertAlmostEqual(F.extract(stripes, band_height=100)["rhythm_edge_mean_abs_step"], 0.0, places=6)

    def test_short_image_rhythm_is_null(self):
        f = F.extract(solid(150, 100, (255, 255, 255)), band_height=100)
        self.assertIsNone(f["rhythm_density_variance"])

    def test_default_band_height_follows_viewport_width(self):
        self.assertEqual(F.extract(solid(1800, 1440, (255, 255, 255)))["rhythm_band_height_px"], 900)
        self.assertEqual(F.extract(solid(1688, 390, (255, 255, 255)))["rhythm_band_height_px"], 844)


class Determinism(unittest.TestCase):
    def test_same_input_same_output(self):
        im = noise(120, 90, seed=3)
        self.assertEqual(F.extract(im), F.extract(im.copy()))


if __name__ == "__main__":
    unittest.main()
