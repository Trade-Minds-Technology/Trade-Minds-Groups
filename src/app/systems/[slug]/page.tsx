import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Band, Cta, Disclosure, PageHero, Section, Ticks } from '@/components/ui';
import { delivery, systemBySlug, systemFaq, systems } from '@/content/systems';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => systems.filter((x) => route(x.id)).map((x) => ({ slug: x.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const x = systemBySlug((await params).slug);
  return x ? { title: x.name, description: x.outcome } : {};
}

export default async function SystemPage({ params }: { params: Promise<{ slug: string }> }) {
  const x = systemBySlug((await params).slug);
  if (!x || !route(x.id)) notFound();
  const demo = `/contact?service=technologies&product=${x.slug}`;
  return (
    <>
      <PageHero crumbs={[['Business Management Systems', '/solutions/business-management-systems'], [x.name]]} label={x.industry} title={x.name} lede={x.outcome} image={x.photo}>
        <div className="actions"><Cta href={demo}>Book a guided demo</Cta><Cta href={`${demo}&intent=proposal`} variant="text">Request a proposal</Cta></div>
        <p className="notice" style={{ marginTop: 18 }}>Product screenshots and a self-service demo are not yet published. Module availability is confirmed for your requirement.</p>
      </PageHero>
      <Section id="workflow" label="Buyer workflow" title={`From ${x.journey[0].stage.toLowerCase()} to ${x.journey.at(-1)!.stage.toLowerCase()}.`} intro={x.audience}>
        <ol className={s.flow}>{x.journey.map((j) => <li key={j.stage} data-reveal><small>{j.who}</small><strong>{j.stage}</strong><span>{j.detail}</span></li>)}</ol>
        <h3 style={{ marginTop: 32 }}>Problems this addresses</h3>
        <ul className={s.chips}>{x.pains.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>
      <Section id="system" label="The system" title="Website, content and CRM working together." intro="The website brings enquiries in, the CMS keeps published information correct and the CRM carries each enquiry forward." tint>
        <ul className={s.cards}>{x.parts.map((p) => <li key={p.name}><h3>{p.name}</h3><Ticks items={p.items} /></li>)}</ul>
        <p className="note" style={{ marginTop: 16 }}>{x.check}</p>
      </Section>
      <Section id="detail" label="Detail" title="Functions, reports and delivery.">
        <Disclosure title="Marketing, sales, support and fulfilment" open><dl className={s.defs}>{x.functions.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Disclosure>
        <Disclosure title="People, process and business reports"><dl className={s.defs}>{x.reports.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Disclosure>
        <Disclosure title="Setup, automation, terms and demonstrations"><dl className={s.defs}>{delivery.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Disclosure>
        <Disclosure title="Automation and human approval">
          <p>Discuss this example during the demo. It is a proposed workflow and needs product verification.</p>
          <ol className={s.flow}>{(x.slug === 'real-estate' ?
            [['Trigger','A site visit is requested.'],['Action','Prepare a proposed appointment for the assigned agent.'],['Approval','The agent checks availability with the buyer before confirming.'],['Exception','The unit or time is unavailable. Ask the owner to offer alternatives.']] :
            [['Trigger','A dealer requests an order.'],['Action','Prepare a draft quotation from the requested items.'],['Approval','Check stock, pricing and credit terms before issuing the quote.'],['Exception','An item is unavailable. Hold the quote for a replacement decision.']]).map(([label, text]) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}</ol>
        </Disclosure>
        <Disclosure title="What we will ask you"><p>{x.intake}</p></Disclosure>
        {systemFaq.map(([q, a]) => <Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
      </Section>
      <Band title="See it against your own process." text="A guided demonstration uses sample data and your workflow."><Cta href={demo}>Book a guided demo</Cta></Band>
    </>
  );
}
