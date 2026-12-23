import type { Metadata } from 'next';
import { Band, Cta, PageHero, Section, Ticks } from '@/components/ui';
import { cases, publishable } from '@/content/cases';
import { gate } from '@/lib/gate';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'Success stories', description: 'How client results are measured and published.' };

export default function CaseStudies() {
  gate(18);
  const approved = cases.filter(publishable);
  return (
    <>
      <PageHero image="evidence" crumbs={[['Success Stories']]} label="Evidence first" title="Real businesses, structured change." lede="We publish a story only with the client’s permission and evidence for what changed." />
      <Section id="method" label="What a story shows" title="Before, work done and after.">
        <ol className={s.flow}>
          <li><strong>Before</strong><span>The starting baseline, the goal and how each measure is defined.</span></li>
          <li><strong>Intervention</strong><span>The diagnosis, the services used and the timeline.</span></li>
          <li><strong>After</strong><span>Measured changes, supporting evidence and the client’s permission.</span></li>
        </ol>
      </Section>
      <Section id="stories" label="Stories" title={approved.length ? 'Approved client stories.' : 'No stories are published yet.'} tint>
        {approved.length ? (
          <ul className={s.cards}>{approved.map((c) => <li key={c.id}><h3>{c.industry}</h3><p>{c.period}</p><h4>Before</h4><Ticks plain items={c.before} /><h4>Work</h4><Ticks items={c.work} /><h4>After</h4><Ticks items={c.after} /></li>)}</ul>
        ) : <p>Ask us about an example close to your situation. We will say what can be shared and what cannot. Results are specific to each client and are never guaranteed.</p>}
      </Section>
      <Band title="Discuss your business challenges." text="Start with the problem in front of you."><Cta href="/contact?service=trade-minds-one">Discuss an example</Cta></Band>
    </>
  );
}
