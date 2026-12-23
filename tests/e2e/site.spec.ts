import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/about', '/founder-story', '/solutions/trade-minds-one', '/assessment', '/divisions/sales-growth-mentoring', '/divisions/brand-build', '/divisions/recruit', '/divisions/skill-build', '/divisions/technologies', '/solutions/business-management-systems', '/systems/real-estate', '/systems/trading-distribution', '/case-studies', '/insights', '/contact', '/careers'];
const UTILITY = ['/privacy', '/terms'];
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
    const unwantedCopy = /\bexamples?\b|awaiting founder sign-off/i;
    await expect(page.locator('body')).not.toContainText(unwantedCopy);
    const labels = await page.locator('[aria-label],[alt],[placeholder],[title],meta[name="description"]').evaluateAll(nodes =>
      nodes.flatMap(el => ['aria-label','alt','placeholder','title','content'].map(name => el.getAttribute(name))).join('\n'));
    expect(labels).not.toMatch(unwantedCopy);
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
  test.setTimeout(180_000);
  const targets = new Set<string>();
  // A page can be the destination of many anchors. Check each exact URL once.
  const visits = new Map<string, { status: number; ids: Set<string> }>();
  async function inspect(path: string) {
    const cached = visits.get(path);
    if (cached) return cached;
    const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
    const ids = new Set(await page.locator('[id]').evaluateAll(nodes => nodes.map(x => x.id)));
    const record = { status: res?.status() ?? 0, ids };
    visits.set(path,record);
    return record;
  }
  for (const path of [...ROUTES, ...UTILITY]) {
    await inspect(path);
    for (const href of await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) targets.add(href.startsWith('#') ? path + href : href);
  }
  const bad: string[] = [];

  for (const href of targets) {
    if (href.startsWith('tel:')) { expect(href).toBe('tel:+918122176424'); continue; }
    if (href.startsWith('https:')) {
      const url=new URL(href);
      if (url.host==='www.google.com') {
        expect(url.pathname).toBe('/maps/dir/');
        expect(url.searchParams.get('destination')).toContain('641015');
      } else expect(href).toEqual('https://trademindsgroups.com/');
      continue;
    }
    const [path, hash] = href.split('#');
    if (path === '/api/one-catalogue/trademindone.pdf') {
      const pdf = await page.request.get(path);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()['content-type']).toBe('application/pdf');
      continue;
    }
    const result = await inspect(path);
    if (![200, 304].includes(result.status)) { bad.push(href + ' ' + result.status); continue; }
    if (hash && !result.ids.has(hash)) bad.push(href + ' missing anchor');
  }
  expect(bad).toEqual([]);
});

test('header: keyboard menus, Escape, outside click, mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.locator(':scope > ul > li:visible > :is(a,button)')).toHaveText(['Home', 'About', 'Divisions', 'Trade Minds ONE', 'Company']);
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
    await nav.getByRole('button',{name:'Company'}).click();
    await nav.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp('#' + anchor + '$'));
    await expect(page.locator('#' + anchor)).toBeInViewport();
    await expect(nav.getByRole('button',{name:'Company'})).toHaveAttribute('aria-current', 'location');
  }
  await page.locator('header').getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('demo 1: Home → Recruit → preselected hiring enquiry, nothing sent without a CRM', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: /^Recruit/ }).click();
  await page.getByRole('link', { name: 'Explore division: Recruit' }).click();
  await expect(page).toHaveURL(/divisions\/recruit/);
  await page.getByRole('link', { name: 'Submit Your Hiring Requirements' }).first().click();
  await expect(page.locator('select[name="service"]')).toHaveValue('recruit');
  await expect(page.getByLabel(/Role title/)).toBeVisible();
  await expect(page.getByLabel(/Sales team size/)).toHaveCount(0);
  const requests: string[] = [];
  page.on('request', r=>{ if (r.url().includes('/api/enquiries')) requests.push(r.url()); });
  const send = page.getByRole('button', { name: 'Prepare my brief' });
  await expect(page.locator('input[name=email],input[name=name]')).toHaveCount(0);
  await send.click();
  await expect(page.locator('[name=objective]')).toBeFocused();
  await page.locator('[name=objective]').fill('Recruit a sales lead');
  await send.click();
  await expect(page.locator('form pre')).toContainText('Recruit a sales lead');
  const download=page.waitForEvent('download');
  await page.getByRole('button',{name:'Download the brief'}).click();
  expect((await download).suggestedFilename()).toBe('trade-minds-enquiry-brief.txt');
  expect(requests).toEqual([]);
  await expect(page.getByRole('heading', { name: /has not been sent/ })).toBeVisible();
  await expect(page.getByTestId('reference')).toHaveCount(0);
});

