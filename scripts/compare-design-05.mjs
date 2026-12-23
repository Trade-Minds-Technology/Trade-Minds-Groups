// Compares the site with the original Sample 05 in one Chromium session: matching element boxes and section captures.
//   node scripts/compare-design-05.mjs [--sizes=1440,390] [--measure] [--out=docs/design-05-after]
// The first production capture in this review is frozen in docs/verification/before.
// REF_URL is the unmodified sample; BASE_URL is the production build under test.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const base = process.env.BASE_URL || 'http://127.0.0.1:3005';
const reference = process.env.REF_URL || 'http://127.0.0.1:4196/05.html';
const out = arg('out', 'docs/design-05-after');
const sizes = [[1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844], [360, 800]].filter(([w]) => arg('sizes', '') === '' || arg('sizes').split(',').includes(String(w)));
mkdirSync(`${out}/captures`, { recursive: true });
mkdirSync(`${out}/overlays`, { recursive: true });
const baseline = JSON.parse(readFileSync('docs/verification/before/measurements.json', 'utf8')).views;
const beforeAt = (width) => baseline.find(v => v.width === width)?.after ?? {};

// one name per compared element: [selector in the sample, selector in the site]
const c = (name) => `:is([class$="_${name}"], [class*="_${name} "])`; // CSS-module class names end in their local name
const pairs = {
  header: ['header', 'header'], logo: ['header .brand img', 'header a[href="/"] img'], brand: ['header .brand span', 'header a[href="/"] span'], nav: ['header nav', '#site-menu > ul'], headerCta: ['header .head-actions .btn', `header .btn${c('cta')}`], menu: ['header .menu', 'header [aria-controls="site-menu"]'],
  hero: ['.hero', '#home'], eyebrow: ['.hero .label', '#home .label'], h1: ['h1', 'h1'], copy: ['.lead p', '#home h1 + p'], primary: ['.lead .btn', '#home .btn'], secondary: ['.lead .walk', `#home ${c('walk')}`],
  heroImage: ['.duo', `#home ${c('photo')}`], orbit: ['.trails', `#home ${c('trails')}`], note: ['.script-note', `#home ${c('script')}`], roadmap: ['.plan-chip', `#home ${c('chip')}`],
  shortcut1: ['.portal:nth-child(1)', '#home li:nth-child(1) > a'], shortcut2: ['.portal:nth-child(2)', '#home li:nth-child(2) > a'], shortcut3: ['.portal:nth-child(3)', '#home li:nth-child(3) > a'], shortcutTitle: ['.portal strong', '#home li strong'], shortcutText: ['.portal small', '#home li small'], shortcutArrow: ['.portal i', `#home li ${c('go')}`],
  divisions: ['#divisions', '#divisions'], divisionsLabel: ['#divisions .label', '#divisions .label'], divisionsTitle: ['#divisions h2', '#divisions h2'], nextButton: ['#divisions .arrows button:last-child', '#divisions [aria-label="Next division"]'], frontCard: ['.card[data-position="0"]', '#divisions [data-position="0"]'], rightCard: ['.card[data-position="1"]', '#divisions [data-position="1"]'], cardTitle: ['.card[data-position="0"] strong', '#divisions [data-position="0"] strong'], picks: ['.division-picks', '#divisions [role="group"]'],
  one: ['#one', '#one'], oneTitle: ['#one h2', '#one h2'], oneCard: ['.cap-description', `#one ${c('card')}`], oneWheel: ['.wheel', '#one [role="group"]'], oneButton: ['#one .btn', '#one .btn'],
  systems: ['#systems', '#systems'], systemsTitle: ['#systems h2', '#systems h2'], systemsButton: ['#systems .actions .btn', '#systems .btn'],
  closing: ['.last-band', '#next-step'], closingTitle: ['.last-band h2', '#next-step h2'], closingButton: ['.last-band .btn', '#next-step .btn'],
  footer: ['footer', 'footer'], footerLogo: ['footer .brand img', 'footer a[href="/"] img'], footerColumn: ['.footer-links > div:nth-child(2) > b', 'footer nav h2'], footerLink: ['.footer-links > div:nth-child(2) button', 'footer nav li a'],
};
// sections captured below the sticky header
const views = { hero: null, divisions: ['#divisions', '#divisions'], one: ['#one', '#one'], systems: ['#systems', '#systems'], closing: ['.last-band', '#next-step'], footer: ['footer', 'footer'] };

