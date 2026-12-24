import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { notFound } from 'next/navigation';
import { Band, Cta, Disclosure, PageHero, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { Pathway } from '@/components/Pathway';
import { paths } from '@/content/paths';
import { divisionBySlug, divisions } from '@/content/divisions';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';

import { Example } from './Example';
import { focus } from './focus';
import e from './example.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => divisions.filter((d) => route(d.id)).map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = divisionBySlug((await params).slug);
  return d && route(d.id) ? pageMetadata('/divisions/' + d.slug) : {};
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = divisionBySlug((await params).slug);
  const record = d && route(d.id);
  if (!d || !record) notFound();
  const copy = focus[d.slug];
  const contact = `/contact?service=${d.slug}`;
  const path = paths[d.slug];
  const labels: Record<string,[string,string,string,string]> = {
    'sales-growth-mentoring':['Try the funnel','Sales process','Sales playbook','Pipeline measures'],
    'brand-build':['Test a message','Brand strategy','Brand toolkit','Campaign performance'],
    recruit:['Try the checklist','Hiring plan','Hiring documents','Recruitment progress'],
    'skill-build':['Try a role play','Training design','Learning materials','Skills in practice'],
    technologies:['Try the workflow','System design','Systems and handover','Operational reporting'],
  };
  const [tryIt,method,output,measure]=labels[d.slug];
  return (
    <>
      <PageSchema path={'/divisions/' + d.slug} />
      {/* 01 */}
      <PageHero crumbs={[['Our Divisions', '/#divisions'], [d.name]]} label={`Trade Minds ${d.name}`} title={d.headline} lede={copy.intro} image={d.photo ?? undefined}>
        <div className="actions"><Cta href={contact}>{record.ctaLabel}</Cta><a className="link" href="#try-it">{tryIt}<Icon name="drop" /></a></div>
      </PageHero>
      <Pathway model={path} variant={d.slug} engagement={d.engagement} />
      {/* 02–03 */}
      <Section id="problems" label={copy.work} title={copy.problem}>
        <div className={e.layout}>
          <div>
            <Ticks plain items={d.problems} />
            <p className={e.impact}>{d.consequence}</p>
            <Disclosure title={copy.cause} icon="compass"><p>{d.rootCause}</p></Disclosure>
          </div>
          <div id="try-it"><span id="try-example" aria-hidden="true"/><Example slug={d.slug} /><p className={e.note}>{path.note}</p></div>
        </div>
      </Section>
      <Section id="deliverables" label={method} title={copy.scope} tint>
        <div className={e.scope} data-service={d.slug}>
          <div data-reveal="step"><h3><Icon name={d.icon}/>{output}</h3><Ticks items={d.deliverables}/></div>
          <div data-reveal="step"><h3><Icon name="trend"/>{measure}</h3><Ticks items={d.measures}/></div>
        </div>
        <div className={e.method} id="service-plan">
          <h3 data-reveal="heading">{d.framework.name}</h3>
          <ol className={s.flow} data-sequence="">{d.framework.steps.map(x=>
            <li key={x.name} data-reveal><strong>{x.name}</strong><span>{x.detail}</span></li>)}
          </ol>
          <Disclosure icon="grid" title={d.name+' services'}><Ticks columns items={d.capabilities}/></Disclosure>
          {(d.slug==='brand-build'||d.slug==='technologies') &&
            <Disclosure icon="steps" title={d.slug==='brand-build'?'Campaign milestones':'Implementation milestones'}>
              <ol className={s.flow}>{d.engagement.map(x=><li key={x.name}><strong>{x.name}</strong><span>{x.detail}</span></li>)}</ol>
            </Disclosure>}
        </div>
      </Section>
      <div id="fit" className={'wrap '+e.consult}>
        <div data-reveal="heading">
          <p className="label">Who it’s for</p>
          <h2>{copy.fit}</h2><p>{d.fit}</p>
          <p className={e.prompt}><Icon name="compass" />{d.proof}</p>
        </div>
        <section id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title" data-reveal="heading">{copy.questions}</h2>
          {d.faq.map(([q,a])=><Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
          <Disclosure icon="nodes" title={'How '+d.name+' works with other teams'}><p>{d.coordination}</p></Disclosure>
        </section>
      </div>
      {/* 13 */}
      <Band title={record.tagline!} text={copy.ask}><Cta href={contact}>{record.ctaLabel}</Cta><Cta href={d.tool.href} variant="quiet">{d.tool.label}</Cta></Band>
    </>
  );
}