test('enquiry with a CRM fixture: reference after acceptance; failure keeps answers and retries once', async ({ page }) => {
  await page.goto('http://127.0.0.1:3007/contact?service=technologies&product=real-estate');
  await expect(page.locator('select[name="product"]')).toHaveValue('Real Estate Management System');
  await page.getByRole('button', { name: 'Book a Business Management System Demo' }).click();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await expect(page.getByLabel(/occasional growth resources/)).not.toBeChecked();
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
  await page.locator('#full-year > summary').click();
  const phase = page.getByRole('button', { name: /Months 7–9/ });
  await phase.click();
  await expect(phase).toHaveAttribute('aria-current', 'step');
  await page.locator('summary', { hasText: '15 common challenges' }).click();
  await page.getByLabel('Revenue has stopped growing').check();
  await expect(page.getByText('You ticked 1 of 15.')).toBeVisible();
});

test('demo 3: Home → assessment → guidance, with back, reload, reset and no private data in the URL', async ({ page }) => {
  await page.goto('/');
  await page.locator('#contact a[href="/assessment"]').click();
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
  // the first press asks, moving away keeps the answers, and only the second press clears them
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('heading', { name: 'Your self-review' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Clear all?' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Start again' }).click();
  await page.goBack();
  await expect(page.getByText('Area 12 of 12')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear all?' })).toHaveCount(0);
  await page.getByRole('button', { name: 'See my guidance' }).click();
  await page.getByRole('button', { name: 'Start again' }).click();
  await page.getByRole('button', { name: 'Clear all?' }).click();
  await expect(page.getByText('Before you start')).toBeVisible();
});

test('Back returns to the right page after a link inside a page was used', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about');
  await page.locator('[data-inner-hero] [data-scene] a[href^="#"]').click();
  await expect(page).toHaveURL(/\/about#/);
  await page.locator('footer').getByRole('link', { name: 'Careers' }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await expect(page.locator('h1')).toContainText('Help businesses');
  await page.goBack();
  await expect(page).toHaveURL(/\/about#/);
  await expect(page.locator('h1')).toContainText('Built to close the gap');
});

test('the self-review keeps each question on screen, and typed enquiry details survive a visit to another page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/assessment');
  const start = page.getByRole('button', { name: 'Start the 12 questions' });
  await start.click();
  await expect(page.getByText('Area 1 of 12')).toBeInViewport();
  await page.goto('/contact?service=recruit');
  await page.getByLabel(/Role title/).fill('Sales lead');
  await page.locator('select[name="service"]').selectOption('brand-build');
  await page.locator('select[name="service"]').selectOption('recruit');
  await expect(page.getByLabel(/Role title/)).toHaveValue('Sales lead');
  await page.locator('footer').getByRole('link', { name: 'Careers' }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await page.goBack();
  await expect(page.getByLabel(/Role title/)).toHaveValue('Sales lead');
  // Back keeps a changed service, and a new press on the same link chooses its own service again
  await page.goto('/contact?service=recruit');
  await page.locator('select[name="service"]').selectOption('brand-build');
  await page.getByLabel(/Website/).fill('example.com');
  await page.locator('footer').getByRole('link', { name: 'Careers' }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await page.goBack();
  await expect(page.locator('select[name="service"]')).toHaveValue('brand-build');
  await expect(page.getByLabel(/Website/)).toHaveValue('example.com');
  // the footer link has no service in it; the answers and the chosen service stay
  await page.locator('footer').getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator('select[name="service"]')).toHaveValue('brand-build');
  await expect(page.getByLabel(/Website/)).toHaveValue('example.com');
  await page.locator('footer').getByRole('link', { name: 'Recruit' }).click();
  await expect(page).toHaveURL(/\/divisions\/recruit$/);
  await page.locator('main a[href="/contact?service=recruit"]').first().click();
  await expect(page.locator('select[name="service"]')).toHaveValue('recruit');
});

test('a press on a link that is still sliding in stays on that link', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/contact');
  await expect(page.locator('#tmg-splash')).toHaveAttribute('aria-hidden', 'true', { timeout: 15000 });
  const link = page.locator('footer').getByRole('link', { name: 'Careers', exact: true });
  const block = page.locator('footer nav', { has: page.locator('a[href="/careers"]') });
  await expect(block).toHaveClass(/pre/);
  await page.addStyleTag({ content: 'footer [data-reveal] { transition-duration: 3s !important; }' });
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(block).not.toHaveClass(/pre/);
  const top = () => link.evaluate((el) => el.getBoundingClientRect().top);
  const box = (await link.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  const pressed = await top();
  await page.waitForTimeout(500);
  expect(Math.abs((await top()) - pressed)).toBeLessThan(1);
  await page.mouse.up();
  await expect(page).toHaveURL(/\/careers$/);
});

test('enlarged text: the header may wrap and the focused heading stays below it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/assessment');
  await page.getByRole('button', { name: 'Start the 12 questions' }).click();
  await page.evaluate(() => {
    const sizes = [...document.querySelectorAll<HTMLElement>('header *')].map((el) => [el, parseFloat(getComputedStyle(el).fontSize)] as const);
    sizes.forEach(([el, size]) => { el.style.fontSize = size * 2 + 'px'; });
  });
  await page.getByRole('radio', { name: 'Rarely' }).check();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByText('Area 2 of 12')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.querySelector('header')!.getBoundingClientRect().bottom - document.activeElement!.getBoundingClientRect().top)).toBeLessThanOrEqual(0);
});

