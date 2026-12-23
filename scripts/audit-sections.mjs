// Inventory the actual rendered pages, including disclosures and hidden topic panels.
// Shared navigation and the footer are excluded from the copy comparison.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const base = process.env.BASE_URL || 'http://127.0.0.1:3015';
const { routes } = JSON.parse(readFileSync('content/site-map.json', 'utf8'));
const paths = [...routes.map(r => r.path).filter(Boolean), '/privacy', '/terms', '/cookies', '/review'];
const browser = await chromium.launch();
const pages = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const path of paths) {
    const response = await page.goto(base + path);
    if (response?.status() !== 200) throw new Error('Could not open ' + path);
    const data = await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const content = document.querySelector('main');
      const all = (selector, scope = content) => [...scope.querySelectorAll(selector)];
      const text = el => (el?.textContent || '').replace(/\s+/g,' ').trim();
      const ids = all('[id]', document).map(el => el.id);
      const headings = all('h2').map(text);
      const copy = all('h2, h3, p, li, blockquote, summary')
        .filter(el => !el.closest('[aria-hidden=true]')).map(text).filter(s => s.length > 35);
      const sections = all('section, article[id], details[id], fieldset[id]').map(el => ({
        id: el.id, design: el.dataset.section,
        layout: el.dataset.section ? all('h2,h3,p,ul,ol,button,details,a,input,select,table,img,figure,article,blockquote', el).map(x=>x.localName).join(' ') : undefined,
        heading: text(el.querySelector('h1, h2, h3, summary')),
        visible: !!el.getClientRects().length && !el.closest('details:not([open])')
      }));
      return {
        title: text(content.querySelector('h1')), headings, copy, sections,
        tabs: all('[role=tablist]').length, ids, links: [...new Set(all('a[href]', document).map(a => a.href))]
      };
    });
    pages.push({ path, ...data });
  }
} finally {
  await browser.close();
}

const byUrl = new Map(pages.map(r => [r.path, r]));
const broken = [], duplicateIds = [], withinPage = [], copies = new Map(), designs = new Map();
function record(map, key, path) {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(path);
}
for (const { path, ids, links, copy, sections } of pages) {
  for (const id of new Set(ids)) if (ids.indexOf(id) !== ids.lastIndexOf(id)) duplicateIds.push({ path, id });
  for (const text of new Set(copy)) {
    if (copy.indexOf(text) !== copy.lastIndexOf(text)) withinPage.push({ path, text });
    record(copies, text, path);
  }
  for (const s of sections) if (s.design) record(designs, s.design, path + '#' + s.id);
  for (const href of links) {
    const url = new URL(href);
    if (url.origin !== new URL(base).origin || /^\/(api|documents|downloads|art|docs)\//.test(url.pathname)) continue;
    const target = byUrl.get(url.pathname);
    if (!target || (url.hash && !target.ids.includes(decodeURIComponent(url.hash.slice(1))))) {
      broken.push({ path, href });
    }
  }
}
const repeated = map => [...map].filter(([, paths]) => paths.size > 1).map(([value, paths]) => ({ value, paths: [...paths] }));
const sharedCopy = repeated(copies), sharedDesigns = repeated(designs);
const records = pages.map(({ path, title, headings, sections, tabs }) => ({ path, title, headings, sections, tabs }));
// The homepage summary and its full detail can have the same topic number.
const sharedLayouts = sharedDesigns.filter(({value}) => {
  const signatures = pages.flatMap(r => r.sections.filter(s => s.design === value).map(s => s.layout));
  return signatures.length !== new Set(signatures).size;
});
const summary = {
  pages: pages.length, sections: pages.reduce((n, r) => n + r.sections.length, 0),
  orderedHome: pages.find(p => p.path === '/').sections.filter(s => s.design && s.visible).map(s => s.id),
  sharedCopy: sharedCopy.length, sharedTopicNumbers: sharedDesigns.length, repeatedLayouts: sharedLayouts.length, withinPage: withinPage.length,
  duplicateIds: duplicateIds.length, broken: broken.length
};
mkdirSync('docs/results', { recursive: true });
writeFileSync('docs/results/section-audit.json', JSON.stringify({
  summary, sharedDesigns, sharedLayouts, sharedCopy, withinPage, duplicateIds, broken, records
}, null, 2) + '\n');
console.log(summary);
if (broken.length || duplicateIds.length) process.exitCode = 1;
