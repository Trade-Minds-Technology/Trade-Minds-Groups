// Local review only. Measure complete documents and follow the original homepage bookmarks.
import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL || 'http://127.0.0.1:3015';
const {routes, sectionDestinations, homepage} = JSON.parse(readFileSync('content/site-map.json', 'utf8'));
const pages = [...routes.map(item => item.path).filter(Boolean), '/privacy', '/terms', '/cookies', '/review'];
const { order, bookmarks: moved } = JSON.parse(readFileSync('content/home-sections.json', 'utf8'));
const bookmarks=homepage.map(entry=>entry.id);
assert.deepEqual([...order,...Object.keys(moved)].sort(),[...bookmarks].sort());
const browser = await chromium.launch();
const report = [], errors = [];
try {
  const tab = await browser.newPage({reducedMotion:'reduce'});
  tab.setDefaultTimeout(12000);
  tab.on('pageerror', e => errors.push(e.message));
  for (const [width,height] of [[1440,900],[390,844]]) {
    await tab.setViewportSize({width,height});
    for (const path of pages) {
      const response = await tab.goto(base+path);
      assert.equal(response.status(),200,path);
      const data = await tab.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const canonical=document.querySelector('link[rel="canonical"]')?.href;
        const main=document.querySelector('main');
        const heading=main.querySelector('h1')?.textContent;
        const visible=el=>el.getClientRects().length && !el.closest('details:not([open])');
        return {
          canonical, heading, height:document.documentElement.scrollHeight, overflow:document.documentElement.scrollWidth-innerWidth,
          sections:[...main.querySelectorAll('section[id]')].filter(visible).map(el=>el.id),
          phones:[...document.querySelectorAll('a[href^="tel:"]')].map(a=>a.getAttribute('href')),
          anchors:[...document.querySelectorAll('[id]')].map(el=>el.id),
        };
      });
      if (path==='/') assert.deepEqual(data.sections, order);
      assert.ok(data.heading,path);
      assert.equal(data.canonical,'https://trademindsgroups.com'+path);
      assert.equal(data.overflow,0,path);
      assert.ok(data.phones.length && data.phones.every(t=>t==='tel:+918122176424'),path);
      for(const topic of sectionDestinations){
        if(topic.fragment && routes.find(row=>row.id===topic.pageId).path===path)
          assert.ok(data.anchors.includes(topic.fragment),path+'#'+topic.fragment);
      }
      const {height:pageHeight,heading,canonical,overflow,sections}=data;
      report.push({width,path,height:pageHeight,heading,canonical,overflow,sections});
    }
  }
  for (const id of bookmarks) {
    await tab.goto(base+'/#'+id);
    const destination = moved[id] || ('/#'+id);
    await tab.waitForURL(base+destination);
    const fragment = new URL(tab.url()).hash;
    const target = tab.locator(fragment || 'main h1');
    await target.waitFor({state:'visible'});
    assert.equal(tab.url(), base+destination);
  }
  assert.deepEqual(errors,[]);
  const summary={pages:pages.length,widths:[1440,390],topics:sectionDestinations.length,bookmarks:bookmarks.length,errors};
  writeFileSync('docs/results/client-audit.json',JSON.stringify({...summary,report},null,2)+'\n');
  console.log(summary);
} finally {
  await browser.close();
}
