import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/about', '/founder-story', '/solutions/trade-minds-one', '/assessment', '/divisions/sales-growth-mentoring', '/divisions/brand-build', '/divisions/recruit', '/divisions/skill-build', '/divisions/technologies', '/solutions/business-management-systems', '/systems/real-estate', '/systems/trading-distribution', '/case-studies', '/insights', '/contact'];
const UTILITY = ['/privacy', '/terms', '/cookies', '/review'];
const WIDTHS = [320, 390, 768, 1024, 1440, 1920];

const watch = (page: Page) => { const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); return errors; };

for (const path of [...ROUTES, ...UTILITY]) {
  test(`page ${path}: loads, one h1, no overflow, axe clean`, async ({ page }) => {
    const errors = watch(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    expect(res?.headers()['x-robots-tag']).toContain('noindex');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Trade Minds/);
    await expect(page.locator('body')).not.toContainText(/illustrative (?:stock )?photographs?|photographs are illustrative stock/i);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 844 });
      // WebKit and Firefox settle layout a moment after a resize
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), { message: `overflow at ${width}` }).toBeLessThanOrEqual(0);
    }
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      // Wait for variable fonts and the responsive menu to finish reflowing after the resize.
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise<void>(ok => requestAnimationFrame(() => requestAnimationFrame(() => ok())));
        // A button that has just become active is still changing colour, so let short transitions end.
        const short = document.getAnimations().filter(a => a.effect?.getComputedTiming().endTime !== Infinity).map(a => a.finished.catch(() => null));
        await Promise.race([Promise.all(short), new Promise(ok => setTimeout(ok, 1500))]);
      });
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(axe.violations.map((v) => `${v.id} @${width}: ${v.nodes[0].target.join(' ')}`)).toEqual([]);
    }
    const images = await page.locator('img').evaluateAll((all) => all.filter((i) => !i.hasAttribute('alt') || !i.getAttribute('width') || !i.getAttribute('height')).length);
    expect(images).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('every rendered link resolves and every fragment exists', async ({ page }) => {
  const targets = new Set<string>();
  for (const path of [...ROUTES, ...UTILITY]) {
    await page.goto(path);
    for (const href of await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) targets.add(href.startsWith('#') ? path + href : href);
  }
  const bad: string[] = [];
  const toolIds = ['cost', 'funnel', 'marketing', 'automation', 'owner-dependency', 'main'];
  for (const href of targets) {
    const [path, hash] = href.split('#');
    if (path === '/api/one-catalogue/trademindone.pdf') {
      const pdf = await page.request.get(path);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()['content-type']).toBe('application/pdf');
      continue;
    }
    const res = await page.goto(path);
    if (res && ![200, 304].includes(res.status())) { bad.push(`${href} ${res.status()}`); continue; }
    if (hash && !(path.startsWith('/insights') && toolIds.includes(hash)) && !(await page.locator(`[id="${hash}"]`).count())) bad.push(`${href} missing anchor`);
  }
  expect(bad).toEqual([]);
});

test('header: keyboard menus, Escape, outside click, mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.locator(':scope > ul > li:visible > :is(a,button)')).toHaveText(['Home', 'Divisions', 'Trade Minds ONE', 'Industries', 'FAQ']);
  const divisions = nav.getByRole('button', { name: 'Divisions', exact: true });
  await divisions.focus(); await page.keyboard.press('Enter');
  await expect(divisions).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(divisions).toHaveAttribute('aria-expanded', 'false');
  await expect(divisions).toBeFocused();
  await divisions.click(); await page.mouse.click(700, 600);
  await expect(divisions).toHaveAttribute('aria-expanded', 'false');
  await divisions.click();
  await page.getByRole('link', { name: 'Recruit', exact: true }).first().click();
  await expect(page).toHaveURL(/divisions\/recruit/);
  await expect(divisions).toHaveAttribute('aria-expanded', 'false');
  await page.goBack();
  await expect(page).toHaveURL(/about/);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const burger = page.getByRole('button', { name: 'Menu' });
  await burger.click();
  await nav.getByRole('button', { name: 'About', exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Founder and story' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(burger).toBeFocused();
  await burger.click();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Trade Minds ONE' }).click();
  await expect(page).toHaveURL(/trade-minds-one/);
  await expect(burger).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 1820, height: 930 });
  for (const [name, anchor] of [['Industries', 'industries'], ['FAQ', 'faq']]) {
    await nav.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp('#' + anchor + '$'));
    await expect(page.locator('#' + anchor)).toBeInViewport();
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'location');
  }
  await page.locator('header').getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('demo 1: Home → Recruit → preselected hiring enquiry, nothing sent without a CRM', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: /^Recruit/ }).click();
  await page.getByRole('link', { name: 'Explore Recruit' }).click();
  await expect(page).toHaveURL(/divisions\/recruit/);
  await page.getByRole('link', { name: 'Submit Your Hiring Requirements' }).first().click();
  await expect(page.locator('select[name="service"]')).toHaveValue('recruit');
  await expect(page.getByLabel(/Role title/)).toBeVisible();
  await expect(page.getByLabel(/Sales team size/)).toHaveCount(0);
  const send = page.getByRole('button', { name: 'Submit Your Hiring Requirements' });
  await send.click();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await page.getByLabel('Your name').fill('Test Person'); await page.getByLabel('Company', { exact: true }).fill('Sample Co');
  await page.getByLabel('Business email').fill('test@example.com'); await page.getByLabel('Country', { exact: true }).fill('India');
  await page.getByLabel(/Use these details/).check();
  await expect(page.getByLabel(/occasional growth resources/)).not.toBeChecked();
  await send.click();
  await expect(page.getByRole('heading', { name: /has not been sent/ })).toBeVisible();
  await expect(page.getByTestId('reference')).toHaveCount(0);
});