test('tools: deep links open only the chosen tool and calculate correctly', async ({ page }) => {
  await page.goto('/insights#funnel');
  await expect(page.getByTestId('customers')).toHaveText('20');
  await expect(page.locator('#tool h2')).toHaveText('Sales funnel');
  await page.getByLabel('Enquiries per month').fill('-3');
  await expect(page.getByText('Monthly enquiries cannot be negative.')).toBeVisible();
  await expect(page.getByTestId('customers')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset values' }).click();
  await expect(page.getByTestId('customers')).toHaveText('20');
  // an emptied field keeps the last answer and reports its error once the visitor leaves it
  await page.getByLabel('Enquiries per month').fill('');
  await expect(page.getByTestId('customers')).toHaveText('20');
  await expect(page.locator('#tool [role="alert"]')).toHaveCount(0);
  await page.getByLabel('Enquiries per month').blur();
  await expect(page.locator('#tool [role="alert"]')).toHaveCount(1);
  // the first press on a button works while a field is empty, and 1,0 is on the way to 1,000
  await page.getByLabel('Enquiries per month').fill('1,000');
  await expect(page.getByTestId('customers')).toHaveText('100');
  for (const value of ['', '1,0']) {
    await page.getByLabel('Enquiries per month').fill(value);
    await expect(page.locator('#tool [role="alert"]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Reset values' }).click({ delay: 60, position: { x: 30, y: 10 } });
    await expect(page.getByLabel('Enquiries per month')).toHaveValue('200');
  }
  const costCard = page.getByRole('link', { name: /Cost of staying stuck/ });
  await costCard.scrollIntoViewIfNeeded();
  await expect(costCard).toBeInViewport();
  await costCard.click();
  await expect(page).toHaveURL(/#cost$/);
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
    await expect(page.getByRole('link', { name: `Explore division: ${name}` })).toBeVisible();
    await expect(fan.getByRole('button', { name: new RegExp(name) })).toBeFocused();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Skill Build', exact: true }).click();
  await expect(page.getByRole('link', { name: /^Explore division: / })).toHaveCount(1);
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
  await page.goto('/#industries');
  await page.locator('#industries').getByRole('button', {name:'Trading & distribution'}).click();
  await expect(page.locator('#industry-summary a')).toHaveAttribute('href','/systems/trading-distribution');
  await page.getByRole('button', {name:'Textiles & apparel'}).click();
  await expect(page.locator('#industry-summary a')).toHaveAttribute('href','/contact?service=technologies');
  await expect(page.locator('#industries img[data-shot="on"]')).toHaveAttribute('src','/photos/tmg-6461401-900.webp');
  await expect(page.locator('#industries img[data-shot="on"]')).toHaveCSS('opacity','1');
});

test('switching service clears hidden fields from the downloaded brief',async ({page}) => {
  await page.goto('/contact?service=recruit');
  await page.locator('[name=role]').fill('Old role to exclude');
  await page.locator('select[name=service]').selectOption('skill-build');
  await page.locator('[name=objective]').fill('Train three new hires');
  await page.locator('button[type=submit]').click();
  await expect(page.locator('form pre')).toContainText('Skill Build');
  await expect(page.locator('form pre')).not.toContainText('Old role to exclude');
});

test('claims: unverified figures and private case never appear on visitor pages', async ({ request }) => {
  for (const path of ROUTES) {
    const html = await (await request.get(path)).text();
    const privateData=/15,000|150\+|100\+|20\+ years|35[- ]employee|35 employees|trademindsacademy\.in/i;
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
  await expect(plain.getByRole('heading', { name: 'Brand assets and lead quality.' })).toBeVisible();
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
  const box = await phone.getByRole('link', { name: 'Discover Trade Minds ONE' }).first().boundingBox();
  expect(box!.y + box!.height).toBeLessThan(844);
  await phone.getByRole('button', { name: 'Recruit', exact: true }).tap();
  await expect(phone.getByRole('link', { name: 'Explore division: Recruit' })).toBeVisible();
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
  // Let Playwright confirm the visible side card is stable and receives the pointer.
  await fan.locator('[data-position="1"]').click();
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
  const drift = (page: Page) => page.locator('[data-hero-stage]').evaluate((e) => (e as HTMLElement).style.getPropertyValue('--lift'));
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
  await expect(page.locator('#one a[href$="#capacities"]')).toBeVisible();
  await expect(page.locator('#roadmap [data-milestone]')).toHaveCount(3);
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
  const chapters = page.locator('main section[data-section]');
  const ids = ["home","experience","reality","one","divisions","industries","roadmap","stories","belief","insights","faq","contact"];
  await expect(chapters).toHaveCount(12);
  expect(await chapters.evaluateAll(items=>items.map(el=>el.id))).toEqual(ids);
  await expect(page.locator('main [data-topics], main [role=tablist], main [role=tabpanel], main .tool-tabs')).toHaveCount(0);
  await expect(page.locator('main [data-section]:visible')).toHaveCount(ids.length);
  await expect(page.locator('.tour-index, [aria-label="Homepage sections"]')).toHaveCount(0);
  const marquee=page.locator('#home + [data-hero-marquee]');
  await expect(marquee).toBeVisible();
  await expect(page.locator('[data-hero-marquee] + #experience')).toHaveCount(1);
  const divisions=marquee.getByRole('list',{name:'Divisions and programme'});
  await expect(divisions.locator('li')).toHaveCount(6);
  await expect(divisions.locator('svg')).toHaveCount(6);
  await expect(marquee.getByRole('list',{name:'Services and regions'}).locator('li')).toHaveCount(12);
  await page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Company'}).click();
  await page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'FAQ'}).click();
  await expect(page.locator('#faq')).toBeInViewport();
  const faq = page.locator('#faq details');
  await expect(faq).toHaveCount(5);
  await faq.first().locator('summary').click();
  await expect(faq.first().locator('p')).toBeVisible();
  await page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Company'}).click();
  await page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'Industries'}).click();
  await expect(page.locator('#industries')).toBeInViewport();
});

