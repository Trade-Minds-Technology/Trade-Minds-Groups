import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { PageHero } from '@/components/ui';
import { Assessment } from '@/components/Assessment';
import { gate } from '@/lib/gate';

export const metadata = pageMetadata('/assessment');

export default function AssessmentPage() {
  gate(5);
  return (
    <>
      <PageSchema path="/assessment" />
      <PageHero image="reviewing" crumbs={[['Solutions'], ['Growth assessment']]} label="Business Growth Assessment" title="Discover what is holding your business back." lede="Twelve areas, one question each. About three minutes. Your answers stay in this browser tab." />
      <div id="assessment" className="wrap section" style={{ maxWidth: 820 }} data-reveal="form"><Assessment /></div>
    </>
  );
}
