// Motion evidence for Design 05: the sample and the site side by side under one scroll script, the site alone, and a touch phone.
// Also writes motion.json with the values both pages reach. Needs the sample (REF_URL) and a production build (BASE_URL).
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:3005';
const reference = process.env.REF_URL || 'http://127.0.0.1:4196/05.html';
const out = 'docs/design-05-after/motion';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const pause = (page, ms) => page.waitForTimeout(ms);

// eases the page to a section (plus an offset) with ordinary scroll positions, as a wheel would
const glide = ([selector, offset, ms]) => new Promise((done) => {
  document.documentElement.style.scrollBehavior = 'auto';
  const start = scrollY, end = (selector ? document.querySelector(selector).getBoundingClientRect().top + scrollY : 0) + offset, t0 = performance.now();
  const step = (now) => { const p = Math.min(1, (now - t0) / ms), e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2; scrollTo(0, start + (end - start) * e); if (p < 1) requestAnimationFrame(step); else done(); };
  requestAnimationFrame(step);
});
const save = async (context, page, name) => { const video = page.video(); await context.close(); rmSync(`${out}/${name}.webm`, { force: true }); renameSync(await video.path(), `${out}/${name}.webm`); };

// 1. both pages in one recording
const sideBySide = async () => {
  const size = { width: 1600, height: 548 };
  const context = await browser.newContext({ viewport: size, recordVideo: { dir: out, size } });
  const page = await context.newPage();
  const scale = 795 / 1440;
  const pane = (src, title, x) => `<div style="position:absolute;left:${x}px;top:0;width:795px"><p>${title}</p><iframe src="${src}" style="width:1440px;height:900px;border:0;transform:scale(${scale});transform-origin:0 0"></iframe></div>`;
  // the wrapper replaces a page already served from this machine, so the browser allows both local pages inside it
  await page.goto(reference);
  await page.setContent(`<body style="margin:0;background:#0b1030;overflow:hidden;font:600 15px/48px Arial;color:#fff"><style>p{margin:0 14px}</style>${pane(reference, 'Sample Design 05', 0)}${pane(base + '/', 'Trade Minds Groups website', 805)}</body>`, { waitUntil: 'networkidle' });
  const inner = page.frames().slice(1);
  const frames = [inner.find((f) => f.url().startsWith(reference)), inner.find((f) => f.url().startsWith(base))];
  await frames[0].addStyleTag({ content: '.playbar{display:none!important}' });
  const both = (from, to, ms) => Promise.all(frames.map((f, i) => f.evaluate(glide, [from?.[i] ?? null, to, ms])));
  await pause(page, 900);
  for (const x of [520, 700, 610]) { for (const shift of [0, 805]) { await page.mouse.move(shift + x, 48 + 160 + (x - 520) / 2, { steps: 12 }); await pause(page, 420); } }
  await both(null, 290, 1300); await pause(page, 700);
  await both(null, 0, 900); await pause(page, 300);
  const divisions = ['#divisions', '#divisions'];
  await both(divisions, -880, 10); await pause(page, 250);
  await both(divisions, -60, 2600); await pause(page, 700);
  for (let i = 0; i < 2; i++) { await Promise.all([frames[0].locator('#divisions .arrows button:last-child').evaluate((b) => b.click()), frames[1].locator('[aria-label="Next division"]').evaluate((b) => b.click())]); await pause(page, 1000); }
  await both(['#one', '#one'], -82, 1300); await pause(page, 500);
  for (const n of [2, 3]) { await Promise.all([frames[0].locator('.wheel button').nth(n - 1).evaluate((b) => b.click()), frames[1].locator('#one [role="group"] button').nth(n - 1).evaluate((b) => b.click())]); await pause(page, 1000); }
  await both(['.last-band', '#next-step'], -800, 10); await pause(page, 200);
  await both(['.last-band', '#next-step'], -82, 1500); await pause(page, 900);
  await save(context, page, 'side-by-side-desktop');
};

// 2. the site alone at full size
const desktop = async () => {
  const size = { width: 1440, height: 900 };
  const context = await browser.newContext({ viewport: size, recordVideo: { dir: out, size } });
  const page = await context.newPage();
  await page.goto(base + '/'); await pause(page, 2300);
  for (const [x, y] of [[1200, 250], [820, 520], [1000, 380]]) { await page.mouse.move(x, y, { steps: 18 }); await pause(page, 350); }
  await page.evaluate(glide, [null, 290, 1200]); await pause(page, 500);
  await page.evaluate(glide, ['#divisions', -60, 1800]); await pause(page, 500);
  for (let i = 0; i < 3; i++) { await page.getByRole('button', { name: 'Next division' }).click(); await pause(page, 850); }
  await page.evaluate(glide, ['#one', -84, 1200]); await pause(page, 400);
  for (const name of ['Marketing', 'Team & HR', 'Implement', 'Review', 'Diagnose']) { await page.locator('#one').getByRole('button', { name, exact: true }).click(); await pause(page, 850); }
  await page.evaluate(glide, ['#systems', -84, 1000]); await pause(page, 500);
  await page.locator('#systems a').nth(2).hover(); await pause(page, 1100);
  await page.evaluate(glide, ['#next-step', -300, 1200]); await pause(page, 1000);
  await page.evaluate(glide, ['footer', 0, 1400]); await pause(page, 1400);
  await save(context, page, 'site-desktop');
};

