// Review package: screenshots, home scroll measurements and a motion recording. Needs the site on :3005.
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync, renameSync } from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:3005';
mkdirSync('docs/screenshots', { recursive: true });
const browser = await chromium.launch();
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const pages = { home: '/', brand: '/divisions/brand-build', skills: '/divisions/skill-build', technology: '/divisions/technologies', trading: '/systems/trading-distribution', about: '/about', founder: '/founder-story', one: '/solutions/trade-minds-one', recruit: '/divisions/recruit', mentoring: '/divisions/sales-growth-mentoring', catalogue: '/solutions/business-management-systems', 'real-estate': '/systems/real-estate', stories: '/case-studies', insights: '/insights', assessment: '/assessment', contact: '/contact?service=recruit' };
const measures = {};
const shoot = async ([device, viewport]) => {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
  for (const [name, path] of Object.entries(pages)) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    // load lazy images before a full-page capture
    await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    if (name === 'home') {
      measures[device] = { scrollHeight: height, viewport: viewport.height, screens: +(height / viewport.height).toFixed(2), sections: await page.evaluate(() => [...document.querySelectorAll('header, main > section, footer')].map((e) => [e.id || e.tagName.toLowerCase(), Math.round(e.getBoundingClientRect().height)])) };
      await page.screenshot({ path: `docs/screenshots/home-${device}-first-screen.jpg`, type: 'jpeg', quality: 85 });
    }
    await page.screenshot({ path: `docs/screenshots/${name}-${device}.jpg`, type: 'jpeg', quality: 80, fullPage: true });
  }
  await page.close();
};

const record = async () => {
  if (process.argv.includes('--no-video')) return;
  mkdirSync('docs/video', { recursive: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: 'docs/video', size: { width: 1280, height: 720 } } });
  const page = await context.newPage();
  const pause = (ms = 900) => page.waitForTimeout(ms);
  const scrollTo = async (selector) => { await page.locator(selector).first().evaluate((e) => e.scrollIntoView({ behavior: 'smooth', block: 'start' })); await pause(1100); };
  await page.goto(base + '/'); await pause(1800);
  // 1: home -> Recruit -> preselected hiring enquiry
  await scrollTo('#divisions');
  for (const name of ['Brand Build', 'Recruit']) { await page.getByRole('button', { name, exact: true }).click(); await pause(); }
  await page.getByRole('link', { name: 'Explore division: Recruit' }).click(); await pause(1600);
  await scrollTo('#framework');
  await page.getByRole('link', { name: 'Submit Your Hiring Requirements' }).last().click(); await pause(1800);
  // 2: home -> ONE -> roadmap
  await page.goto(base + '/'); await scrollTo('#one'); await pause(900);
  await page.getByRole('link', { name: 'Explore Trade Minds ONE' }).click(); await pause(1400);
  await page.getByRole('link', { name: 'Roadmap' }).click(); await pause(1200);
  await page.getByRole('button', { name: /Months 4–6/ }).click(); await pause(1400);
  // 3: home -> assessment -> guidance
  await page.goto(base + '/'); await pause(900);
  await page.getByRole('link', { name: 'Start Your Growth Journey' }).first().click(); await pause(1000);
  await page.getByRole('button', { name: 'Start the 12 questions' }).click();
  for (let i = 1; i <= 12; i++) {
    await page.getByRole('radio', { name: ['Rarely', 'Mostly', 'Partly'][i % 3] }).check(); await pause(i < 3 ? 600 : 150);
    await page.getByRole('button', { name: i === 12 ? 'See my guidance' : 'Next' }).click(); await pause(150);
  }
  await pause(1500); await page.mouse.wheel(0, 500); await pause(1500);
  const video = page.video();
  await context.close();
  renameSync(await video.path(), 'docs/video/walkthrough.webm');
};

await Promise.all([...Object.entries(sizes).map(shoot), record()]);
writeFileSync('docs/results/home-scroll.json', JSON.stringify(measures, null, 1));
console.log(JSON.stringify(measures));
await browser.close();
