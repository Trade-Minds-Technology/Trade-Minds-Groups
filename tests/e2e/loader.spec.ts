import { expect, test, type Page } from '@playwright/test';

const finished = (page: Page) => expect.poll(() => page.evaluate(() => {
  const host = document.getElementById('tmg-splash')!;
  return host.getAttribute('aria-hidden') === 'true' && !host.getAttribute('style') && !host.shadowRoot?.childElementCount;
}), { timeout: 15_000 }).toBe(true);

const problems = (page: Page) => {
  const found: string[] = [];
  page.on('pageerror', error => found.push(String(error)));
  page.on('console', message => { if (message.type() === 'error') found.push(message.text()); });
  return found;
};

test('startup loader moves only by transform and opacity, then hands over to the header logo', async ({ page }) => {
  const errors = problems(page);
  // hold the page's scripts so the loader can be inspected while it is running
  let release = () => {};
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/_next/static/**/*.js', async route => { await held; await route.continue().catch(() => {}); });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.getByRole('status', { name: 'Loading Trade Minds Groups' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.getElementById('tmg-splash')!.shadowRoot!.getAnimations().length)).toBeGreaterThan(10);
  const moved = await page.evaluate(() => [...new Set(document.getElementById('tmg-splash')!.shadowRoot!.getAnimations()
    .flatMap(animation => (animation.effect as KeyframeEffect).getKeyframes().flatMap(Object.keys)))]
    .filter(key => !['offset', 'computedOffset', 'easing', 'composite'].includes(key)).sort());
  expect(moved).toEqual(['opacity', 'transform']);
  release();
  await finished(page);
  const logo = (await page.locator('[data-tmg-brand]').boundingBox())!;
  expect(await page.evaluate(([x, y]) => !!document.elementFromPoint(x, y)?.closest('[data-tmg-brand]'), [logo.x + 20, logo.y + logo.height / 2])).toBe(true);
  expect(errors).toEqual([]);
});

test('startup loader does not return when moving between pages', async ({ page }) => {
  await page.goto('/about');
  await finished(page);
  await page.locator('[data-tmg-brand]').click();
  await page.waitForURL(url => url.pathname === '/');
  await expect(page.locator('#home')).toBeVisible();
  expect(await page.evaluate(() => document.getElementById('tmg-splash')!.shadowRoot!.childElementCount)).toBe(0);
});

test('startup loader stays still for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await finished(page);
  expect(await page.evaluate(() => document.getElementById('tmg-splash')!.shadowRoot!.getAnimations().length)).toBe(0);
});

test('page works when the loader file is missing', async ({ page }) => {
  await page.route('**/startup-loader.js', route => route.abort());
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.locator('[data-tmg-brand]').click();
  await page.waitForURL(url => url.pathname === '/');
});

test('without JavaScript nothing covers the page', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/about');
  await page.locator('[data-tmg-brand]').click({ timeout: 5000 });
  await page.waitForURL(url => url.pathname === '/');
  await context.close();
});