// 3. touch phone: fan selection, phase preview and capacity switch
const phone = async () => {
  const size = { width: 390, height: 844 };
  const context = await browser.newContext({ viewport: size, hasTouch: true, isMobile: true, recordVideo: { dir: out, size } });
  const page = await context.newPage();
  await page.goto(base + '/'); await pause(page, 2200);
  await page.evaluate(glide, [null, 290, 1000]); await pause(page, 400);
  const touch = await page.evaluate(() => ({ heroStyle: document.querySelector('[data-hero-stage]').getAttribute('style'), photo: getComputedStyle(document.querySelector('#home img[src*="hero"]').closest('div')).transform, overflow: document.documentElement.scrollWidth - innerWidth }));
  await page.evaluate(glide, ['#divisions', -60, 1200]); await pause(page, 400);
  for (const name of ['Brand Build', 'Recruit']) { await page.getByRole('button', { name, exact: true }).tap(); await pause(page, 900); }
  await page.evaluate(glide, ['#one', -60, 1100]); await pause(page, 300);
  await page.locator('#one').getByRole('button', { name: 'Implement' }).tap(); await pause(page, 800);
  await page.locator('#one').getByRole('button', { name: 'Marketing', exact: true }).tap(); await pause(page, 900);
  await page.evaluate(glide, ['#systems', -60, 900]); await pause(page, 400);
  await page.evaluate(glide, ['#next-step', -120, 900]); await pause(page, 700);
  await page.evaluate(glide, ['footer', 0, 1500]); await pause(page, 1300);
  await save(context, page, 'site-phone-touch');
  return touch;
};

// 4. the numbers: the same pointer and scroll positions on both pages
const values = async (url, site) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.addInitScript(() => { window.frames_ = 0; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => { window.frames_++; return raf(f); }; });
  await page.goto(url, { waitUntil: 'networkidle' }); await pause(page, 1800);
  const photo = site ? '#home img[src*="hero"]' : '.duo';
  const state = () => page.evaluate(([sel, own]) => { const el = own ? document.querySelector(sel).closest('div') : document.querySelector(sel); return { photo: getComputedStyle(el).transform, hero: (document.querySelector('[data-hero-stage]') ?? document.getElementById('home')).getAttribute('style') }; }, [photo, site]);
  const start = await state();
  await page.mouse.move(1290, 175, { steps: 6 }); await pause(page, 1300);
  const pointer = await state();
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 290); }); await pause(page, 900);
  const scroll = await state();
  await pause(page, 2500); // let the last pointer drift settle first
  const f0 = await page.evaluate(() => window.frames_); await pause(page, 1500);
  const idleFrames = await page.evaluate((n) => window.frames_ - n, f0);
  const deck = site ? '#divisions [data-position="0"]' : '#divisions .card[data-position="0"]';
  const spread = [];
  for (const share of [0.95, 0.8, 0.7, 0.6, 0.5, 0.35]) {
    await page.evaluate(([sel, s]) => { const box = document.querySelector(sel).parentElement; scrollBy(0, box.getBoundingClientRect().top - innerHeight * s); }, [deck, share]); await pause(page, 260);
    spread.push({ deckTopAt: share, spread: await page.evaluate((sel) => { for (let e = document.querySelector(sel); e; e = e.parentElement) { const v = e.style.getPropertyValue('--spread'); if (v) return +v; } return 1; }, deck) });
  }
  await page.close();
  return { start, pointer, scroll, idleFrames, spread };
};

// --side records only the side-by-side video
if (!process.argv.includes('--side')) {
  const [touch, sample, after] = await Promise.all([phone(), values(reference, false), values(base + '/', true), desktop()]);
  const before = JSON.parse(readFileSync('docs/verification/before/motion.json', 'utf8')).after;
  writeFileSync(`${out}/motion.json`, JSON.stringify({ reference: sample, before, after, touch }, null, 1));
  console.log(JSON.stringify({ sample, after, touch }, null, 1));
}
await sideBySide(); // on its own, so both pages get the whole processor
await browser.close();
