import { DesignMotion } from '@/components/DesignMotion';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Cta, Disclosure, PageHero, Section } from '@/components/ui';
import { Icon } from '@/components/Icon';
import a from './about.module.css';
import { Outcomes } from '@/components/DesignChapters';
import { values } from '@/content/one';
import { gate } from '@/lib/gate';
import { mode } from '@/lib/site';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'About', description: 'Why Trade Minds Groups exists, what it values and how its five divisions work together.' };

export default function About() {
  gate(2);
  return (
    <>
      <DesignMotion/>
      <PageHero image="group" crumbs={[['About']]} label="About the group" title="Built to close the gap between advice and action." lede="Trade Minds Groups brings strategy, marketing, hiring, training and business systems together for small and medium-sized businesses.">
        <div className="actions"><Cta href="/solutions/trade-minds-one">See the connected programme</Cta><Cta href="/founder-story" variant="text">Read the founder story</Cta></div>
      </PageHero>
      <section id="belief" data-chapter="" aria-labelledby="belief-title" className="section tint">
        <div className={'wrap ' + a.approach}>
          <div data-reveal="heading">
            <p className="label">Our approach</p>
            <h2 id="belief-title">Who owns the <em>next step?</em></h2>
            <p className="lede">A business owner should be able to follow a sale from the first enquiry to delivery. We start by finding where that handover breaks down and agreeing who will fix it.</p>
            <Link className="link" href="/#belief">Read our founding belief <Icon name="arrow" size={18}/></Link>
          </div>
          <figure className={a.handover} data-reveal="example">
            <figcaption>Example · following a sale</figcaption>
            <ol>
              <li><Icon name="phone"/><b>Enquiry</b><span>Who replies?</span></li>
              <li><Icon name="list"/><b>Order</b><span>Who confirms?</span></li>
              <li><Icon name="check"/><b>Delivery</b><span>Who checks?</span></li>
            </ol>
          </figure>
        </div>
      </section>
      <Outcomes/>
      <Section id="track-record" label="Experience" title="What you can check before you decide." intro="Before you start, ask how decisions will be made, who will act and when progress will be reviewed.">
        <ul className={s.cards}>{[['target', 'Diagnosis comes before recommendations'], ['person', 'Every action has a named owner'], ['loop', 'Progress is reviewed every 7, 15 and 30 days'], ['list', 'Agree on deliverables, measures and review dates before implementation']].map(([icon, text]) =>
          <li key={text}><span className={s.icon}><Icon name={icon} /></span><strong>{text}</strong></li>)}</ul>
      </Section>
      <Section id="divisions-overview" label="One group" title="Five divisions, one objective." tint>
        <ol className={s.flow} data-sequence="">
          <li><strong>Define the buyer</strong><span>Sales Growth Mentoring identifies the buying decision. Brand Build turns it into a message the buyer recognises.</span></li>
          <li><strong>Prepare the team</strong><span>Recruit clarifies the role. Skill Build gives the team a customer conversation to practise.</span></li>
          <li><strong>Follow the handover</strong><span>Technologies connects the enquiry to its owner, next action and follow-up date.</span></li>
        </ol>
        <Link className="link" href="/#divisions">Explore the specialist divisions</Link>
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
