import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCssColour, relativeLuminance, contrastRatio, composite, flattenLayers, isLargeText, requiredContrast, worstContrast, round2 } from '../lib/colour.mjs';

const hex = (h) => parseCssColour(h);
const near = (actual, expected, tolerance = 0.005) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} not within ${tolerance} of ${expected}`);

test('black on white is 21:1 and white on white is 1:1', () => {
  assert.equal(contrastRatio(hex('#000'), hex('#fff')), 21);
  assert.equal(contrastRatio(hex('#fff'), hex('#fff')), 1);
});

test('#777 on #fff is 4.48:1 (fails 4.5) and #767676 on #fff is 4.54:1 (passes)', () => {
  near(contrastRatio(hex('#777777'), hex('#ffffff')), 4.48);
  assert.ok(contrastRatio(hex('#777'), hex('#fff')) < 4.5);
  near(contrastRatio(hex('#767676'), hex('#ffffff')), 4.54);
  assert.ok(contrastRatio(hex('#767676'), hex('#fff')) >= 4.5);
});

test('known reference pairs', () => {
  near(contrastRatio(hex('#ff0000'), hex('#ffffff')), 4.0, 0.01);
  near(contrastRatio(hex('#0000ff'), hex('#ffffff')), 8.59, 0.01);
  near(contrastRatio(hex('#00ff00'), hex('#000000')), 15.3, 0.01);
  near(contrastRatio(hex('#949494'), hex('#ffffff')), 3.03, 0.01);
});

test('contrast is symmetric for opaque colours', () => {
  assert.equal(round2(contrastRatio(hex('#123456'), hex('#fedcba'))), round2(contrastRatio(hex('#fedcba'), hex('#123456'))));
});

test('relative luminance endpoints and sRGB linearisation', () => {
  assert.equal(relativeLuminance([0, 0, 0]), 0);
  near(relativeLuminance([255, 255, 255]), 1, 1e-9);
  near(relativeLuminance([127.5, 127.5, 127.5]), 0.2140, 0.0005);
});

test('alpha compositing: 50 % black on white is mid grey, contrast 3.98', () => {
  const mixed = composite([0, 0, 0, 0.5], [255, 255, 255, 1]);
  assert.deepEqual(mixed.map(Math.round), [128, 128, 128, 1]);
  near(contrastRatio([0, 0, 0, 0.5], [255, 255, 255, 1]), 3.98, 0.02);
});

test('flattenLayers composites nearest-first layers onto a white canvas', () => {
  assert.deepEqual(flattenLayers([]).map(Math.round), [255, 255, 255, 1]);
  assert.deepEqual(flattenLayers([[0, 0, 0, 0.5]]).map(Math.round), [128, 128, 128, 1]);
  assert.deepEqual(flattenLayers([[255, 0, 0, 0.5], [0, 0, 0, 1]]).map(Math.round), [128, 0, 0, 1]);
});

test('parseCssColour handles the syntaxes Chromium serialises', () => {
  assert.deepEqual(parseCssColour('rgb(1, 2, 3)'), [1, 2, 3, 1]);
  assert.deepEqual(parseCssColour('rgba(1, 2, 3, 0.25)'), [1, 2, 3, 0.25]);
  assert.deepEqual(parseCssColour('rgb(1 2 3 / 50%)'), [1, 2, 3, 0.5]);
  assert.deepEqual(parseCssColour('#fff'), [255, 255, 255, 1]);
  assert.deepEqual(parseCssColour('#00000080').map(round2), [0, 0, 0, 0.5]);
  assert.deepEqual(parseCssColour('transparent'), [0, 0, 0, 0]);
  assert.deepEqual(parseCssColour('color(srgb 1 0 0 / 0.5)'), [255, 0, 0, 0.5]);
  assert.equal(parseCssColour('oklch(0.5 0.1 200)'), null);
  assert.equal(parseCssColour('#12'), null);
});

test('large-text rule: 24 px, or 18.66 px bold', () => {
  assert.equal(isLargeText(24, 400), true);
  assert.equal(isLargeText(23.9, 400), false);
  assert.equal(isLargeText(18.66, 700), true);
  assert.equal(isLargeText(18.66, 600), false);
  assert.equal(isLargeText(18, 700), false);
  assert.equal(requiredContrast(16, 400), 4.5);
  assert.equal(requiredContrast(32, 400), 3);
});

test('worstContrast takes the minimum over candidate backgrounds', () => {
  const fg = hex('#777');
  near(worstContrast(fg, [hex('#fff'), hex('#8a8a8a')]), contrastRatio(fg, hex('#8a8a8a')), 1e-9);
});