test('Phone paths to the industry workflow, full year and tools', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/');
  await page.locator('#industries button').last().click();
  await expect(page.locator('#industry-summary')).toContainText('Discuss this industry');
  await page.locator('#industries a[href*="business-management"]').click();
  const workflow=page.getByRole('group',{name:'Select a workflow'});
  const web=workflow.getByRole('button',{name:'Website'});
  await web.click();
  await web.press('ArrowLeft');
  await expect(workflow.getByRole('button',{name:'Reports'})).toHaveAttribute('aria-pressed','true');
  await page.goto('/solutions/trade-minds-one#full-year');
  await expect(page.locator('#full-year ol li')).toHaveCount(6);
  await page.locator('#full-year ol button').nth(2).click();
  await expect(page.locator('#full-year ol button').nth(2)).toHaveAttribute('aria-current','step');
  await page.goto('/');
  await page.locator('#insights a[href$="#cost"]').click();
  const scenario = page.locator('#cost');
  await expect(scenario).toBeInViewport();
  await expect(scenario.getByTestId('gap')).toContainText('27,36,000');
  await scenario.locator('input[name=profit]').fill('100000');
  await expect(scenario.getByTestId('gap')).toContainText('1,36,800');
  await scenario.locator('select').selectOption('SGD');
  await scenario.getByText('Reset values').click();
  await expect(scenario.getByTestId('gap')).toContainText('27,36,000');
  await page.goto('/#insights');
  await page.locator('#insights a[href="/insights"]').click();
  const profit=page.locator('#tool');
  for(const id of ['funnel','marketing','owner-dependency','automation']){
    await page.locator('a[href="#'+id+'"]').click();
    await expect(profit).toBeInViewport();
    if(id==='funnel') await expect(profit.getByTestId('customers')).toBeVisible();
    else {
      await profit.getByRole('checkbox').first().check();
      await expect(profit).toContainText('1 of');
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
  }
});

