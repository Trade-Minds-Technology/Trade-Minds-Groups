// Capture the requested header states and check the scroll sequence in a production build.
import { chromium } from '@playwright/test';
import { strict as assert } from 'node:assert';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:3005';
const dir = 'docs/verification';
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch();
const checks = [];
try {
  for (const [width, height] of [[1820, 930], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
    await page.goto(base, {waitUntil:'networkidle'});
    const header = page.getByRole('banner');
    const state = () => header.evaluate(h => ({
      opacity: +getComputedStyle(h, '::before').opacity,
      color: getComputedStyle(h, '::before').backgroundColor,
      y: h.getBoundingClientRect().top,
      overflow: document.documentElement.scrollWidth - innerWidth,
    }));
    const go = async (y) => {
      await page.evaluate(top => scrollTo({top, behavior: 'instant'}), y);
      await page.waitForTimeout(380);
    };
    await page.evaluate(() => document.fonts.ready);
    const before = await state();
    assert.equal(before.opacity, 0);
    await header.screenshot({ path: dir + '/header-top-' + width + '.png' });
    await go(225);
    const scrolled = await state();
    assert.deepEqual(scrolled, {opacity:1, color:'rgb(255, 255, 255)', y:0, overflow:0});
    await header.screenshot({ path: dir + '/header-scroll-' + width + '.png' });
    const fan = page.locator('#division-cards [data-position="0"]');
    const fractions = [];
    for (const ratio of [.9, .7, .5, .3]) {
      const offset = await fan.evaluate(e => e.parentElement.getBoundingClientRect().top + scrollY);
      await go(offset - ratio * height);
      fractions.push(await fan.evaluate(e => +(e.parentElement.style.getPropertyValue('--spread') || '1')));
    }
    assert.ok(fractions.every((v,i) => !i || v >= fractions[i-1]) && fractions[0] < .5 && fractions.at(-1) === 1);
    const revealed = [];
    for (const selector of ['#one', '#industries', '#insights', '#faq', '#next-step', 'footer']) {
      await page.locator(selector).evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}));
      await page.waitForFunction(sel => ![...document.querySelector(sel).querySelectorAll('.pre, [data-waiting]')].some(el => el.getClientRects().length && el.getBoundingClientRect().top < innerHeight - 24), selector);
      assert.equal((await state()).overflow, 0);
      revealed.push(selector);
    }
    await go(0);
    const back = await state();
    assert.equal(back.opacity, 0);
    await page.emulateMedia({ reducedMotion:'reduce' });
    await go(450);
    assert.equal(await page.locator('[data-hero-stage]').evaluate(el=>el.style.getPropertyValue('--lift')), '');
    const photos = new Set();
    for (const route of ['/', '/divisions/sales-growth-mentoring', '/divisions/brand-build', '/divisions/recruit', '/divisions/skill-build', '/divisions/technologies', '/solutions/business-management-systems', '/systems/real-estate', '/systems/trading-distribution', '/about', '/solutions/trade-minds-one', '/insights', '/assessment', '/case-studies', '/contact', '/careers', '/founder-story']) {
      await page.goto(base + route);
      const names = await page.locator('img[src^="/photos/"]').evaluateAll(images => Promise.all(images.map(async image => {
        image.loading = 'eager';
        await image.decode();
        if (!image.naturalWidth) throw Error(image.src);
        // Group the responsive sizes of each subject.
        return new URL(image.currentSrc).pathname.replace(/(?:-(?:sm|\d+))?\.webp$/, '');
      })));
      if (route !== '/') await page.locator('[data-scene] a').evaluate(a => { if (!document.getElementById(a.hash.slice(1))) throw Error(a.href); });
      if (route !== '/founder-story') assert.ok(names.length > 0,route);
      names.forEach(name => photos.add(name));
    }
    const library=JSON.parse(readFileSync('src/content/photo-library.json','utf8'));
    assert.deepEqual(photos,new Set(Object.values(library).map(photo=>'/photos/'+photo.prefix)));
    assert.deepEqual(errors, []);
    checks.push({width, before, scrolled, back, fractions, revealed, photos:[...photos], errors});
    console.log(width, fractions, photos.size + ' photos loaded');
    await page.close();
  }
  writeFileSync(dir + '/scroll-checks.json', JSON.stringify(checks,null,2));
} finally { await browser.close(); }
