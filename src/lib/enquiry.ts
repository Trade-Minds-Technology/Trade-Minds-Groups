// Server-side validation, routing and CRM hand-over for enquiries.
import type { Service } from '../content/services';

export interface Lead { context?: { status: 'New'; tool?: string; version?: string; intent?: string; locale?: string; timezone?: string; campaign: Record<string,string> }; consent?: { privacyVersion: string; capturedAt: string }; service: string; queue: string; fields: Record<string, string>; marketing: boolean; source: string; receivedAt: string }
export type Delivery = { accepted: true; reference: string; test: boolean } | { accepted: false; reason: 'not-configured' | 'failed' };
export interface CrmAdapter { submit(lead: Lead, key: string): Promise<Delivery> }

export const COMMON = ['name', 'designation', 'company', 'country', 'city', 'industry', 'companySize', 'challenge', 'revenue', 'email', 'phone', 'objective', 'timeframe', 'contactMethod'];

export function validate(body: unknown, services: Service[]): { ok: true; lead: Lead } | { ok: false; errors: Record<string, string> } {
  const input = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const text = (k: string) => (typeof input[k] === 'string' ? (input[k] as string).trim() : '');
  const errors: Record<string, string> = {};
  const service = services.find((s) => s.slug === text('service'));
  if (!service) errors.service = 'Choose a service.';
  if (!text('name')) errors.name = 'Enter your name.';
  if (!text('company')) errors.company = 'Enter your company name.';
  if (!text('country')) errors.country = 'Enter your country.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(text('email'))) errors.email = 'Enter a business email such as name@company.com.';
  if (text('phone') && (!/^\+?[0-9 ()-]{7,22}$/.test(text('phone')) || !/^\d{7,15}$/.test(text('phone').replace(/\D/g, '')))) errors.phone = 'Use digits with the country code, for example +44 20 7946 0000.';
  if (input.privacy !== true) errors.privacy = 'Confirm that your details may be used to answer this enquiry.';
  if (text('contactMethod') === 'Phone' && !text('phone')) errors.phone = 'Add a phone number, or choose email.';
  for (const field of service?.fields ?? []) {
    const value = text(field.name);
    if (!value) continue;
    if (field.options && !field.options.includes(value)) errors[field.name] = 'Choose one of the listed options.';
    if (field.type === 'number') {
      const min = field.name === 'salesTeam' ? 0 : 1;
      if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < min)
        errors[field.name] = 'Enter a whole number of ' + min + ' or more.';
    }
    if (field.type === 'url') {
      const url = URL.parse(value.startsWith('www.') ? 'https://' + value : value);
      if (!url || !['https:', 'http:'].includes(url.protocol))
        errors[field.name] = 'Use a full web address, for example https://example.com.';
    }
  }
  if (text('contactMethod') && !['Email', 'Phone'].includes(text('contactMethod'))) errors.contactMethod = 'Choose email or phone.';
  const names = [...COMMON, ...(service?.fields.map((f) => f.name) ?? [])];
  for (const k of names) if (text(k).length > 1000) errors[k] = 'Keep this under 1,000 characters.';
  if (Object.keys(errors).length || !service) return { ok: false, errors };
  const receivedAt = new Date().toISOString();
  const toolQueues: Record<string,string> = { assessment: 'one', cost: 'one', funnel: 'mentoring', marketing: 'brand', automation: 'technology', 'owner-dependency': 'mentoring' };
  const tool = toolQueues[text('tool')] === service.queue ? text('tool') : undefined;
  const campaign = Object.fromEntries(['source', 'medium', 'name'].flatMap(k => {
    const value = (input.campaign as Record<string,unknown> | undefined)?.[k];
    return typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value) ? [[k, value]] : [];
  }));
  const context: Lead['context'] = {
    status: 'New', campaign, tool, version: tool === 'assessment' ? 'draft-0.1' : tool ? 'tools-v1' : undefined,
    intent: text('intent') === 'proposal' && service.slug === 'technologies' ? 'proposal' : undefined,
    locale: /^[a-z-]{2,32}$/i.test(text('locale')) ? text('locale') : undefined,
    timezone: /^[a-z0-9_+/-]{1,60}$/i.test(text('timezone')) ? text('timezone') : undefined,
  };
  return { ok: true, lead: { context, consent: { privacyVersion: 'review-1', capturedAt: receivedAt }, service: service.slug, queue: service.queue, fields: Object.fromEntries(names.map((k) => [k, text(k)]).filter(([, v]) => v)), marketing: input.marketing === true, source: tool === 'assessment' ? '/assessment' : tool ? '/insights#' + tool : '/contact', receivedAt } };
}

/** Without credentials nothing leaves the server, and nothing is reported as sent. */
export const unconfigured: CrmAdapter = { submit: async () => ({ accepted: false, reason: 'not-configured' }) };

/** Test fixture: proves the accept, fail and retry paths. Its references are marked TEST. */
export function fixture(behaviour: 'accept' | 'fail'): CrmAdapter {
  let n = 0;
  return { submit: async () => (behaviour === 'fail' ? { accepted: false, reason: 'failed' } : { accepted: true, reference: `TEST-${String(++n).padStart(4, '0')}`, test: true }) };
}

export function httpCrm(endpoint: string, token: string | undefined, fetcher: typeof fetch = fetch): CrmAdapter {
  return {
    async submit(lead, key) {
      try {
        const res = await fetcher(endpoint, { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': key, ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
        const data = res.ok ? ((await res.json()) as { id?: unknown }) : null;
        return data && typeof data.id === 'string' && data.id.trim() ? { accepted: true, reference: data.id.trim(), test: false } : { accepted: false, reason: 'failed' };
      } catch {
        return { accepted: false, reason: 'failed' };
      }
    },
  };
}

/** Accepted deliveries are remembered per key, so a retry or double click cannot create a second lead. */
export function once(adapter: CrmAdapter): CrmAdapter {
  const done = new Map<string, Promise<Delivery>>();
  return {
    submit(lead, key) {
      const known = done.get(key);
      if (known) return known;
      const attempt = adapter.submit(lead, key).then((d) => { if (!d.accepted) done.delete(key); return d; });
      done.set(key, attempt);
      if (done.size > 500) done.delete(done.keys().next().value as string);
      return attempt;
    },
  };
}