test('Contact information, team switching and Careers navigation',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const width of [1440,390]){
    await page.setViewportSize({width,height:844});
    await page.goto('/contact');
    await expect(page.locator('main address')).toContainText('No. 40, Periyar Nagar East, Masakalipalayam, Uppilipalayam Post, Coimbatore, Tamil Nadu 641015');
    await expect(page.locator('main header a[href^="tel:"]')).toHaveAttribute('href','tel:+918122176424');
    const maps = await page.locator('main a[href*="google.com/maps"]').getAttribute('href');
    expect(new URL(maps!).searchParams.get('destination')).toEqual(await page.locator('main address').innerText());
    await expect(page.locator('main a[href="https://trademindsgroups.com/"]')).toBeVisible();
    if(width===390) await page.getByRole('button',{name:'Menu'}).click();
    await page.getByRole('navigation',{name:'Main'}).getByRole('button',{name:'Company'}).click();
    await page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'Careers'}).click();
    await expect(page).toHaveURL(/\/careers$/);
    await expect(page.locator('#opportunities a[href^="tel:"]')).toHaveAttribute('href','tel:+918122176424');
    const choices=page.locator('#teams button');
    const slugs=['sales-growth-mentoring','brand-build','recruit','skill-build','technologies'];
    for(const [i,slug] of slugs.entries()){
      await choices.nth(i).click();
      await expect(choices.nth(i)).toHaveAttribute('aria-pressed','true');
      await expect(page.locator('#team-details a')).toHaveAttribute('href','/divisions/'+slug);
      await expect(page.locator('#team-details h3')).toHaveText((await choices.nth(i).innerText()).trim());
    }
    await choices.last().press('ArrowRight');
    await expect(choices.first()).toHaveAttribute('aria-pressed','true');
    await page.locator('#opportunities a[href="/contact"]').click();
    await expect(page.locator('#enquiry')).toBeVisible();
  }
});