test('enquiry with a CRM fixture: reference after acceptance; failure keeps answers and retries once', async ({ page }) => {
  await page.goto('http://127.0.0.1:3007/contact?service=technologies&product=real-estate');
  await expect(page.locator('select[name="product"]')).toHaveValue('Real Estate Management System');
  await page.getByLabel('Your name').fill('Test Person'); await page.getByLabel('Company', { exact: true }).fill('Sample Co');
  await page.getByLabel('Business email').fill('test@example.com'); await page.getByLabel('Country', { exact: true }).fill('India');
  await page.getByLabel(/Use these details/).check();
  const keys: string[] = [];
  let attempts = 0;
  await page.route('**/api/enquiries', async (route) => {
    keys.push(route.request().headers()['idempotency-key']);
    if (++attempts === 1) await route.abort(); else await route.continue();
  });
  await page.getByRole('button', { name: 'Book a Business Management System Demo' }).click();
  await expect(page.getByText('That did not go through.')).toBeVisible();
  await expect(page.getByLabel('Your name')).toHaveValue('Test Person');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByTestId('reference')).toHaveText(/^TEST-\d{4}$/);
  await expect(page.getByText('no real team has received it')).toBeVisible();
  expect(keys[0]).toBe(keys[1]);
});

test('server rejects invalid input whatever the client does', async ({ request }) => {
  const res = await request.post('/api/enquiries', { data: { service: 'recruit', email: 'nope' } });
  expect(res.status()).toBe(422);
  expect((await res.json()).errors.privacy).toBeTruthy();
  const empty = await request.post('/api/enquiries', { data: 'not json' });
  expect(empty.status()).toBe(422);
});

test('demo 2: Home → ONE → roadmap', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore Trade Minds ONE' }).click();
  await expect(page).toHaveURL(/\/solutions\/trade-minds-one$/);
  await expect(page.locator('#one-intro')).toBeVisible();
  await page.locator('#roadmap').scrollIntoViewIfNeeded();
  await expect(page.locator('#roadmap')).toBeInViewport();
  const phase = page.getByRole('button', { name: /Months 7–9/ });
  await phase.click();
  await expect(phase).toHaveAttribute('aria-current', 'step');
  await page.locator('summary', { hasText: '15 challenges' }).click();
  await page.getByLabel('Revenue has stopped growing').check();
  await expect(page.getByText('You ticked 1 of 15.')).toBeVisible();
});

