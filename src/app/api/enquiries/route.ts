import { onHold } from '@/lib/site';
import { NextResponse } from 'next/server';
import { fixture, httpCrm, once, unconfigured, validate } from '@/lib/enquiry';
import { services } from '@/content/services';

const adapter = once(
  process.env.CRM_ENDPOINT ? httpCrm(process.env.CRM_ENDPOINT, process.env.CRM_TOKEN)
    : process.env.CRM_FIXTURE === 'accept' || process.env.CRM_FIXTURE === 'fail' ? fixture(process.env.CRM_FIXTURE)
      : unconfigured,
);
const hits = new Map<string, number[]>();

export async function POST(request: Request) {
  if (onHold) return new NextResponse(null, { status: 404 });
  const who = request.headers.get('x-forwarded-for') ?? 'local';
  const now = Date.now();
  const recent = (hits.get(who) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 20) return NextResponse.json({ status: 'limited' }, { status: 429 });
  hits.set(who, [...recent, now]);

  const body = await request.json().catch(() => null);
  if (body?.website_confirm) return NextResponse.json({ status: 'not-configured' }); // honeypot
  const result = validate(body, services);
  if (!result.ok) return NextResponse.json({ status: 'invalid', errors: result.errors }, { status: 422 });
  const key = request.headers.get('idempotency-key') || crypto.randomUUID();
  const delivery = await adapter.submit(result.lead, key);
  if (delivery.accepted) return NextResponse.json({ status: 'accepted', reference: delivery.reference, test: delivery.test });
  return NextResponse.json({ status: delivery.reason }, { status: delivery.reason === 'failed' ? 502 : 200 });
}
