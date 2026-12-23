import homeSections from '../../../content/home-sections.json';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import inventory from '@content/site-map.json';
import { coverage } from '@/content/master-review';
import { ReviewDesk } from '@/components/ReviewDesk';
import { PageHero, Section, Ticks, Disclosure } from '@/components/ui';
import { cases, publishable } from '@/content/cases';
import { assessment } from '@/content/tools';
import { isVisible } from '@/lib/repository';
import { mode, repository } from '@/lib/site';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'Review status' };

/** Private: content status, draft previews and outstanding approvals. Absent in public mode. */
export default function Review() {
  if (mode !== 'review') notFound();
  return (
    <>
      <PageHero crumbs={[['Review status']]} label="Private · for CEO review" title="What is ready and what needs approval." lede="Public mode hides every item that is not ready, and this page." />
      <nav className={s.toc} aria-label="Review sections"><ul className="wrap">{[['master','Master V2'],['topics','20 topics'],['routes','21 records'],['products','Product drafts'],['drafts','Case review'],['operations','CMS and CRM'],['approvals','Approvals']].map(([id,name])=><li key={id}><a href={'#'+id}>{name}</a></li>)}</ul></nav>
      <Section id="master" label="Architecture Master V2" title="Find each requirement." intro="All 43 document pages are mapped below. Each entry identifies the work or review needed. A mapped requirement can still be awaiting approval.">
        <div className={s.table} tabIndex={0} role="region" aria-label="Architecture Master coverage">
        <table><thead><tr><th scope="col">PDF</th><th scope="col">Open</th><th scope="col">Coverage and limits</th></tr></thead>
          <tbody>{coverage.map(([first,last,name,href,note])=><tr key={first}><th scope="row">{first}{first!==last && '–'+last}</th><td><Link href={href}>{name}</Link></td><td>{note}</td></tr>)}</tbody>
        </table></div>
      </Section>
      <Section id="topics" title="Where the 20 master topics live." tint>
        <ol className={s.cards}>{inventory.sectionDestinations.map(item => {
          const record = repository.byId(item.pageId)!;
          return <li key={item.section}><small>Topic {item.section} · PDF {item.masterPage}</small><h3><Link href={record.path + (item.fragment ? '#' + item.fragment : '')}>{item.name}</Link></h3><p>{record.title}</p>{homeSections.order.includes(inventory.homepage[item.section-1].id) && record.path!=='/' && <Link className="link" href={'/#'+inventory.homepage[item.section-1].id}>View on homepage</Link>}</li>;
        })}</ol>
      </Section>
      <Section id="routes" title="Content records">
        <div className={s.table} tabIndex={0} role="region" aria-label="Content record table">
          <table><thead><tr><th scope="col">Record</th><th scope="col">Status</th><th scope="col">In public mode</th></tr></thead>
            <tbody>{repository.allRecords.map((r) => <tr key={r.id}><th scope="row">{r.path ? <Link href={r.path}>{r.title}</Link> : `Product slot ${r.id - 11} (unnamed)`}</th><td>{r.stage}</td><td>{isVisible(r, 'public') ? 'Shown' : 'Hidden'}</td></tr>)}</tbody></table>
        </div>
      </Section>
      <Section id="products" label="Private product verification" title="Four draft product records." intro="These records have no public URL. Proposed scope and draft text are saved only in this browser. The product owner and founder must verify each release.">
        <ReviewDesk />
      </Section>
      <Section id="drafts" title="Evidence awaiting verification" tint intro="Private. These are draft figures from Design 05. Check the dates, source records and counting method before sign-off.">
        <Disclosure title="Experience and credibility figures">
          <Ticks plain items={['20+ years of practical experience','15,000+ sales professionals trained','150+ businesses supported','100+ SME and MSME owners coached']} />
          <p>The homepage uses the programme structure until the founder verifies these figures.</p>
        </Disclosure>
        <h3>Case record awaiting written permission</h3>
        {cases.filter((c) => !publishable(c)).map((c) => <div key={c.id} className={s.two}><div><h3>{c.industry}</h3><p>{c.period}</p><h4>Before</h4><Ticks plain items={c.before} /></div><div><h4>Work</h4><Ticks items={c.work} /><h4 style={{ marginTop: 18 }}>Reported after</h4><Ticks items={c.after} /></div></div>)}
      </Section>
      <Section id="operations" title="Editorial and lead operations." intro="These are the handover requirements. No live vendor is connected to the private preview.">
        <Disclosure title="Editorial approval and CMS roles" open>
          <p>Editors prepare the record and supporting assets. A reviewer checks sources, accessibility and links. Product owners validate modules. Founder approval is required for brand and business claims. Administrators manage roles and release settings.</p>
          <p>The local repository controls routes, drafts and page visibility. Shared editorial access, permissions, audit history, scheduled publishing, redirects and hosting backups need a production system.</p>
        </Disclosure>
        <Disclosure title="Enquiry routing and CRM workflow">
          <p>Enquiries include an assigned service queue, consent version and time, source, tool version where relevant, campaign fields and contact preferences. An unavailable integration keeps the form recoverable. An accepted reference requires a successful server response.</p>
          <ol className={s.flow}>{['New', 'Assigned', 'Contacted', 'Qualified', 'Meeting or demo', 'Assessment or proposal', 'Won, lost or nurture'].map(item => <li key={item}><strong>{item}</strong></li>)}</ol>
          <p>Before launch, assign owners, next actions, due dates, escalation rules and notifications. Confirm marketing opt-out handling and role-restricted source, response-time and conversion reporting.</p>
        </Disclosure>
        <Disclosure title="Assessment approval and editorial evidence">
          <p>Version {assessment.version}. The proposed calculation subtracts 12 from the total of twelve responses rated 1–5, then divides by 48 and multiplies by 100. A visitor sees a self-review without a numeric grade. Approval is needed before scoring or sending reports.</p>
          <p>Published resources require an author, category, dated references and a related action. Staff portraits, product walkthroughs, before-and-after examples and testimonials need documented permission.</p>
        </Disclosure>
      </Section>
      <Section id="approvals" title="Approvals needed">
        <Ticks columns plain items={['Founder sign-off on copy, vision, mission and values', 'Founder biography, portrait and video', 'Track-record figures with evidence', 'Case-study evidence and client permission', `Assessment rubric ${assessment.version} (no score is shown until approved)`, 'Names and readiness of products 3–6', 'Module lists and screenshots for the two named systems', 'Email, social channels and domain hosting', 'Privacy notice, terms and consent wording', 'CRM endpoint, owners and response times', 'Released photography to replace stock']} />
      </Section>
    </>
  );
}