test('demo 3: Home → assessment → guidance, with back, reload, reset and no private data in the URL', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Start Your Growth Journey' }).first().click();
  await expect(page).toHaveURL(/\/assessment$/);
  await page.locator('#assessment').getByRole('combobox', {name:/Industry/}).selectOption('Services');
  await page.getByRole('button', { name: 'Start the 12 questions' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Choose the answer' })).toBeVisible();
  await page.getByRole('radio', { name: 'Rarely' }).check();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByText('Area 2 of 12')).toBeVisible();
  await page.goBack();
  await expect(page.getByText('Area 1 of 12')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Rarely' })).toBeChecked();
  await page.reload();
  await expect(page.getByRole('radio', { name: 'Rarely' })).toBeChecked();
  for (let i = 1; i <= 12; i++) {
    await expect(page.getByText(`Area ${i} of 12`)).toBeVisible();
    await page.getByRole('radio', { name: i % 2 ? 'Rarely' : 'Mostly' }).check();
    await page.getByRole('button', { name: i === 12 ? 'See my guidance' : 'Next' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Your self-review' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/\bscore:\s*\d|\d+\s*\/\s*100|\d+%/);
  expect(new URL(page.url()).search).toBe('');
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByText('Before you start')).toBeVisible();
});

test('tools: deep links open only the chosen tool and calculate correctly', async ({ page }) => {
  await page.goto('/insights#funnel');
  await expect(page.getByTestId('customers')).toHaveText('20');
  await expect(page.locator('#tool h2')).toHaveText('Sales funnel');
  await page.getByLabel('Enquiries per month').fill('-3');
  await expect(page.getByText('Monthly enquiries cannot be negative.')).toBeVisible();
  await expect(page.getByTestId('customers')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset to the example' }).click();
  await expect(page.getByTestId('customers')).toHaveText('20');
  await page.getByRole('link', { name: /Cost of staying stuck/ }).click();
  await expect(page.getByTestId('gap')).toHaveText('₹27,36,000');
  for (const amount of ['₹24,00,000', '₹28,80,000', '₹34,56,000', '₹87,36,000', '₹60,00,000']) await expect(page.locator('#tool')).toContainText(amount);
  await page.getByLabel('Current annual profit').fill('0');
  await expect(page.getByTestId('gap')).toHaveText('₹0');
  await page.goBack();
  await expect(page.locator('#tool h2')).toHaveText('Sales funnel');
  await page.goto('/insights#marketing');
  await page.getByLabel('A written description of your ideal customer').check();
  await expect(page.locator('#tool')).toContainText('1 of 10 ticked.');
  await page.goto('/insights#owner-dependency');
  await page.getByLabel('Following up leads').check();
  await expect(page.locator('#tool')).toContainText('Give each lead a named owner');
});

test('division fan: all five selectable by keyboard; phone rows open one at a time', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const fan = page.getByRole('group', { name: 'Choose a division' });
  await fan.getByRole('button', { name: /Sales Growth Mentoring/ }).focus();
  for (const name of ['Brand Build', 'Recruit', 'Skill Build', 'Technologies']) {
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('link', { name: `Explore ${name}` })).toBeVisible();
    await expect(fan.getByRole('button', { name: new RegExp(name) })).toBeFocused();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Skill Build', exact: true }).click();
  await expect(page.getByRole('link', { name: /^Explore (Sales|Brand|Recruit|Skill|Technologies)/ })).toHaveCount(1);
  await page.getByRole('button', { name: 'Show divisions as a list' }).click();
  await expect(page.locator('#division-list [aria-expanded="true"]')).toHaveText('Skill Build');
  await page.locator('#division-list').getByRole('button', { name: 'Recruit' }).click();
  await expect(page.locator('#division-list [aria-expanded="true"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Show division cards' }).click();
  await expect(page.locator('#division-cards [data-position="0"] strong')).toHaveText('Recruit');
});

test('public mode keeps unapproved pages, assets and forms private', async ({ page, request }) => {
  const host = 'http://127.0.0.1:3006';
  for (const path of [...ROUTES.slice(1), ...UTILITY, '/systems/uniform', '/divisions/unknown', '/photos/hero.webp', '/photos/tn-hero-1440.webp','/photos/tmg-7078661-1440.webp']) {
    expect((await request.get(host + path)).status(), path).toBe(404);
  }
  expect((await request.post(host + '/api/enquiries', {data:{}})).status()).toBe(404);
  const sitemap = await (await request.get(host + '/sitemap.xml')).text();
  expect(sitemap).not.toContain('<url>');
  await page.goto(host);
  await expect(page.locator('main')).toContainText('Our website is being prepared');
  await expect(page.locator('a[href^="/"], img[src^="/photos"]')).toHaveCount(0);
});

test('industry selector keeps textiles as an enquiry', async ({page}) => {
  await page.goto('/solutions/business-management-systems');
  await page.getByRole('button', {name:'Trading and distribution'}).click();
  await expect(page.locator('#industry-summary a')).toHaveAttribute('href','/systems/trading-distribution');
  await page.getByRole('button', {name:'Textiles and apparel'}).click();
  await expect(page.locator('#industry-summary a')).toHaveAttribute('href','/contact?service=technologies');
  await expect(page.locator('#industries img[data-shot="on"]')).toHaveAttribute('src','/photos/tmg-6461401-900.webp');
  await expect(page.locator('#industries img[data-shot="on"]')).toHaveCSS('opacity','1');
});

test('switching service clears hidden fields from the downloaded brief',async ({page}) => {
  await page.goto('/contact?service=recruit');
  await page.locator('[name=role]').fill('Old role to exclude');
  await page.locator('select[name=service]').selectOption('skill-build');
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Company', {exact:true}).fill('Sample Co');
  await page.getByLabel('Business email').fill('test@example.com');
  await page.getByLabel('Country',{exact:true}).fill('India');
  await page.getByLabel(/Use these details/).check();
  await page.locator('button[type=submit]').click();
  await expect(page.locator('form pre')).toContainText('Skill Build');
  await expect(page.locator('form pre')).not.toContainText('Old role to exclude');
});

test('claims: unverified figures and private case never appear on visitor pages', async ({ request }) => {
  for (const path of ROUTES) {
    const html = await (await request.get(path)).text();
    const privateData=/15,000|150\+|100\+|20\+ years|35[- ]employee|35 employees|81221 76424/i;
    if(path==='/solutions/trade-minds-one'){
      expect(html).toContain('Private review · Academy case study');
      expect(html).toContain('The figures await verification');
      const visitor=await request.get('http://127.0.0.1:3006'+path);
      expect(await visitor.text()).not.toMatch(privateData);
    } else expect(html, path).not.toMatch(privateData);
  }
});

test('reduced motion and no JavaScript keep content visible', async ({ browser }) => {
  const reduced = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  await reduced.goto('/');
  expect(await reduced.locator('[data-reveal].pre').count()).toBe(0);
  expect(await reduced.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && (a.effect?.getTiming().duration as number) > 100).length)).toBe(0);
  await reduced.close();
  const context = await browser.newContext({ javaScriptEnabled: false });
  const plain = await context.newPage();
  await plain.goto('/divisions/brand-build');
  await expect(plain.getByRole('heading', { name: 'What you receive and how it is measured.' })).toBeVisible();
  await context.close();
});

test('200% zoom and touch: primary action visible, targets large enough', async ({ browser }) => {
  const zoomed = await browser.newPage({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
  await zoomed.goto('/');
  expect(await zoomed.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await zoomed.close();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const phone = await context.newPage();
  for (const path of ['/', '/insights', '/contact?service=recruit', '/assessment']) {
    await phone.goto(path);
    // the forms are replaced once after loading to restore saved answers, so measure again if that happens mid-check
    await expect.poll(() => phone.locator('button:visible, a.btn:visible, summary:visible, select:visible, input:visible:not([type=checkbox]):not([type=radio]):not([tabindex="-1"])').evaluateAll((all) => all.filter((e) => e.getBoundingClientRect().height < 24 || e.getBoundingClientRect().width < 24).map((e) => e.textContent)), { message: path }).toEqual([]);
  }
  await phone.goto('/');
  const box = await phone.getByRole('link', { name: 'Start Your Growth Journey' }).first().boundingBox();
  expect(box!.y + box!.height).toBeLessThan(844);
  await phone.getByRole('button', { name: 'Recruit', exact: true }).tap();
  await expect(phone.getByRole('link', { name: 'Explore Recruit' })).toBeVisible();
  await context.close();
});

test('home matches Sample 05: division controls, roadmap card and hero layout', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const fan = page.locator('#divisions');
  const front = fan.locator('[data-position="0"]');
  await fan.getByRole('button', { name: 'Next division' }).click();
  await expect(front).toContainText('Brand Build');
  await expect(fan.getByText('02', { exact: true })).toBeVisible();
  await fan.getByRole('button', { name: 'Previous division' }).press('Enter');
  await expect(front).toContainText('Sales Growth Mentoring');
  await fan.getByRole('button', { name: 'Previous division' }).click();
  await expect(front).toContainText('Technologies');
  // a visible side card comes to the front when clicked
  await page.evaluate(() => scrollTo({ top: document.getElementById('divisions')!.offsetTop - 60, behavior: 'instant' }));
  const side = (await fan.locator('[data-position="1"]').boundingBox())!;
  await page.mouse.click(side.x + side.width * 0.7, side.y + side.height * 0.6);
  await expect(front).toContainText('Sales Growth Mentoring');
  // headline scale and hero position are the sample's
  expect(Math.round(parseFloat(await page.locator('h1').evaluate((e) => getComputedStyle(e).fontSize)))).toBe(74);
  await page.getByRole('link', { name: /Growth roadmap/ }).click();
  await expect(page).toHaveURL(/trade-minds-one#roadmap$/);
  await expect(page.locator('#roadmap')).toBeInViewport();
  // tablets keep the two-column hero
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');
  const title = (await page.locator('h1').boundingBox())!, picture = (await page.locator('#home img[fetchpriority="high"]').boundingBox())!;
  expect(picture.y).toBeLessThan(title.y + title.height);
  expect(picture.x).toBeGreaterThan(title.x);
});

test('motion: the fan opens with scrolling then stays open; touch and reduced motion never drift', async ({ browser }) => {
  const spread = (page: Page) => page.locator('#divisions [data-position="0"]').evaluate((e) => (e.parentElement as HTMLElement).style.getPropertyValue('--spread'));
  const drift = (page: Page) => page.locator('#home').evaluate((e) => (e as HTMLElement).style.getPropertyValue('--lift'));
  const toDivisions = (page: Page) => page.evaluate(() => scrollTo({ top: document.getElementById('divisions')!.offsetTop, behavior: 'instant' }));
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('/');
  await expect.poll(async () => parseFloat(await spread(desktop))).toBeCloseTo(0.13);
  // the sample lifts its photograph by 4.6 px at 290 px of scrolling
  await desktop.evaluate(() => scrollTo({ top: 290, behavior: 'instant' }));
  await expect.poll(async () => parseFloat(await drift(desktop))).toBeCloseTo(-4.6, 0);
  await toDivisions(desktop);
  await expect.poll(() => spread(desktop)).toBe('');
  await desktop.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(() => drift(desktop)).toMatch(/^-?0\.0px$/);
  expect(await spread(desktop)).toBe('');
  await desktop.close();
  const still = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await still.goto('/');
  await toDivisions(still);
  expect(await spread(still)).toBe('');
  expect(await drift(still)).toBe('');
  await still.close();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const phone = await context.newPage();
  await phone.goto('/');
  await phone.evaluate(() => scrollTo({ top: 300, behavior: 'instant' }));
  await phone.waitForTimeout(200);
  expect(await drift(phone)).toBe('');
  await context.close();
});


test('five capacity orbit, phase preview, and phone gestures', async ({ browser, browserName }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await context.newPage();
  await page.goto('/');
  const fan = page.locator('#division-cards');
  await fan.scrollIntoViewIfNeeded();
  await expect(fan.locator('[data-position="0"] strong')).toHaveText('Sales Growth Mentoring');
  if (browserName === 'chromium') {
    await expect(page.locator('#tmg-splash')).toBeHidden();
    // Send actual touch input through Chromium so the browser can distinguish a swipe from a link activation.
    const session = await context.newCDPSession(page);
    const rect = (await fan.locator('[data-position="0"]').boundingBox())!;
    const y = Math.round(rect.y + rect.height / 2);
    for (const x of [265, 225, 185, 145, 105]) {
      // A 280 ms gesture. Sending the entire swipe in one frame triggers Chromium's fling suppression.
      if (x !== 265) await page.waitForTimeout(70);
      await session.send('Input.dispatchTouchEvent', { type: x === 265 ? 'touchStart' : 'touchMove', touchPoints: [{ x, y }] });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(fan.locator('[data-position="0"] strong')).toHaveText('Brand Build');
    await expect(page).toHaveURL(/\/$/);
  }
  const orbit = page.getByRole('group', { name: 'Five capacities of Trade Minds ONE' });
  await expect(orbit.getByRole('button')).toHaveCount(5);
  await orbit.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(orbit.getByRole('button', { name: 'Marketing' })).toHaveCSS('opacity', '1');
  await orbit.getByRole('button', { name: 'Marketing' }).tap();
  await expect(page.locator('#one h3')).toHaveText('Bring the right buyers in');
  await orbit.getByRole('button', { name: 'Marketing' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#one h3')).toHaveText('Convert with consistency');
  await page.getByRole('button', { name: 'Implement', exact: true }).tap();
  await expect(page.locator('#one a[href$="#roadmap"]')).toBeVisible();
  await orbit.getByRole('button', { name: 'Team & HR' }).tap();
  await expect(page.locator('#one h3')).toHaveText('Give people clear roles');
  await context.close();
});



test('sticky header turns white while scrolling and restores blue at the top', async ({ page }) => {
  const header = page.getByRole('banner');
  const opacity = () => header.evaluate(el => getComputedStyle(el, '::before').opacity);
  for (const width of [1820, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ['/', '/divisions/recruit']) {
      await page.goto(path);
      await expect(header).toHaveCSS('position', 'sticky');
      await expect(header).toHaveCSS('background-image', /linear-gradient/);
      await expect.poll(opacity).toBe('0');
      await page.evaluate(() => scrollTo({top: 265, behavior: 'instant'}));
      await expect.poll(opacity).toBe('1');
      expect(await header.evaluate(el => getComputedStyle(el, '::before').backgroundColor)).toBe('rgb(255, 255, 255)');
      expect((await header.boundingBox())?.y).toBe(0);
      await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
      await expect.poll(opacity).toBe('0');
    }
  }
});


test('Divisions have distinct interactive models with keyboard selection', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const titles = new Set();
  for (const path of ROUTES.filter(x => x.startsWith('/divisions/'))) {
    await page.goto(path);
    const model = page.locator('[data-reveal="path"]');
    const buttons = model.getByRole('button');
    titles.add(await model.locator('h3').innerText());
    await buttons.first().focus();
    await buttons.first().press('ArrowRight');
    await expect(buttons.nth(1)).toBeFocused();
    await buttons.nth(1).press('Enter');
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(model.locator('h4')).toContainText(await buttons.nth(1).innerText());
  }
  expect(titles.size).toBe(5);
});

test('Private review covers 43 PDF pages, 20 topics, 16 routes and 4 draft slots', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/review');
  const covered = new Set<number>();
  for (const label of await page.locator('#master tbody th').allTextContents()) {
    const [first,last=first] = label.split('–').map(Number);
    for(let i=first;i<=last;i++) covered.add(i);
  }
  expect([...covered].sort((a,b)=>a-b)).toEqual(Array.from({length:43},(_,i)=>i+1));
  await expect(page.locator('#topics h3 a')).toHaveCount(20);
  await expect(page.locator('#routes tbody tr')).toHaveCount(20);
  await expect(page.locator('#routes tbody a')).toHaveCount(16);
  const draft=page.locator('#products');
  await expect(draft.getByRole('group').getByRole('button')).toHaveCount(4);
  await expect(draft.getByRole('textbox')).toHaveCount(14);
  await draft.getByRole('textbox').first().fill('Private draft test');
  await draft.getByText('Save private revision').click();
  await draft.getByText('Product 04',{exact:true}).click();
  await expect(draft.getByRole('textbox').first()).toHaveValue('');
  await page.reload();
  await draft.getByText('Load revision history').click();
  await draft.locator('summary').first().click();
  await expect(draft.locator('details').first()).toContainText('Private draft test');
});

test('Each worksheet has an independent editable download', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/insights#worksheets');
  const sheets = page.locator('#worksheets');
  for (const i of [0,1]) {
    await sheets.getByRole('group').getByRole('button').nth(i).click();
    await sheets.getByRole('textbox').first().fill('Sample plan '+i);
    const event = page.waitForEvent('download');
    await sheets.getByText('Download worksheet').click();
    const file = await event;
    expect(file.suggestedFilename()).toMatch(/^trade-minds-.*\.txt$/);
    const stream=await file.createReadStream();
    let text='';
    for await (const data of stream) text+=data;
    expect(text).toContain('Sample plan '+i);
  }
});


test('Design 05 sections, hero marquee and local navigation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const chapters = page.locator('main > section[data-section]');
  const ids = ['home','experience','belief','outcomes','reality','connection','divisions','one','systems','industries','method','stories','founder','insights','cost','compare','roadmap','tools','faq','contact'];
  expect(await chapters.evaluateAll(items=>items.map(el=>el.id))).toEqual(ids);
  for (const id of ids) await expect(page.locator('#'+id)).toBeVisible();
  await expect(page.locator('.tour-index, [aria-label="Homepage sections"]')).toHaveCount(0);
  const marquee=page.locator('#home + [data-hero-marquee]');
  await expect(marquee).toBeVisible();
  await expect(page.locator('[data-hero-marquee] + #experience')).toHaveCount(1);
  const divisions=marquee.getByRole('list',{name:'Divisions and programme'});
  await expect(divisions.locator('li')).toHaveCount(6);
  await expect(divisions.locator('svg')).toHaveCount(6);
  await expect(marquee.getByRole('list',{name:'Services and regions'}).locator('li')).toHaveCount(12);
  await page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'FAQ'}).click();
  await expect(page.locator('#faq')).toBeInViewport();
  const faq = page.locator('#faq details');
  await expect(faq).toHaveCount(5);
  await faq.first().locator('summary').click();
  await expect(faq.first().locator('p')).toBeVisible();
  await page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'Industries'}).click();
  await expect(page.locator('#industries')).toBeInViewport();
});

