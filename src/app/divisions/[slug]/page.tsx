import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Band, Cta, Disclosure, PageHero, Section, Ticks } from '@/components/ui';
import { Pathway } from '@/components/Pathway';
import { paths } from '@/content/paths';
import { divisionBySlug, divisions } from '@/content/divisions';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => divisions.filter((d) => route(d.id)).map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = divisionBySlug((await params).slug);
  return d ? { title: d.name, description: `${d.headline} ${d.outcome}` } : {};
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = divisionBySlug((await params).slug);
  const record = d && route(d.id);
  if (!d || !record) notFound();
  const contact = `/contact?service=${d.slug}`;
  return (
    <>
      {/* 01 */}
      <PageHero crumbs={[['Our Divisions', '/#divisions'], [d.name]]} label={`Trade Minds ${d.name} · ${record.tagline}`} title={d.headline} lede={d.outcome} image={d.photo ?? undefined}>
        <div className="actions"><Cta href={contact}>{record.ctaLabel}</Cta><a className="link" href="#framework">See how it works</a></div>
      </PageHero>
      {/* 02–03 */}
      <Section id="problems" label="The problem" title="What tends to be going wrong.">
        <div className={s.two}>
          <Ticks plain items={d.problems} />
          <div><h3>What it costs</h3><p>{d.consequence}</p><h3 style={{ marginTop: 20 }}>Why it persists</h3><p>{d.rootCause}</p></div>
        </div>
      </Section>
      {/* 04–06 */}
      <Section id="framework" label="Services and method" title={d.framework.name} tint>
        <Disclosure title="Service capabilities" open><Ticks columns items={d.capabilities} /></Disclosure>
        <ol className={s.flow}>{d.framework.steps.map((x) => <li key={x.name} data-reveal><strong>{x.name}</strong><span>{x.detail}</span></li>)}</ol>
        <Pathway model={paths[d.slug]} />
        <div style={{ marginTop: 28 }}>
          <Disclosure title="Engagement steps and milestones"><ol className={s.flow}>{d.engagement.map((x) => <li key={x.name}><strong>{x.name}</strong><span>{x.detail}</span></li>)}</ol></Disclosure>
        </div>
      </Section>
      {/* 07–08 */}
      <Section id="deliverables" label="Scope" title="What you receive and how it is measured.">
        <div className={s.two}><div><h3>Deliverables</h3><Ticks items={d.deliverables} /></div><div><h3>Measures</h3><Ticks items={d.measures} /></div></div>
      </Section>
      {/* 09–11 */}
      <Section id="fit" label="Fit" title="Where it works best." tint>
        <dl className={s.defs}><div><dt>Working across divisions</dt><dd>{d.coordination}</dd></div><div><dt>Who it is for</dt><dd>{d.fit}</dd></div><div><dt>Evidence</dt><dd>{d.proof}</dd></div></dl>
      </Section>
      {/* 12 */}
      <Section id="faq" label="Questions" title="Scope, time, cost and limits.">
        {d.faq.map(([q, a]) => <Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
      </Section>
      {/* 13 */}
      <Band title={record.tagline!} text="Tell us where you are now. We ask only what this service needs."><Cta href={contact}>{record.ctaLabel}</Cta><Cta href={d.tool.href} variant="quiet">{d.tool.label}</Cta></Band>
    </>
  );
}
