import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { Band, Cta, PageHero, Section, Ticks } from '@/components/ui';
import { cases, publishable } from '@/content/cases';
import { gate } from '@/lib/gate';
import s from '@/components/pages.module.css';

export const metadata = pageMetadata('/case-studies');

export default function CaseStudies() {
  gate(18);
  const approved = cases.filter(publishable);
  return (
    <>
      <PageSchema path="/case-studies" />
      <PageHero image="evidence" crumbs={[['How we measure results']]} label="Evidence first" title="How we measure results." lede="We publish a story only with the client’s permission and evidence for what changed." />
      <Section id="method" label="What a story shows" title="Before, work done and after.">
        <ol className={s.flow} data-sequence="">
          <li><strong>Before</strong><span>The starting baseline, the goal and how each measure is defined.</span></li>
          <li><strong>Intervention</strong><span>The diagnosis, the services used and the timeline.</span></li>
          <li><strong>After</strong><span>Measured changes, supporting evidence and the client’s permission.</span></li>
        </ol>
      </Section>
      <Section id="stories" label="Evidence checklist" title="Could another person verify the result?" tint>
        <dl className={s.defs}>
          <div><dt>Definition</dt><dd>For response time, start at the first recorded enquiry and stop at the first reply from a person.</dd></div>
          <div><dt>Comparison</dt><dd>Use the same enquiry sources and comparable periods. Identify changes in staffing, lead volume and seasonality.</dd></div>
          <div><dt>Record</dt><dd>Check the CRM timestamps against the original messages. Report missing records and exclusions.</dd></div>
          <div><dt>Permission</dt><dd>Ask the client to approve the wording, figures and any details that could identify the business.</dd></div>
        </dl>
        <Cta href="/#stories" variant="text">See how we report progress</Cta>
      </Section>
      {approved.length > 0 && <Section id="approved-stories" label="Stories" title="Approved client stories." tint>
        <ul className={s.cards}>{approved.map((c) => <li key={c.id}><h3>{c.industry}</h3><p>{c.period}</p><h4>Before</h4><Ticks plain items={c.before} /><h4>Work</h4><Ticks items={c.work} /><h4>After</h4><Ticks items={c.after} /></li>)}</ul>
      </Section>}
      <Band title="Discuss your business challenges." text="Start with the problem in front of you."><Cta href="/contact?service=trade-minds-one">Talk through your challenge</Cta></Band>
    </>
  );
}
