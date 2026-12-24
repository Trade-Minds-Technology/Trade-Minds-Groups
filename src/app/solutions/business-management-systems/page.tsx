import { DesignMotion } from '@/components/DesignMotion';
import { SystemsChapter } from '@/components/SystemsChapter';
import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { Band, Cta, PageHero, Section, Disclosure } from '@/components/ui';
import { systems, delivery, systemFaq } from '@/content/systems';
import { gate } from '@/lib/gate';
import { route } from '@/lib/site';
import s from '@/components/pages.module.css';

export const metadata = pageMetadata('/solutions/business-management-systems');

export default function Catalogue() {
  gate(11);
  const named = systems.filter((x) => route(x.id));
  return (
    <>
      <PageSchema path="/solutions/business-management-systems" />
      <DesignMotion/>
      <PageHero image="operations" crumbs={[['Solutions'], ['Business Management Systems']]} label="Website · CMS · CRM" title="One connected system, shaped around your workflow." lede="We map how work moves through your business before recommending software.">
        <div className="actions"><Cta href="/contact?service=technologies">Request a guided demonstration</Cta></div>
      </PageHero>
      <SystemsChapter>
        <p className="note" style={{ marginTop: 18 }}>Modules and availability are confirmed with you before any proposal.</p>
        {named.length > 1 && <Disclosure title="Compare solutions by workflow">
          <p>Use this comparison to prepare for a guided demonstration. Confirm each module with the product team before relying on it.</p>
          <div className={s.table} role="region" aria-label="Product discovery questions" tabIndex={0}>
            <table><thead><tr><th scope="col">Area to check</th>{named.map(x => <th key={x.id} scope="col">{x.name}</th>)}</tr></thead>
              <tbody>{[...named[0].parts.map(p => p.name), ...named[0].functions.map(f => f[0]), ...named[0].reports.map(r => r[0]), 'Automation'].map((label, i) => <tr key={label+i}><th scope="row">{label}</th>{named.map(x => <td key={x.id}>{[...x.parts.map(part => part.items[0]), ...x.functions.map(f => f[1]), ...x.reports.map(r => r[1]), 'Confirm triggers, approvals and exceptions'][i]}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </Disclosure>}
      </SystemsChapter>
      <Section id="industries" label="Software planning" title="What to agree before a rollout." intro="Show us how your team works today. We’ll check which modules fit your process before preparing a proposal." tint>
        <div id="delivery" className={s.two}>
          <div><h3>Implementation and pricing</h3>
            <dl className={s.defs}>{delivery.map(([name,detail])=><div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
          </div>
          <div><h3>Data and access</h3>
            {systemFaq.map(([q,a])=><Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
            <Disclosure title="Do you support textiles and apparel?"><p>Share how you manage sample approvals, orders and repeat buyers. We’ll check what fits before proposing a system.</p>
              <Cta href="/contact?service=technologies" variant="text">Discuss a textile workflow</Cta>
            </Disclosure>
          </div>
        </div>
      </Section>
      <Band title="Not sure what to automate?" text="Check the gaps in your workflow first."><Cta href="/insights#automation">Check automation readiness</Cta></Band>
    </>
  );
}