test('Design 05 phone workflows, year plan and live tools', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/');
  const workflow=page.getByRole('group',{name:'Select a workflow'});
  const web=workflow.getByRole('button',{name:'Website'});
  await web.click();
  await web.press('ArrowLeft');
  await expect(workflow.getByRole('button',{name:'Reports'})).toHaveAttribute('aria-pressed','true');
  await page.locator('#industries button').last().click();
  await expect(page.locator('#industry-summary')).toContainText('Discuss this industry');
  await expect(page.locator('#roadmap .year li')).toHaveCount(6);
  await page.locator('#roadmap button').nth(2).click();
  await expect(page.locator('#days-2')).toBeVisible();
  const profit = page.locator('#cost');
  await expect(profit.getByTestId('gap')).toContainText('27,36,000');
  await profit.locator('input[name=profit]').fill('100000');
  await expect(profit.getByTestId('gap')).toContainText('1,36,800');
  await profit.locator('select').selectOption('SGD');
  await profit.getByText('Reset to the example').click();
  await expect(profit.getByTestId('gap')).toContainText('27,36,000');
  const panel=page.locator('#tools [data-tool-panel]:visible');
  for(const id of ['funnel','marketing','owner','automation','health','growth']){
    await page.locator('a[data-tool="'+id+'"]').last().click();
    await expect(page.locator('#tools')).toBeInViewport();
    if(id==='growth') await expect(panel.getByRole('button',{name:'Start the 12 questions'})).toBeVisible();
    else if(id==='funnel') await expect(panel.getByTestId('customers')).toBeVisible();
    else {
      await panel.getByRole('checkbox').first().check();
      await expect(panel.getByRole('status')).toContainText('1 of');
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
  }
});