test('form controls share the site design: fields, dropdown list, ticks and arrows', async ({ page, browserName }) => {
  const violet = 'rgb(121, 18, 255)';
  await page.goto('http://127.0.0.1:3007/contact');
  const service = page.locator('select[name=service]');
  const styled = await page.evaluate(() => CSS.supports('appearance', 'base-select'));
  // Firefox still draws the open list itself, so only its closed field can be checked
  if (browserName !== 'firefox') expect(styled).toBe(true);
  if (styled) {
    await expect(service).toBeEnabled();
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

test('ONE keeps the handover, orbit and framework in sync and lets phones compare providers', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.setViewportSize({ width:390, height:844 });
  await page.goto(oneUrl);
  await page.locator('#one-intro a[href="#capacities"]').click();
  const orbit = page.locator('#capacities');
  await orbit.getByRole('button', { name:'Sales' }).click();
  await expect(orbit.locator('h3')).toContainText('sales system');
  await page.locator('#connections > summary').click();
  const stages = page.locator('#connections');
  await expect(stages.getByRole('button', { name:'Follow up' })).toHaveAttribute('aria-pressed','true');
  await stages.getByRole('button', { name:'Track progress' }).click();
  await expect(orbit.getByRole('button', { name:'CRM & automation' })).toHaveAttribute('aria-pressed','true');
  await orbit.locator('a[href="#frameworks"]').click();
  await expect(page.locator('#framework-guide')).toHaveAttribute('open','');
  await expect(page.locator('#frameworks [data-choice]').last()).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#capacity-detail')).toContainText('People, Process and Technology');

  await page.locator('#coverage > summary').click();
  const table = page.locator('#coverage');
  const provider = table.getByLabel('Compare Trade Minds ONE with');
  for (const label of ['Sales consultant','CRM vendor','HR firm','Marketing agency']) {
    await provider.selectOption({label});
    await expect(table.locator('thead th:visible')).toHaveText(['Business capacity', label, 'Trade Minds ONE']);
    await expect(table.locator('tbody td:visible')).toHaveCount(20);
    expect(await table.locator('table').evaluate(el => el.parentElement!.scrollWidth - el.parentElement!.clientWidth)).toBe(0);
  }
  await page.setViewportSize({ width:1920, height:1080 });
  await expect(provider).toBeHidden();
  await expect(table.locator('tbody td:visible')).toHaveCount(50);
  for (const [id, title] of [['ownership','Client team'],['outputs','CRM and automation']]) {
    await page.locator('#'+id+' > summary').click();
    await page.locator('#'+id+' [role=group] button').last().click();
    await expect(page.locator('#'+id+' dt:visible')).toHaveCount(1);
    await expect(page.locator('#'+id+' dt:visible')).toContainText(title);
  }
  const faq = page.locator('#faq summary');
  await faq.nth(0).click();
  await faq.nth(1).click();
  await expect(page.locator('#faq details[open]')).toHaveCount(2);
});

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
  expect(await figures.evaluateAll(els=>els.map(el=>el.getAttribute('data-figure')).sort())).toEqual([...expected].sort());
  await expect(figures.locator('img, image, canvas, object, iframe')).toHaveCount(0);
  await expect(figures.filter({has:page.locator('button[aria-pressed]')})).toHaveCount(expected.length);
  await expect(page.locator('[data-art-page]:visible')).toHaveCount(1);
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
  for(const file of ['one-figures/website.webp','one-figures/academy.webp','one-catalogue/1.webp','one-catalogue/cover.webp','one-figures/coach.webp','one-figures/pentagon.webp','one-figures/assessment.webp']){
    expect((await request.get('/api/'+file)).status()).toBe(404);
  }
  expect(errors).toEqual([]);
});

test('ONE business fit, example, comparison, frameworks, timeline and diagnostic wheel', async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(oneUrl);
  await page.locator('#symptoms summary').click();
  const boxes=page.locator('#business-health input[type=checkbox]');
  await expect(boxes).toHaveCount(15);
  for(let i=0;i<5;i++) await boxes.nth(i).check();
  await expect(page.locator('#business-health [role=status]')).toContainText('Five or more');
  await expect(page.getByTestId('one-difference')).toHaveText('₹27.36 lakh');
  await page.locator('#cost > summary').click();
  await expect(page.getByRole('table',{name:'Profit in ₹ lakh'}).locator('tbody tr').last().locator('td')).toHaveText(['60.00','87.36','27.36']);
  await page.locator('#cost input').nth(1).press('Home');
  await expect(page.getByTestId('one-difference')).toHaveText('₹0.00 lakh');
  await page.getByRole('button',{name:'Reset values'}).click();
  await expect(page.getByTestId('one-difference')).toHaveText('₹27.36 lakh');
  await expect(page.locator('#comparison table').first().locator('tbody tr')).toHaveCount(12);
  await expect(page.locator('#comparison table').last().locator('tbody td')).toHaveCount(50);
  await page.locator('#capacities [data-step] button').nth(1).click();
  await expect(page.locator('#capacity-detail')).toContainText('Market Authority Ladder');
  await page.locator('#capacities a[href="#frameworks"]').click();
  await expect(page.locator('#frameworks')).toBeInViewport();
  const buttons=page.locator('#frameworks [data-choice]');
  for(const [i,n] of [8,6,5,6,6].entries()){
    await buttons.nth(i).click();
    await expect(buttons.nth(i)).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('#capacity-detail dt')).toHaveCount(n);
    await expect(page.locator('#capacities [data-step] button').nth(i)).toHaveAttribute('aria-pressed','true');
  }
  await expect(page.locator('#method [data-figure="journey"] li')).toHaveCount(10);
  await expect(page.locator('#first-quarter > li, #full-year ol > li')).toHaveCount(9);
  await expect(page.locator('#responsibilities dt, #ownership dt, #outputs dt')).toHaveCount(21);
  await expect(page.locator('#changes table tbody tr')).toHaveCount(6);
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
  // Check the staggered entrance of the shared orbit and all five controls.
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
  // Both tracks must pause. WebKit can present the last composited frame
  // after CSS reports "paused", so sample positions once the frame has landed.
  await expect.poll(()=>rows.evaluateAll(lists=>lists.map(list=>{
    const animation=list.parentElement!.getAnimations()[0];
    return !animation?.pending && animation?.playState==='paused';
  })), {timeout:1500}).toEqual([true,true]);
  await expect.poll(async()=>{
    const at=await positions();
    await page.waitForTimeout(90);
    return (await positions()).every((v,i)=>v===at[i]);
  }, {timeout:1500}).toBe(true);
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


