import type { Metadata } from 'next';
import { PageHero } from '@/components/ui';
import { Assessment } from '@/components/Assessment';
import { gate } from '@/lib/gate';

export const metadata: Metadata = { title: 'Business growth self-review', description: 'Twelve areas, one question each, and guidance without giving contact details.' };

export default function AssessmentPage() {
  gate(5);
  return (
    <>
      <PageHero image="reviewing" crumbs={[['Solutions'], ['Growth assessment']]} label="Business Growth Assessment" title="Discover what is holding your business back." lede="Twelve areas, one question each. About three minutes. Your answers stay in this browser tab." />
      <div id="assessment" className="wrap section" style={{ maxWidth: 820 }} data-reveal="form"><Assessment /></div>
    </>
  );
}