test('form controls share the site design: fields, dropdown list, ticks and arrows', async ({ page, browserName }) => {
  const violet = 'rgb(121, 18, 255)';
  await page.goto('/contact');
  const service = page.locator('select[name=service]');
  const styled = await page.evaluate(() => CSS.supports('appearance', 'base-select'));
  // Firefox still draws the open list itself, so only its closed field can be checked
  if (browserName !== 'firefox') expect(styled).toBe(true);
  if (styled) {
    await service.focus();
    await page.keyboard.press('Space');
    const option = service.locator('option', { hasText: 'Brand Build' });
    await expect(option).toBeVisible();
    // the list has its own rounded panel and is never wider than its field
    const [field, item] = [await service.boundingBox(), await option.boundingBox()];
    expect(item!.height).toBeGreaterThanOrEqual(44);
    expect(item!.x).toBeGreaterThan(field!.x);
    expect(item!.x + item!.width).toBeLessThan(field!.x + field!.width);
    await expect(service.locator('option:checked')).toHaveCSS('background-color', 'rgb(237, 231, 255)');
    await page.keyboard.press('Escape');
    await expect(option).toBeHidden();
    await expect(service).toBeFocused();
    await service.click();
    await option.click();
    await expect(option).toBeHidden();
  } else {
    await service.selectOption('brand-build');
    await expect(service).toHaveCSS('background-image', /data:image\/svg/);
  }
  await expect(service).toHaveValue('brand-build');
  await expect(page.getByLabel('Your name')).toBeVisible();
  for (const control of [service, page.getByLabel('Your name'), page.locator('textarea').first()]) {
    await expect(control).toHaveCSS('border-radius', '12px');
    expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(49);
  }
  const privacy = page.locator('input[name=privacy]');
  await expect(privacy).toHaveCSS('appearance', 'none');
  await privacy.check();
  await expect(privacy).toHaveCSS('background-color', violet);
  // rows without their own icon use the shared arrow, not the browser's triangle
  await expect(page.locator('summary', { hasText: 'Add company details' })).toHaveCSS('list-style-type', 'none');
  await page.goto('/assessment');
  await page.getByRole('button', { name: 'Start the 12 questions' }).click();
  await page.getByRole('radio', { name: 'Mostly' }).check();
  await expect(page.getByRole('radio', { name: 'Mostly' })).toHaveCSS('border-top-color', violet);
});


