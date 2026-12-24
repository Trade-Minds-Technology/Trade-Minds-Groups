import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { notFound } from 'next/navigation';
import { Band, Cta, Disclosure, PageHero, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { systemBySlug, systems } from '@/content/systems';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';
import w from './workflow.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => systems.filter((x) => route(x.id)).map((x) => ({ slug: x.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const x = systemBySlug((await params).slug);
  return x && route(x.id) ? pageMetadata('/systems/' + x.slug) : {};
}

export default async function SystemPage({ params }: { params: Promise<{ slug: string }> }) {
  const x = systemBySlug((await params).slug);
  if (!x || !route(x.id)) notFound();
  const property = x.slug === 'real-estate';
  const demo = `/contact?service=technologies&product=${x.slug}`;
  return (
    <>
      <PageSchema path={'/systems/' + x.slug} />
      <PageHero crumbs={[['Business Management Systems', '/solutions/business-management-systems'], [x.name]]} label={x.industry} title={x.name} lede={x.outcome} image={x.photo}>
        <div className="actions"><Cta href={demo}>Discuss a guided demo</Cta><Cta href={`${demo}&intent=proposal`} variant="text">Request a proposal</Cta></div>
        <p className="notice" style={{ marginTop: 18 }}>{property ? 'Bring a sample project listing and the steps you follow after a site visit.' : 'Bring a sample dealer request and explain how you approve a quotation.'}</p>
      </PageHero>
      <Section id="workflow" label={property ? "Property sales" : "Dealer fulfilment"} title={`From ${x.journey[0].stage.toLowerCase()} to ${x.journey.at(-1)!.stage.toLowerCase()}.`} intro={x.audience}>
        <ol className={property ? w.visits : w.orders} data-sequence="">
          {x.journey.map((j,i) => <li key={j.stage} data-reveal={property ? "step" : "row"}>
            <span className={w.number} aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
            <div><small>{j.who}</small><h3>{j.stage}</h3></div>
            <p>{j.detail}</p>
          </li>)}
        </ol>
        <h3 style={{ marginTop: 32 }}>{property ? 'Where property leads get lost' : 'What slows down a dealer order'}</h3>
        <ul className={s.chips}>{x.pains.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>
      <Section id="system" label="The system" title={property ? 'Keep the listing and the sales record aligned.' : 'Connect the catalogue to a confirmed order.'} intro={property ? 'Check the unit, buyer preferences and visit notes before the booking handover.' : 'Follow a product enquiry through price approval, availability checks and dispatch.'} tint>
        <ul className={s.cards}>{x.parts.map((p, i) => <li key={p.name}><span className={s.icon}><Icon name={['compass', 'record', 'people'][i]} /></span><h3>{p.name}</h3><Ticks items={p.items} /></li>)}</ul>
        <p className="note" style={{ marginTop: 16 }}>{x.check}</p>
      </Section>
      <Section id="detail" label={property ? "Property operations" : "Distribution operations"} title={property ? "Review each visit and booking." : "Check quotations and pending orders."}>
        <Disclosure title={property ? "From property campaigns to booking support" : "From product campaigns to delivery coordination"} open><dl className={s.defs}>{x.functions.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Disclosure>
        <Disclosure title={property ? "Agent activity, visit status and bookings" : "Dealer activity, order status and stock visibility"}><dl className={s.defs}>{x.reports.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Disclosure>
        <Disclosure title={property ? "How a site visit is approved" : "How a dealer quote is approved"}>
          <p>{property ? 'Ask the demo team to verify how proposed appointments reach an agent.' : 'Confirm whether a quote can be held for a stock or credit check.'}</p>
          <ol className={s.flow}>{(x.slug === 'real-estate' ?
            [['Trigger','A site visit is requested.'],['Action','Prepare a proposed appointment for the assigned agent.'],['Approval','The agent checks availability with the buyer before confirming.'],['Exception','The unit or time is unavailable. Ask the owner to offer alternatives.']] :
            [['Trigger','A dealer requests an order.'],['Action','Prepare a draft quotation from the requested items.'],['Approval','Check stock, pricing and credit terms before issuing the quote.'],['Exception','An item is unavailable. Hold the quote for a replacement decision.']]).map(([label, text]) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}</ol>
        </Disclosure>
        <Disclosure title={property ? "Prepare for a property demo" : "Prepare for a distribution demo"}><p>{x.intake}</p></Disclosure>
        <div className="actions"><Cta href="/solutions/business-management-systems#delivery" variant="text">Setup, pricing, migration and data access</Cta></div>
      </Section>
      <Band title={property ? "Walk through a buyer enquiry." : "Trace a dealer order."} text={property ? "Ask how your team can check a unit, schedule a visit and record the next decision." : "See where an order needs a stock check, approval or a handover to fulfilment."}><Cta href={demo}>Discuss a guided demo</Cta></Band>
    </>
  );
}
