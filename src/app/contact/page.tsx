import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/ui';
import { ContactForm } from '@/components/ContactForm';
import { gate } from '@/lib/gate';

export const metadata: Metadata = { title: 'Contact and enquiries', description: 'Choose a service and answer only what applies.' };

export default function Contact() {
  gate(20);
  return (
    <>
      <PageHero image="contact" crumbs={[['Contact']]} label="Contact and enquiries" title="How can we help your business?" lede="Choose a service. We ask only what applies to it." />
      <div id="enquiry" className="wrap section" style={{ maxWidth: 860 }} data-reveal>
        <Suspense fallback={<p>Loading the form…</p>}><ContactForm key="contact" /></Suspense>
        <p className="note" style={{ marginTop: 18 }}>Business email, phone and address will be listed once they are confirmed.</p>
      </div>
    </>
  );
}