test('Design 05 bookmarks open their full detail pages',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const archived = {
  "outcomes": "/about#outcomes",
  "founder": "/founder-story#founder",
  "connection": "/founder-story#connection",
  "compare": "/solutions/trade-minds-one#differences",
  "systems": "/solutions/business-management-systems#systems",
  "method": "/solutions/trade-minds-one#method",
  "cost": "/insights#cost",
  "tools": "/assessment"
};
  for(const [id,path] of Object.entries(archived)){
    await page.goto('/#'+id);
    await expect(page).toHaveURL(path,{timeout:15000});
    const fragment=path.split('#')[1];
    await expect(page.locator(fragment ? '#'+fragment : 'main h1')).toBeInViewport({timeout:10000});
  }
});

test('Direct homepage sections support touch, keyboard and tools',async({browser})=>{
  for (const width of [390,1440]){
    const ctx=await browser.newContext({viewport:{width,height:844},hasTouch:width<600,reducedMotion:'reduce'});
    const page=await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('main [role=tablist], main [role=tabpanel], .tool-tabs')).toHaveCount(0);
    const sections=page.locator('main > section[data-section]');
    await expect(sections).toHaveCount(12);
    for (const item of await sections.all()) {
      await expect(item).toBeVisible();
      await item.scrollIntoViewIfNeeded();
      await expect(item).toBeInViewport();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
    const link=page.locator('#insights a[data-tool=funnel]');
    if(width<600) await link.tap(); else await link.press('Enter');
    await expect(page).toHaveURL('/insights#funnel');
    await expect(page.getByTestId('customers')).toHaveText('20');
    await page.getByLabel('Enquiries per month').fill('500');
    await expect(page.getByLabel('Enquiries per month')).toHaveValue('500');
    await page.goto('/#reality');
    await page.locator('#reality [data-tool=health]').click();
    await expect(page.locator('#symptoms').getByRole('checkbox').first()).toBeVisible();
    await page.goto('/#roadmap');
    await page.locator('#roadmap a').click();
    await expect(page).toHaveURL('/solutions/trade-minds-one#roadmap');
    await page.locator('#roadmap button').last().click();
    await expect(page.locator('#days-2')).toBeVisible();
    await ctx.close();
  }
});

test('Each detailed topic has a single location and shared software terms stay in the catalogue', async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/solutions/business-management-systems');
  await expect(page.locator('#delivery details')).toHaveCount(5);
  await expect(page.locator('#industry-summary')).toHaveCount(0);
  const titles = new Set<string>();
  for(const slug of ['real-estate','trading-distribution']) {
    await page.goto('/systems/'+slug);
    await expect(page.locator('#detail a[href$="#delivery"]')).toBeVisible();
    await expect(page.getByText('Who can see what?')).toHaveCount(0);
    titles.add(await page.locator('#workflow h2').innerText());
  }
  expect(titles.size).toBe(2);
  await page.goto('/about');
  await expect(page.locator('.atlas')).toHaveCount(0);
  await page.goto('/case-studies');
  await expect(page.locator('.case-strip')).toHaveCount(0);
  await expect(page.locator('#stories dl')).toBeVisible();
});
