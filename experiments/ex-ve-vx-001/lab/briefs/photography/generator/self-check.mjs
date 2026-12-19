import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const base = '/home/user/visual-engineering/experiments/ex-ve-vx-001/lab/briefs/photography';
const content = JSON.parse(readFileSync(`${base}/content.json`, 'utf8'));
const names = ['v1-baseline','v2-refined','v3-concept-a','v4-concept-b','v5-ablation-signature','v5-ablation-typography'];
const lum = ([r,g,b]) => { const f = v => { const s = v/255; return s <= 0.03928 ? s/12.92 : ((s+0.055)/1.055)**2.4; }; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05); };
const b = await chromium.launch();
const checkOne = async (n) => {
  const url = `file://${base}/variants/${n}/index.html`;
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const reqs = []; p.on('request', r => { if (!r.url().startsWith('file://') || r.url() !== url) reqs.push(r.url()); });
  await p.goto(url); await p.waitForTimeout(500);
  const dom = await p.evaluate((content) => {
    const norm = s => s.replace(/\s+/g,' ').trim();
    const text = norm(document.body.textContent); const inner = norm(document.body.innerText);
    const ids = [...document.querySelectorAll('[id]')].map(e=>e.id);
    const cta = [...document.querySelectorAll('[data-cta="primary"]')];
    const parse = c => { const m = c.match(/[\d.]+/g).map(Number); return m; };
    const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c.slice(0,3); } return [255,255,255]; };
    const overImage = el => { const r = el.getBoundingClientRect(); return [...document.querySelectorAll('svg.photo')].some(s => { const q = s.getBoundingClientRect(); return !(q.right <= r.left || q.left >= r.right || q.bottom <= r.top || q.top >= r.bottom) && !s.contains(el); }); };
    const leaves = [...document.querySelectorAll('main *, header *, footer *')].filter(e => !e.closest('svg') && [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()));
    const pairs = leaves.map(e => { const cs = getComputedStyle(e); return { t: norm(e.textContent).slice(0,28), fg: parse(cs.color).slice(0,3), bg: bgOf(e), size: parseFloat(cs.fontSize), weight: +cs.fontWeight, overImage: overImage(e) }; });
    return {
      missingText: content.texts.filter(t => !text.includes(t)), missingInner: content.texts.filter(t => !inner.includes(t)),
      h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang, title: document.title,
      landmarks: ['header','nav','main','footer'].map(t => document.querySelectorAll(t).length),
      skip: !!document.querySelector('a[href="#main"]') && document.body.querySelector('a') === document.querySelector('a.skip'),
      dupIds: ids.filter((x,i)=>ids.indexOf(x)!==i),
      navOk: content.nav.every(nv => document.getElementById(nv.anchor_id) && document.querySelector(`nav a[href="#${nv.anchor_id}"]`)?.textContent.trim() === nv.label),
      itemsOk: content.items.every(it => document.getElementById(it.anchor_id)),
      cta: cta.map(c => [c.tagName, c.getAttribute('href'), c.textContent.trim()]),
      mailto: !!document.querySelector(`a[href="${content.contact.mailto}"]`),
      imgsNoAlt: [...document.querySelectorAll('svg')].filter(s => !(s.getAttribute('role')==='img' && s.getAttribute('aria-label')) && s.getAttribute('aria-hidden')!=='true' && !s.closest('[aria-hidden="true"]')).length,
      headings: [...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName).join(''),
      scripts: document.querySelectorAll('script').length, leak: /baseline|refined|concept|ablation|variant|v[1-5]\b/i.test(text),
      pairs, sw390: document.documentElement.scrollWidth,
    };
  }, content);
  const contrast = dom.pairs.map(x => ({ ...x, r: Math.round(ratio(x.fg, x.bg)*100)/100, need: (x.size >= 24 || (x.size >= 18.66 && x.weight >= 700)) ? 3 : 4.5 }));
  const fails = contrast.filter(x => x.r < x.need).map(x => `${x.t} ${x.r} (${x.size}px)`);
  const minC = Math.min(...contrast.map(x=>x.r));
  const overImg = contrast.filter(x => x.overImage).map(x => x.t);
  // keyboard: tab through all, check focus indicator
  const focusables = await p.evaluate(() => document.querySelectorAll('a[href],button').length);
  const noFocus = [];
  for (let i = 0; i < focusables; i++) { await p.keyboard.press('Tab'); const f = await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { t: e.textContent.trim().slice(0,20), ok: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2, r: e.getBoundingClientRect().width }; }); if (!f.ok || f.r < 1) noFocus.push(f.t); }
  // tap targets at 390
  const small = await p.evaluate(() => [...document.querySelectorAll('a[href]')].filter(a => !a.classList.contains('skip')).map(a => { const r = a.getBoundingClientRect(); return [a.textContent.trim().slice(0,16), Math.round(r.width), Math.round(r.height)]; }).filter(x => x[2] < 24));
  // 200% text
  const big = {};
  for (const w of [390, 1440]) { await p.setViewportSize({ width: w, height: 900 }); await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; }); await p.waitForTimeout(150); big[w] = await p.evaluate(() => document.documentElement.scrollWidth); await p.screenshot({ path: `${n}-200-${w}.png`, fullPage: true }); await p.evaluate(() => { document.documentElement.style.fontSize = ''; }); }
  await p.setViewportSize({ width: 1440, height: 900 }); const sw1440 = await p.evaluate(() => document.documentElement.scrollWidth);
  await ctx.close();
  // reduced motion
  const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p2 = await ctx2.newPage(); await p2.goto(url); await p2.waitForTimeout(300);
  const rm = await p2.evaluate(() => ({ anims: document.getAnimations().length, trans: [...document.querySelectorAll('*')].filter(e => { const d = getComputedStyle(e).transitionDuration; return d.split(',').some(x => parseFloat(x) > 0); }).length, smooth: getComputedStyle(document.documentElement).scrollBehavior }));
  await ctx2.close();
  const ctx3 = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p3 = await ctx3.newPage(); await p3.goto(url); await p3.waitForTimeout(300);
  const anims = await p3.evaluate(() => document.getAnimations().length); await ctx3.close();
  const { pairs, ...rest } = dom;
  return { variant: n, ...rest, requests: reqs, contrastFails: fails, minContrast: minC, textOverImage: overImg, focusables, noFocus, tapUnder24: small, sw1440, scroll200: big, reducedMotion: rm, animationsNormal: anims };
};
const results = []; for (const n of names) results.push(await checkOne(n));
await b.close();
writeFileSync('self-check.json', JSON.stringify(results, null, 1));
results.forEach(r => console.log(JSON.stringify(r)));