const oneUrl = '/solutions/trade-minds-one';

test('ONE direct content and all diagrams work without a reader and the download is private',async({page,request})=>{
  const errors=watch(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(oneUrl);
  await expect(page.locator('main nav[aria-label="On this page"],main select[aria-label="Jump to a section"], main a[href*="one-catalogue"],main iframe,main embed,main dialog,main img[src^="/api/one-catalogue"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/Download original PDF|31 topics|Expand all/i);
  await page.locator('main details').evaluateAll(list=>list.forEach(detail=>detail.setAttribute('open','')));
  await expect(page.locator('[data-framework]')).toHaveCount(5);
  await expect(page.locator('[data-framework]:visible')).toHaveCount(1);
  const figures=page.locator('main [data-figure]');
  const expected='signals promise segments profit vendors pentagon flows rhythm marketing sales hiring automation outcomes journey year change leadership india ownership outputs assessment'.split(' ');
  expect(await figures.evaluateAll(els=>els.map(el=>el.getAttribute('data-figure')))).toEqual(expected);
  await expect(figures.locator('img, image, canvas, object, iframe')).toHaveCount(0);
  await expect(figures.filter({has:page.locator('button[aria-pressed]')})).toHaveCount(expected.length);
  await expect(page.locator('[data-art-page]:visible')).toHaveCount(3);
  await expect(page.locator('#story')).toContainText('35 employees');
  await expect(page.locator('#experience')).toContainText('15,000+');
  await expect(page.locator('#academy address')).toContainText('Coimbatore');
  await page.locator('main details').evaluateAll(list=>list.forEach(detail=>detail.removeAttribute('open')));
  await page.locator('#one-intro a[href="#capacities"]').click();
  const figure=page.locator('[data-figure="pentagon"]');
  await expect(figure).toBeInViewport();
  await expect(figure.locator('[data-step] > svg')).toHaveCount(1);
  const blades=figure.locator('[data-step] button');
  await blades.nth(1).click();
  await expect(figure.locator('h3')).toContainText(/marketing/i);
  await expect(page.locator('#capacity-detail')).toContainText('Market Authority Ladder');
  await blades.nth(1).press('ArrowRight');
  await expect(blades.nth(2)).toBeFocused();
  await expect(blades.nth(2)).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#capacity-detail')).toContainText('Predictable Sales Conversion');
  expect((await request.get('/api/one-catalogue/trademindone.pdf')).status()).toBe(200);
  for(const file of ['one-catalogue/trademindone.pdf','one-figures/plant.webp','one-figures/website.webp','one-figures/leadership.webp']){
    expect((await request.get('http://127.0.0.1:3006/api/'+file)).status()).toBe(404);
  }
  for(const file of ['one-catalogue/1.webp','one-catalogue/cover.webp','one-figures/coach.webp','one-figures/pentagon.webp','one-figures/assessment.webp']){
    expect((await request.get('/api/'+file)).status()).toBe(404);
  }
  expect(errors).toEqual([]);
});

test('ONE business fit, example, comparison, frameworks, timeline and diagnostic wheel', async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(oneUrl);
  await page.getByText(/Check 15 challenges/).click();
  const boxes=page.locator('#business-health input[type=checkbox]');
  await expect(boxes).toHaveCount(15);
  for(let i=0;i<5;i++) await boxes.nth(i).check();
  await expect(page.locator('#business-health [role=status]')).toContainText('Five or more');
  await expect(page.getByTestId('one-difference')).toHaveText('₹27.36 lakh');
  await expect(page.getByRole('table',{name:'Profit in ₹ lakh'}).locator('tbody tr').last().locator('td')).toHaveText(['60.00','87.36','27.36']);
  await page.locator('#cost input').nth(1).press('Home');
  await expect(page.getByTestId('one-difference')).toHaveText('₹0.00 lakh');
  await page.getByRole('button',{name:'Reset example'}).click();
  await expect(page.getByTestId('one-difference')).toHaveText('₹27.36 lakh');
  await expect(page.locator('#comparison table').first().locator('tbody tr')).toHaveCount(12);
  await expect(page.locator('#comparison table').last().locator('tbody td')).toHaveCount(50);
  await page.locator('#capacities [data-step] button').nth(1).click();
  await expect(page.locator('#capacity-detail')).toContainText('Market Authority Ladder');
  const buttons=page.locator('#frameworks [role=group] button');
  for(const [i,n] of [8,6,5,6,6].entries()){
    await buttons.nth(i).click();
    await expect(buttons.nth(i)).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('#capacity-detail dt')).toHaveCount(n);
    await expect(page.locator('#capacities [data-step] button').nth(i)).toHaveAttribute('aria-pressed','true');
  }
  await expect(page.locator('#method li')).toHaveCount(10);
  await expect(page.locator('#roadmap ol > li')).toHaveCount(9);
  await expect(page.locator('#responsibilities dt')).toHaveCount(21);
  await expect(page.locator('#transformation table tbody tr')).toHaveCount(6);
  const wheel=page.locator('#diagnosis [role=group] button');
  await expect(wheel).toHaveCount(12);
  await wheel.last().click();
  await expect(page.locator('#diagnosis [aria-live]').first()).toContainText('Cash flow');
  await expect(page.locator('#faq details')).toHaveCount(10);
});

test('ONE mobile layout, disclosures and framework selection', async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:390,height:844});
  await page.goto(oneUrl);
  await page.waitForFunction(()=>document.querySelector('[data-scene]')?.getAttribute('style')?.includes('--angle'),null,{timeout:12000});
  await page.locator('#capacities').evaluate(el=>el.scrollIntoView({behavior:'instant'}));
  // Check the full staggered entrance of all five SVG sectors.
  const widest=await page.evaluate(()=>new Promise<number>(resolve=>{
    const start=performance.now();
    let widest=0;
    const sample=()=>{
      widest=Math.max(widest,document.documentElement.scrollWidth-innerWidth);
      if(performance.now()-start<1400) requestAnimationFrame(sample);
      else resolve(widest);
    };
    sample();
  }));
  expect(widest).toBe(0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#roadmap').scrollIntoViewIfNeeded();
  await expect(page.locator('#roadmap')).toBeInViewport();
  await page.locator('main details').evaluateAll(list=>list.forEach(detail=>detail.setAttribute('open','')));
  for(const width of [320,390,768,1024,1440]){
    await page.setViewportSize({width,height:844});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('#frameworks [data-choice]').nth(1).click();
  await page.locator('[data-framework="2"]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-framework="2"]')).toBeInViewport();
  await expect(page.locator('#experience')).toContainText('15,000+');
  await expect(page.locator('#academy address')).toBeVisible();
});


