import type { Metadata } from 'next';
import { Band, Cta, PageHero } from '@/components/ui';
import { Worksheets } from '@/components/Resources';
import { ToolLibrary } from '@/components/Tools';
import { gate } from '@/lib/gate';

export const metadata: Metadata = { title: 'Insights and growth tools', description: 'Free calculators and checklists for business owners. No contact details needed.' };

export default function Insights() {
  gate(19);
  return (
    <>
      <PageHero image="resources" crumbs={[['Insights']]} label="Insights and resources" title="Tools that give you an answer first." lede="Calculators and checklists for owners. Results appear immediately; contact details are never required." />
      <div id="library" className="wrap section"><ToolLibrary /><Worksheets /><p className="note" style={{ marginTop: 22 }}>Articles will appear here with an author, date and references once approved.</p></div>
      <Band title="Want the wider picture?" text="Review twelve areas of the business."><Cta href="/assessment">Start the self-review</Cta></Band>
    </>
  );
}