const read = ([selectors, which]) => Object.fromEntries(Object.entries(selectors).map(([name, pair]) => {
  const el = document.querySelector(pair[which]);
  if (!el || !el.checkVisibility({ visibilityProperty: true })) return [name, null];
  const range = document.createRange(); range.selectNodeContents(el);
  // a column heading is inline in the sample and a block here, so its text is measured
  const r = (name === 'footerColumn' ? range : el).getBoundingClientRect(), cs = getComputedStyle(el);
  const textual = ['H1', 'H2', 'P', 'STRONG', 'SMALL'].includes(el.tagName);
  // count distinct text baselines, so wrapping can be compared
  const lines = textual ? new Set([...range.getClientRects()].filter((x) => x.width > 2).map((x) => Math.round(x.bottom / 6))).size : undefined;
  const n = (v) => +v.toFixed(1);
  return [name, { x: n(r.x), y: n(r.y + scrollY), width: n(r.width), height: n(r.height), font: n(parseFloat(cs.fontSize)), weight: cs.fontWeight, lines }];
}));

const browser = await chromium.launch();
const open = async (url, width, height) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: '.playbar{display:none!important}html{scroll-behavior:auto!important}' });
  await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await document.fonts.ready; await Promise.all([...document.images].filter((i) => i.checkVisibility()).map((i) => i.decode().catch(() => {}))); });
  return page;
};

const results = await Promise.all(sizes.map(async ([width, height]) => {
  const pages = await Promise.all([open(reference, width, height), open(base + '/', width, height)]);
  const boxes = await Promise.all(pages.map((p, i) => p.evaluate(read, [pairs, i])));
  const facts = await Promise.all(pages.map((p) => p.evaluate(() => ({ pageHeight: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth }))));
  if (!process.argv.includes('--measure')) {
    // room below both pages, so the last sections can also be lined up under the header
    await Promise.all(pages.map((p) => p.addStyleTag({ content: 'html::after{content:"";display:block;height:100vh}' })));
    for (const [name, pair] of Object.entries(views)) {
      await Promise.all(pages.map(async (p, i) => {
        await p.evaluate(([sel]) => { const top = sel ? document.querySelector(sel).getBoundingClientRect().top + scrollY - document.querySelector('header').offsetHeight : 0; scrollTo(0, Math.round(top)); }, [pair?.[i]]);
        await p.waitForTimeout(250);
        await p.screenshot({ path: `${out}/captures/${i ? 'after' : 'reference'}-${width}-${name}.jpg`, type: 'jpeg', quality: 86 });
      }));
      // both layers at half strength: matching edges stay crisp, differences show double
      const layer = await sharp(`${out}/captures/after-${width}-${name}.jpg`).ensureAlpha(0.5).png().toBuffer();
      await sharp(`${out}/captures/reference-${width}-${name}.jpg`).composite([{ input: layer }]).jpeg({ quality: 82 }).toFile(`${out}/overlays/${width}-${name}.jpg`);
    }
  }
  await Promise.all(pages.map((p) => p.close()));
  return { width, height, reference: { ...facts[0], ...boxes[0] }, before: beforeAt(width), after: { ...facts[1], ...boxes[1] } };
}));
await browser.close();
writeFileSync(`${out}/measurements.json`, JSON.stringify({ units: 'CSS px; y is the distance from the top of the page', reference, base, views: results }, null, 1));
if (process.argv.includes('--print')) {
  const f = (o) => (o == null ? '-' : typeof o !== 'object' ? o : `${o.x},${o.y} ${o.width}x${o.height} f${o.font}/${o.weight}${o.lines ? ` L${o.lines}` : ''}`);
  for (const v of results) { console.log(`## ${v.width}`); for (const k of Object.keys(v.reference)) console.log(k.padEnd(15), f(v.reference[k]).toString().padEnd(44), f(v.after[k])); }
}
console.log('done', results.map((r) => r.width).join(' '));
