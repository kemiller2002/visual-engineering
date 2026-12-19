import assert from "node:assert/strict";
import { test } from "node:test";
import { bootstrap, bradleyTerry, circularTriads, cliffsDelta, fleissKappa, krippendorffAlpha, mean, randoms, spearman } from "../stats.mjs";

const close = (a, b, tolerance = 1e-3) => assert.ok(Math.abs(a - b) < tolerance, `${a} !~ ${b}`);

test("randoms are deterministic and in [0,1)", () => {
  assert.deepEqual(randoms(42, 5), randoms(42, 5));
  assert.ok(randoms(42, 100).every((r) => r >= 0 && r < 1));
});

test("Krippendorff alpha: perfect agreement is 1", () => {
  close(krippendorffAlpha([[1, 1, 1], [2, 2, 2], [3, 3, 3]], "ordinal"), 1);
});

test("Krippendorff alpha matches the published worked example (nominal 0.743, interval 0.849, ordinal 0.815)", () => {
  // Krippendorff (2011) "Computing Krippendorff's Alpha-Reliability", example B/C data, 4 observers x 12 units.
  const N = null;
  const observers = [
    [1, 2, 3, 3, 2, 1, 4, 1, 2, N, N, N],
    [1, 2, 3, 3, 2, 2, 4, 1, 2, 5, N, 3],
    [N, 3, 3, 3, 2, 3, 4, 2, 2, 5, 1, N],
    [1, 2, 3, 3, 2, 4, 4, 1, 2, 5, 1, N],
  ];
  const units = observers[0].map((_, u) => observers.map((o) => o[u]));
  close(krippendorffAlpha(units, "nominal"), 0.743, 2e-3);
  close(krippendorffAlpha(units, "interval"), 0.849, 2e-3);
  close(krippendorffAlpha(units, "ordinal"), 0.815, 2e-3);
});

test("Fleiss kappa matches the Wikipedia worked example (0.210)", () => {
  const table = [
    [0, 0, 0, 0, 14], [0, 2, 6, 4, 2], [0, 0, 3, 5, 6], [0, 3, 9, 2, 0], [2, 2, 8, 1, 1],
    [7, 7, 0, 0, 0], [3, 2, 6, 3, 0], [2, 5, 3, 2, 2], [6, 5, 2, 1, 0], [0, 2, 2, 3, 7],
  ];
  close(fleissKappa(table), 0.21, 2e-3);
});

test("Bradley-Terry orders a dominant item first and is symmetric for ties", () => {
  const wins = (winner, loser, n) => Array.from({ length: n }, () => ({ winner, loser }));
  const strengths = bradleyTerry([...wins("a", "b", 8), ...wins("b", "a", 2), ...wins("b", "c", 8), ...wins("c", "b", 2), ...wins("a", "c", 9), ...wins("c", "a", 1)]);
  assert.ok(strengths.a > strengths.b && strengths.b > strengths.c);
  const tie = bradleyTerry([...wins("x", "y", 5), ...wins("y", "x", 5)]);
  close(tie.x, tie.y);
});

test("Cliff's delta bounds and Spearman monotonic", () => {
  assert.equal(cliffsDelta([3, 4, 5], [0, 1, 2]), 1);
  assert.equal(cliffsDelta([1, 2], [1, 2]), 0);
  close(spearman([1, 2, 3, 4], [10, 20, 25, 90]), 1);
  close(spearman([1, 2, 3, 4], [9, 7, 5, 1]), -1);
});

test("bootstrap interval contains the estimate for a stable statistic", () => {
  const result = bootstrap([1, 2, 3, 4, 5, 6, 7, 8], mean, { iterations: 500, seed: 3 });
  assert.ok(result.low <= result.estimate && result.estimate <= result.high);
});

test("circular triads: one cycle among three items", () => {
  const beats = (a, b) => ({ ab: true, bc: true, ca: true })[a + b] ?? false;
  assert.equal(circularTriads(["a", "b", "c"], beats), 1);
  assert.equal(circularTriads(["a", "b", "c"], (a, b) => a < b), 0);
});
