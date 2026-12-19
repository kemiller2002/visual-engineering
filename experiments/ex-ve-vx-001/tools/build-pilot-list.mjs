#!/usr/bin/env node
// Builds the stratified pilot candidate list from retrieved inputs (pure transformation + one write).
// Usage: node build-pilot-list.mjs > pilot-list-v0-1.json
import { readFile } from 'node:fs/promises';
import { siteId, siteKey, normalisedHost, assignSplit, seededOrderKey } from './lib/ids.mjs';

export const SEED = 'vx-pilot-1';
const here = new URL('./inputs/', import.meta.url);
const readJson = async (name) => JSON.parse(await readFile(new URL(name, here), 'utf8'));

// Award tier -> cohort (design choice D): winners (SOTD/SOTM) = W; Nominee/Star = N.
export const cohortForListing = (listing) => (['winners', 'monthlywinners'].includes(listing) ? 'W' : 'N');

const yearOf = (badge) => { const m = /(\d{4})/.exec(badge || ''); return m ? Number(m[1]) : null; };

export const awardRecord = (e) => ({
  site_id: siteId(e.url),
  url: e.url,
  cohort: cohortForListing(e.listing),
  award: [{
    body: 'CSS Winner (csswinner.com)',
    tier: e.tier,
    category: e.category,
    year: yearOf(e.badge),
    source_url: e.detail,
    judging_method: null,
    evidence_grade: 'S',
    badge_verbatim: e.badge,
    body_published_scores: e.scores,
  }],
  industry: e.category || 'unknown',
  purpose: e.category || 'unknown',
  agency: e.credit || null,
  family: (e.credit || normalisedHost(e.url)).trim().toLowerCase(),
  region: e.country || null,
  selection: { method: 'listing order on awarding body site', frame: `csswinner.com /${e.listing}`, retrieved: '2026-12-19' },
});

const SOCIAL = /(^|\.)(facebook|instagram|linkedin|twitter|x|youtube|tiktok|vk|t)\.(com|me|ru)$/;
const httpsUrl = (u) => u.replace(/^http:\/\//i, 'https://');
const usable = (row) => /^https?:\/\//i.test(row[2]) && !SOCIAL.test(normalisedHost(httpsUrl(row[2])));

// Seeded neutral sample: one row per QID (lexicographically first website), ordered by SHA-256(seed:qid).
export const sampleFrame = (rows, k, seed) => {
  const byQid = rows.filter(usable).reduce((m, r) => (m.has(r[0]) ? m : new Map([...m, [r[0], r]])), new Map());
  return [...byQid.values()]
    .map((r) => ({ r, key: seededOrderKey(seed, r[0]) }))
    .sort((a, b) => (a.key < b.key ? -1 : 1))
    .slice(0, k)
    .map(({ r }) => r);
};

export const CONTROL_QUOTAS = Object.freeze([
  { cohort: 'P', qid: 'Q190637', k: 5 }, { cohort: 'P', qid: 'Q82604', k: 3 }, { cohort: 'P', qid: 'Q37038', k: 3 },
  { cohort: 'P', qid: 'Q11633', k: 2 }, { cohort: 'P', qid: 'Q12271', k: 2 },
  { cohort: 'C', qid: 'Q4116214', k: 4 }, { cohort: 'C', qid: 'Q49389', k: 4 }, { cohort: 'C', qid: 'Q507443', k: 4 }, { cohort: 'C', qid: 'Q7397', k: 3 },
]);

export const controlRecord = (cohort, industry, qid) => ([id, label, website, country]) => {
  const url = httpsUrl(website);
  return {
    site_id: siteId(url),
    url,
    cohort,
    award: [],
    industry,
    purpose: cohort === 'P' ? 'design-led professional services (matched to DesignAgency/Portfolio/Art categories)' : 'conventional commercial organisation (matched to Business-Corporate/Services/Tour-Travel/Technology categories)',
    agency: null,
    family: normalisedHost(url),
    region: country || null,
    selection: { method: `seeded hash order (seed ${SEED}) over Wikidata items with industry (P452) = ${qid} and an official website (P856)`, frame: `wikidata:${qid} (${industry})`, wikidata_item: id, wikidata_label: label, original_website_value: website, retrieved: '2026-12-19', award_search: 'none performed: "no award found" means not searched, not absence' },
  };
};

const finalise = (rec) => ({
  ...rec,
  site_key: siteKey(rec.url),
  version_matches_award: 'unknown',
  split: assignSplit(SEED, rec.family),
});

export const buildList = (awards, frames) => {
  const awardRecs = awards.entries.map(awardRecord);
  const controls = CONTROL_QUOTAS.flatMap(({ cohort, qid, k }) =>
    sampleFrame(frames.frames[qid].rows, k, SEED).map(controlRecord(cohort, frames.frames[qid].industry_label, qid)));
  const all = [...awardRecs, ...controls].map(finalise);
  // Drop later duplicates of the same site_id (kept first), pure.
  return all.filter((r, i) => all.findIndex((o) => o.site_id === r.site_id) === i);
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const list = buildList(await readJson('csswinner-selected-2026-12-19.json'), await readJson('wikidata-control-frames-2026-12-19.json'));
  process.stdout.write(`${JSON.stringify(list, null, 1)}\n`);
}
