import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { money, salesFunnel, stagnationCost } from '../../src/lib/tools.ts';
import { createRepository, type RouteRecord } from '../../src/lib/repository.ts';
import { fixture, httpCrm, once, unconfigured, validate, type Lead } from '../../src/lib/enquiry.ts';
import { services } from '../../src/content/services.ts';
import { serviceErrors } from '../../src/lib/serviceFields.ts';

const routes = JSON.parse(readFileSync('content/site-map.json', 'utf8')).routes as RouteRecord[];

test('cost of staying stuck matches the catalogue example', () => {
  const r = stagnationCost({ profit: 2_000_000, rate: 20, years: 3 });
  assert.ok(r.ok);
  assert.deepEqual(r.value.years.map((y) => Math.round(y.profit)), [2_400_000, 2_880_000, 3_456_000]);
  assert.equal(Math.round(r.value.total), 8_736_000);
  assert.equal(r.value.flat, 6_000_000);
  assert.equal(Math.round(r.value.gap), 2_736_000);
  assert.equal(money(r.value.gap, 'INR'), '₹27,36,000');
});

test('cost tool handles zero and rejects bad input', () => {
  const zero = stagnationCost({ profit: 0, rate: 20, years: 3 });
  assert.ok(zero.ok && zero.value.gap === 0);
  for (const bad of [{ profit: -1 }, { profit: 'abc' }, { profit: '' }, { profit: Infinity }, { rate: 101 }, { rate: -5 }, { years: 0 }, { years: 11 }, { years: 2.5 }]) {
    assert.equal(stagnationCost({ profit: 100, rate: 10, years: 3, ...bad }).ok, false, JSON.stringify(bad));
  }
});

test('amounts can be typed with Indian grouping and a rupee sign', () => {
  for (const profit of ['25,00,000', '₹25,00,000', ' 2500000 ']) {
    const r = stagnationCost({ profit, rate: 20, years: 3 });
    assert.ok(r.ok && r.value.flat === 7_500_000, profit);
  }
  for (const bad of [{ profit: '₹' }, { profit: '1234,50' }, { profit: '25,00' }, { rate: '7,5' }, { rate: '7,50' }, { years: '1,0' }])
    assert.equal(stagnationCost({ profit: 100, rate: 10, years: 3, ...bad }).ok, false, JSON.stringify(bad));
});

test('a website may be typed with or without https', () => {
  const brand = services.find((x) => x.fields.some((f) => f.type === 'url'))!;
  const name = brand.fields.find((f) => f.type === 'url')!.name;
  const check = (value: string) => serviceErrors(brand, (key) => (key === name ? value : ''))[name];
  for (const site of ['example.com', 'www.example.com', 'https://example.com/shop', 'example.com:8080']) assert.equal(check(site), undefined, site);
  for (const wrong of ['abc', '12345', '.', 'none.', 'www.', 'example..com', 'me@example.com', 'ftp://example.com', 'two words']) assert.ok(check(wrong), wrong);
});

test('sales funnel: 200 enquiries at 50% and 20% gives 20 customers', () => {
  const r = salesFunnel({ enquiries: 200, qualification: 50, conversion: 20 });
  assert.ok(r.ok);
  assert.equal(r.value.qualified, 100);
  assert.equal(r.value.customers, 20);
  assert.equal(r.value.revenue, null);
  const fraction = salesFunnel({ enquiries: 7, qualification: 33, conversion: 10, orderValue: 1000 });
  assert.ok(fraction.ok && Math.abs(fraction.value.revenue! - 231) < 1e-9, 'precision kept until display');
  assert.equal(salesFunnel({ enquiries: -1, qualification: 50, conversion: 20 }).ok, false);
  assert.equal(salesFunnel({ enquiries: 10, qualification: 120, conversion: 20 }).ok, false);
  const none = salesFunnel({ enquiries: 0, qualification: 0, conversion: 0 });
  assert.ok(none.ok && none.value.customers === 0);
});

test('repository: unnamed products never exist; public mode hides gated records', () => {
  const review = createRepository(routes, 'review');
  const pub = createRepository(routes, 'public');
  assert.equal(routes.length, 21);
  assert.equal(review.routes.length, 17);
  assert.equal(pub.routes.length, 0);
  assert.ok(review.canLink('/systems/real-estate'));
  for (const hidden of ['/systems/real-estate', '/systems/trading-distribution', '/case-studies']) assert.equal(pub.canLink(hidden), false, hidden);
  assert.equal(pub.canLink('/contact?service=recruit'), false);
  assert.ok(routes.filter((r) => r.stage === 'draft-only').every((r) => r.path === null));
});

const good = { service: 'recruit', name: 'Test Person', company: 'Sample Co', country: 'India', email: 'test@example.com', privacy: true, role: 'Sales lead' };

test('enquiry validation and routing', () => {
  const ok = validate(good, services);
  assert.ok(ok.ok && ok.lead.queue === 'recruit' && ok.lead.marketing === false && ok.lead.fields.role === 'Sales lead');
  const bad = validate({ service: 'nope', email: 'x', phone: 'call me' }, services);
  assert.ok(!bad.ok);
  assert.deepEqual(Object.keys(bad.errors).sort(), ['company', 'country', 'email', 'name', 'phone', 'privacy', 'service']);
  const extra = validate({ ...good, unexpected: 'x', participants: '5' }, services);
  assert.ok(extra.ok && !('unexpected' in extra.lead.fields) && !('participants' in extra.lead.fields));
});

test('CRM adapters never claim success without acceptance, and retries do not duplicate', async () => {
  const lead = (validate(good, services) as { lead: Lead }).lead;
  assert.deepEqual(await unconfigured.submit(lead, 'a'), { accepted: false, reason: 'not-configured' });
  assert.equal((await fixture('fail').submit(lead, 'a')).accepted, false);
  let calls = 0;
  const flaky = once({ submit: async () => (++calls === 1 ? { accepted: false, reason: 'failed' } : { accepted: true, reference: `R${calls}`, test: true }) });
  assert.equal((await flaky.submit(lead, 'k')).accepted, false);
  const [x, y] = await Promise.all([flaky.submit(lead, 'k'), flaky.submit(lead, 'k')]);
  assert.deepEqual(x, y);
  assert.equal(calls, 2);
  const down = httpCrm('http://crm.invalid', undefined, async () => { throw new Error('offline'); });
  assert.deepEqual(await down.submit(lead, 'k'), { accepted: false, reason: 'failed' });
  const noId = httpCrm('http://crm.invalid', undefined, async () => new Response('{}', { status: 200 }));
  assert.equal((await noId.submit(lead, 'k')).accepted, false);
});

test('the preview record requires explicit approval and a real URL', () => {
  const home = routes[0];
  const release = createRepository([{ ...home, stage: 'approved' }, routes[1]], 'public');
  assert.equal(release.canLink('/'), true);
  assert.equal(release.canLink('/about'), false);
});

test('enquiry fields reject invalid counts, phone numbers and unexpected options', () => {
  for (const fields of [{positions:'-1'}, {positions:'0.5'}, {phone:'--------'}, {contactMethod:'other'}, {urgency:'fake'}]) {
    assert.equal(validate({...good,...fields},services).ok, false);
  }
  assert.equal(validate({...good,positions:'2'},services).ok,true);
});
