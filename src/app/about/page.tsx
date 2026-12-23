import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Cta, Disclosure, PageHero, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { belief, outcomes, values } from '@/content/one';
import { divisions } from '@/content/divisions';
import { gate } from '@/lib/gate';
import { mode, route } from '@/lib/site';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'About', description: 'Why Trade Minds Groups exists, what it values and how its five divisions work together.' };

export default function About() {
  gate(2);
  return (
    <>
      <PageHero image="group" crumbs={[['About']]} label="About the group" title="Built to close the gap between advice and action." lede="Trade Minds Groups brings strategy, marketing, hiring, training and business systems together for small and medium-sized businesses.">
        <div className="actions"><Cta href="/solutions/trade-minds-one">See the connected programme</Cta><Cta href="/founder-story" variant="text">Read the founder story</Cta></div>
      </PageHero>
      <Section id="belief" label="Our founding belief" title="Any business can grow with the right foundations.">
        <blockquote className={s.quote}>{belief}</blockquote>
        <p style={{ marginTop: 20 }}>Rooted in Indian values and driven by a global vision, we work to make business expertise and technology accessible and affordable to entrepreneurs who want to grow.</p>
      </Section>
      <Section id="outcomes" label="Six outcomes" title="What owners are trying to achieve." tint>
        <ul className={s.cards}>{outcomes.map(([name, icon]) => <li key={name} data-reveal><span className={s.icon}><Icon name={icon} /></span><h3>{name}</h3></li>)}</ul>
      </Section>
      <Section id="track-record" label="Experience" title="What you can check before you decide." intro="Track-record figures will be published once they are documented. Meanwhile, judge the work by how it is run.">
        <Ticks columns items={['Diagnosis comes before recommendations', 'Every action has a named owner', 'Progress is reviewed every 7, 15 and 30 days', 'No revenue guarantee: we commit to deliverables, process and reviews']} />
      </Section>
      <Section id="divisions-overview" label="One group" title="Five divisions, one objective." tint>
        <ul className={s.cards}>{divisions.filter((d) => route(d.id)).map((d) => <li key={d.slug}><span className={s.icon}><Icon name={d.icon} /></span><h3><Link href={`/divisions/${d.slug}`}>{d.name}</Link></h3><p>{d.outcome}</p></li>)}</ul>
        {mode === 'review' && (
          <div style={{ marginTop: 32 }}>
            <Disclosure title="Proposed vision, mission and values (awaiting founder sign-off)">
              <p><strong>Vision.</strong> To become a globally trusted business transformation partner for small and medium-sized businesses.</p>
              <p><strong>Mission.</strong> To make international-quality growth solutions accessible and affordable through practical strategies, skilled people, intelligent technology and disciplined implementation.</p>
              <dl className={s.defs}>{values.map(([v, t]) => <div key={v}><dt>{v}</dt><dd>{t}</dd></div>)}</dl>
            </Disclosure>
          </div>
        )}
      </Section>
      <Band title="Start with the gap that costs you most." text="A short self-review helps you decide where to begin."><Cta href="/assessment">Start your growth journey</Cta></Band>
    </>
  );
}
