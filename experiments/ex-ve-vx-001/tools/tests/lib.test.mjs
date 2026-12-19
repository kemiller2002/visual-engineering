// Run: node --test experiments/ex-ve-vx-001/tools/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { siteId, siteKey, assignSplit, splitFraction, parseRobots, robotsAllows, boxUnionShare, seededOrderKey } from '../lib/ids.mjs';
import { bodyFontSize, largestFontSize, typeSizeRatio, distinctFamilies, deriveDomFeatures } from '../lib/dom-derive.mjs';
import { classifyError, classifyStatus, detectInterstitial, CONFIG } from '../capture.mjs';
import { sampleFrame, cohortForListing, buildList } from '../build-pilot-list.mjs';

test('siteId is stable, schema-shaped and ignores www/case/trailing slash', () => {
  assert.match(siteId('https://example.com/'), /^VXS-[0-9A-F]{6}$/);
  assert.equal(siteId('https://www.Example.com/'), siteId('https://example.com'));
  assert.equal(siteKey('https://www.example.com/a/b/'), 'example.com/a/b');
  assert.notEqual(siteId('https://example.com/a'), siteId('https://example.com/b'));
});

test('split is deterministic by family and roughly 70/30 over many families', () => {
  assert.equal(assignSplit('vx-pilot-1', 'Studio X'), assignSplit('vx-pilot-1', 'studio x'));
  const n = 2000;
  const share = Array.from({ length: n }, (_, i) => assignSplit('vx-pilot-1', `family-${i}`)).filter((s) => s === 'discovery').length / n;
  assert.ok(share > 0.66 && share < 0.74, `discovery share ${share}`);
  const f = splitFraction('vx-pilot-1', 'a');
  assert.ok(f >= 0 && f < 1);
});

test('robots: disallow, allow precedence, wildcard, agent groups', () => {
  const g = parseRobots('User-agent: *\nDisallow: /api\nAllow: /api/public\nDisallow: /*.pdf$\n\nUser-agent: vx-research-capture\nDisallow: /private/\n# comment\n');
  assert.equal(robotsAllows(g, 'otherbot', '/').allowed, true);
  assert.equal(robotsAllows(g, 'otherbot', '/api/winners').allowed, false);
  assert.equal(robotsAllows(g, 'otherbot', '/api/public/x').allowed, true);
  assert.equal(robotsAllows(g, 'otherbot', '/files/a.pdf').allowed, false);
  assert.equal(robotsAllows(g, 'otherbot', '/files/a.pdf?x=1').allowed, true);
  assert.equal(robotsAllows(g, 'vx-research-capture', '/private/a').allowed, false);
  assert.equal(robotsAllows(g, 'vx-research-capture', '/api/winners').allowed, true); // specific group replaces *
  assert.equal(robotsAllows(parseRobots('User-agent: *\nDisallow: /'), 'x', '/anything').allowed, false);
  assert.equal(robotsAllows(parseRobots('User-agent: *\nDisallow:'), 'x', '/anything').allowed, true);
  assert.equal(robotsAllows(parseRobots(''), 'x', '/').allowed, true);
});

test('boxUnionShare: empty, full, half, overlap counted once, clipped', () => {
  const region = { width: 80, height: 80 }; // multiples of the 4 px grid cell, so shares are exact
  assert.equal(boxUnionShare([], region), 0);
  assert.equal(boxUnionShare([{ x: 0, y: 0, w: 80, h: 80 }], region), 1);
  assert.equal(boxUnionShare([{ x: 0, y: 0, w: 40, h: 80 }], region), 0.5);
  assert.equal(boxUnionShare([{ x: 0, y: 0, w: 40, h: 80 }, { x: 0, y: 0, w: 40, h: 80 }, { x: 20, y: 0, w: 20, h: 80 }], region), 0.5);
  assert.equal(boxUnionShare([{ x: 0, y: 0, w: 1, h: 1 }], region), 0); // sub-cell boxes that miss every cell centre count as 0
  assert.equal(boxUnionShare([{ x: -50, y: -50, w: 500, h: 500 }], region), 1);
});

test('type features: body size is the character-weighted mode; ratio = largest/body', () => {
  const hist = { 16: 900, 14: 50, 64: 20 };
  assert.equal(bodyFontSize(hist), 16);
  assert.equal(largestFontSize(hist), 64);
  assert.equal(typeSizeRatio(hist), 4);
  assert.equal(typeSizeRatio({}), null);
  assert.equal(distinctFamilies({ inter: 990, arial: 5, georgia: 100 }), 2); // arial < 1 % share
});

