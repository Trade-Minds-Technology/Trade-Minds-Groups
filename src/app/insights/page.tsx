import { DesignMotion } from '@/components/DesignMotion';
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
      <DesignMotion/>
      <PageHero image="resources" crumbs={[['Insights']]} label="Insights and resources" title="Business growth tools and templates." lede="Calculators and checklists for owners. See your results immediately without entering contact details." />
      <div id="library" className="wrap section">
        <h2 style={{marginBottom:'.7em'}}>Choose a <em>growth tool.</em></h2>
        <ToolLibrary />
        <Worksheets />
      </div>
      <Band title="Want the wider picture?" text="Review twelve areas of the business."><Cta href="/assessment">Start the self-review</Cta></Band>
    </>
  );
}
