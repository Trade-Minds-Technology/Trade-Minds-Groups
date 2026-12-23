import { Industries } from '@/components/Industries';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Cta, PageHero, Photo, Section, Disclosure } from '@/components/ui';
import { systems } from '@/content/systems';
import { gate } from '@/lib/gate';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'Business Management Systems', description: 'Industry workflows connecting website, content management and CRM.' };

export default function Catalogue() {
  gate(11);
  const named = systems.filter((x) => route(x.id));
  return (
    <>
      <PageHero image="operations" crumbs={[['Solutions'], ['Business Management Systems']]} label="Website · CMS · CRM" title="One connected system, shaped around your workflow." lede="We map how work moves through your business before recommending software.">
        <div className="actions"><Cta href="/contact?service=technologies">Request a guided demonstration</Cta></div>
      </PageHero>
      <Section id="systems" label="Systems" title={named.length ? 'Compare the workflows.' : 'Tell us the workflow you need.'}>
        {named.length > 0 && (
          <ul className={s.cards}>
            {named.map((x) => (
              <li key={x.slug}>
                <Photo name={x.photo} sizes="(max-width: 700px) 92vw, 560px" className={s.cardPhoto} />
                <p className="label" style={{ marginTop: 18 }}>{x.industry}</p><h3><Link href={`/systems/${x.slug}`}>{x.name}</Link></h3><p>{x.outcome}</p>
                <p className="note">{x.journey.map((j) => j.stage).join(' → ')}</p>
                <div className="actions"><Cta href={`/systems/${x.slug}`} variant="text">View the workflow</Cta><Cta href={`/contact?service=technologies&product=${x.slug}`} variant="quiet">Request a demo</Cta></div>
              </li>
            ))}
          </ul>
        )}
        <p className="note" style={{ marginTop: 18 }}>Modules and availability are confirmed with you before any proposal.</p>
        {named.length > 1 && <Disclosure title="Compare solutions by workflow">
          <p>Use this comparison to prepare for a guided demonstration. Confirm each module with the product team before relying on it.</p>
          <div className={s.table} role="region" aria-label="Product discovery questions" tabIndex={0}>
            <table><thead><tr><th scope="col">Area to check</th>{named.map(x => <th key={x.id} scope="col">{x.name}</th>)}</tr></thead>
              <tbody>{[...named[0].parts.map(p => p.name), ...named[0].functions.map(f => f[0]), ...named[0].reports.map(r => r[0]), 'Automation'].map((label, i) => <tr key={label+i}><th scope="row">{label}</th>{named.map(x => <td key={x.id}>{[...x.parts.map(part => part.items[0]), ...x.functions.map(f => f[1]), ...x.reports.map(r => r[1]), 'Confirm triggers, approvals and exceptions'][i]}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </Disclosure>}
      </Section>
      <Section id="industries" label="Industries we serve" title={<>Find your <em>industry solution.</em></>} tint>
        <Industries items={[
          { image: 'realestate', name: 'Real estate and property', title: 'From enquiry to booking', detail: 'Follow an enquiry from the listing through a site visit to the booking handover.', path: named.find(x => x.id === 12) ? '/systems/real-estate' : undefined },
          { image: 'trading', name: 'Trading and distribution', title: 'From enquiry to order handover', detail: 'Track the next step between a dealer enquiry, a quotation and an order handover.', path: named.find(x => x.id === 13) ? '/systems/trading-distribution' : undefined },
          { image: 'textiles', name: 'Textiles and apparel', title: 'From sample to repeat order', detail: 'Tell us how you handle enquiries, samples and repeat orders. We will discuss the fit before proposing a system.' }
        ]} />
      </Section>
      <Band title="Not sure what to automate?" text="Check the gaps in your workflow first."><Cta href="/insights#automation">Check automation readiness</Cta></Band>
    </>
  );
}