test('deriveDomFeatures computes shares within fold and capped page', () => {
  const raw = {
    viewport: { width: 80, height: 80 }, page_height: 320, node_count: 10, img_count: 1,
    heading_counts: { h1: 1, h2: 2, h3: 0, h4: 0, h5: 0, h6: 0 }, link_count: 3, button_count: 1, canvas_count: 0, video_count: 0,
    webgl_contexts_requested: 0, animations_running: 0, elements_with_transition: 0, text_chars_visible: 5,
    font_family_chars: { a: 5 }, font_size_hist_chars: { 16: 5 },
    text_boxes: [{ x: 0, y: 0, w: 80, h: 40 }], image_boxes: [{ x: 0, y: 80, w: 80, h: 80 }],
    transfer_bytes_resource_timing: 1, resource_count: 1, nav_timing: null,
  };
  const f = deriveDomFeatures(raw, 320);
  assert.equal(f.text_area_share_fold, 0.5);
  assert.equal(f.image_area_share_fold, 0);
  assert.equal(f.text_area_share_full, 0.125);
  assert.equal(f.image_area_share_full, 0.25);
  assert.equal(f.dom_heading_count, 3);
  assert.equal(f.page_height_viewports, 4);
  assert.equal(f.load_event_end_ms, null);
});

test('capture classification helpers', () => {
  assert.deepEqual(classifyStatus(200), { status: 'ok', reason: null });
  assert.equal(classifyStatus(403).status, 'blocked');
  assert.equal(classifyStatus(429).status, 'blocked');
  assert.equal(classifyStatus(500).status, 'failed');
  assert.equal(classifyStatus(null).status, 'failed');
  assert.equal(classifyError('page.goto: Timeout 45000ms exceeded'), 'timeout');
  assert.equal(classifyError('net::ERR_TUNNEL_CONNECTION_FAILED at https://x'), 'proxy_refused_or_unreachable');
  assert.equal(classifyError('net::ERR_NAME_NOT_RESOLVED'), 'dns_failure');
  assert.equal(detectInterstitial({ text_chars_visible: 44, title_head: '', body_text_head: 'Please wait while your request is being verified...' }), true);
  assert.equal(detectInterstitial({ text_chars_visible: 5000, title_head: '', body_text_head: 'We added captcha support to our product' }), false);
  assert.equal(detectInterstitial({ text_chars_visible: 100, title_head: 'Studio', body_text_head: 'Work About Contact' }), false);
  assert.equal(CONFIG.fullPageCapPx, 12000);
  assert.equal(CONFIG.states.length, 3);
});

test('pilot list: seeded sampling is deterministic, filters social hosts, cohort mapping', () => {
  const rows = [['Q1', 'a', 'https://a.example/', ''], ['Q2', 'b', 'http://b.example/', ''], ['Q3', 'c', 'https://www.facebook.com/c', ''], ['Q1', 'a', 'https://z.example/', '']];
  const s1 = sampleFrame(rows, 5, 'seed');
  assert.deepEqual(s1, sampleFrame([...rows].reverse().sort(), 5, 'seed'));
  assert.equal(s1.length, 2);
  assert.ok(seededOrderKey('seed', 'Q1') !== seededOrderKey('seed2', 'Q1'));
  assert.equal(cohortForListing('winners'), 'W');
  assert.equal(cohortForListing('stars'), 'N');
  const list = buildList(
    { entries: [{ listing: 'winners', tier: 'Site of the Day (SOTD)', detail: 'https://award.example/d/1', url: 'https://w.example', category: 'Portfolio', country: 'X', credit: 'Fam', badge: 'Site of the Day 19 Dec 2026', scores: {} }] },
    { frames: Object.fromEntries(['Q190637', 'Q82604', 'Q37038', 'Q11633', 'Q12271', 'Q4116214', 'Q49389', 'Q507443', 'Q7397'].map((q) => [q, { industry_label: q, rows: [[`${q}-1`, 'n', `https://${q.toLowerCase()}.example/`, '']] }])) },
  );
  assert.equal(list.length, 10);
  assert.equal(list[0].award[0].year, 2026);
  assert.equal(list[0].award[0].evidence_grade, 'S');
  assert.ok(list.every((r) => ['discovery', 'holdout'].includes(r.split) && r.version_matches_award === 'unknown'));
});