test('hero marquee moves in opposite directions, pauses and respects reduced motion', async ({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  await page.mouse.move(1,1);
  const bar=page.locator('[data-hero-marquee]');
  await expect(page.locator('#tmg-splash')).toHaveAttribute('aria-hidden','true',{timeout:15000});
  await bar.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const rows=bar.locator('ul:not([aria-hidden])');
  const positions=()=>rows.evaluateAll(lists=>lists.map(el=>el.getBoundingClientRect().left));
  const initial=await positions();
  await expect.poll(async()=>{
    const after=await positions();
    return after[0]<initial[0] && after[1]>initial[1];
  }).toBe(true);
  const toggle=page.getByRole('checkbox',{name:'Pause scrolling highlights'});
  await toggle.check();
  await page.waitForTimeout(150);
  const paused=await positions();
  await page.waitForTimeout(230);
  expect(await positions()).toEqual(paused);
  await toggle.uncheck();
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(bar.locator('ul:visible')).toHaveCount(2);
  await expect(toggle).toBeHidden();
  await expect.poll(()=>bar.evaluate(node=>node.getAnimations({subtree:true}).length)).toBe(0);
});


const highlights = [
  ['Sales Growth Mentoring', '/divisions/sales-growth-mentoring'],
  ['Brand Build', '/divisions/brand-build'],
  ['Recruit', '/divisions/recruit'],
  ['Skill Build', '/divisions/skill-build'],
  ['Technologies', '/divisions/technologies'],
  ['Trade Minds ONE', '/solutions/trade-minds-one'],
];

for (const touch of [false, true]) {
  test(`hero marquee navigates to all six destinations by ${touch ? 'touch' : 'mouse'}`, async ({ browser, browserName }) => {
    const page = await browser.newPage({
      viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      isMobile: touch && browserName !== 'firefox', hasTouch: touch, reducedMotion: 'no-preference',
    });
    const errors = watch(page);
    const bar = page.locator('[data-hero-marquee]');
    try {
      await page.goto('/');
      await expect(page.locator('#tmg-splash')).toHaveAttribute('aria-hidden', 'true', { timeout: 15000 });
      for (const [i, [name, href]] of highlights.entries()) {
        if (!touch) await page.mouse.move(2, 2);
        await expect(bar.getByRole('link')).toHaveCount(6);
        await expect(bar.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
        const copies = bar.locator(`a[href="${href}"]`);
        await expect(copies).toHaveCount(4);
        // Seek to the requested item without stopping the animation. Use a real pointer on
        // whichever copy is on screen, including the repeat at the end of each loop.
        await bar.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await copies.first().evaluate(link => {
          const list = link.closest('ul')!;
          const box = list.getBoundingClientRect();
          const item = link.getBoundingClientRect();
          const animation = list.parentElement!.getAnimations()[0];
          const { duration, delay = 0 } = animation.effect!.getTiming();
          const fraction = (item.x + item.width / 2 - box.x - innerWidth / 2) / box.width;
          animation.currentTime = Number(duration) * (2 + fraction) + delay;
        });
        const hit = await copies.evaluateAll((links, useIcon) => {
          const candidates = links.map(link => link.getBoundingClientRect());
          const index = candidates.findIndex(rect => rect.left > 0 && rect.right < innerWidth - 16);
          const target = useIcon ? links[index].querySelector('svg')! : links[index];
          const r = target.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2, height: candidates[index].height };
        }, i % 2 === 0);
        expect(hit.height).toBeGreaterThanOrEqual(44);
        if (touch) await page.touchscreen.tap(hit.x, hit.y);
        else await page.mouse.click(hit.x, hit.y);
        await expect(page).toHaveURL(href, { timeout: 10000 });
        await expect(page.locator('h1')).toBeInViewport();
        await page.goBack();
        await expect(bar).toBeVisible();
      }
      expect(errors).toEqual([]);
    } finally { await page.close(); }
  });
}
