import type { Metadata } from 'next';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { PageHero, Cta } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { ContactForm } from '@/components/ContactForm';
import { gate } from '@/lib/gate';
import { directions, office, officeAddress } from '@/content/company';
import s from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Trade Minds Groups in Coimbatore',
  description: 'Call Trade Minds Groups on ' + office.phone + ' for help with sales, marketing, recruitment, training, business systems or Trade Minds ONE.',
};

export default async function Contact() {
  gate(20);
  if (process.env.GITHUB_PAGES !== 'true') await connection();
  const connected = process.env.GITHUB_PAGES !== 'true' && (!!process.env.CRM_ENDPOINT || ['accept','fail'].includes(process.env.CRM_FIXTURE ?? ''));
  const profile = {
    '@context':'https://schema.org', '@type':'Organization', name:office.name, url:office.url,
    telephone:office.tel.slice(4), address:{ '@type':'PostalAddress', streetAddress:office.street + ', ' + office.area,
      addressLocality:office.city, addressRegion:office.region, postalCode:office.postcode, addressCountry:'IN' },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(profile)}} />
    <PageHero image="contact" crumbs={[['Contact']]} label="Contact Trade Minds Groups"
      title={<>Let’s talk about <em>your business.</em></>}
      lede="Call our Coimbatore team to discuss a challenge, choose a division or find out how Trade Minds ONE works.">
      <div className="actions">
        <a className="btn" href={office.tel}><Icon name="phone" />{office.phone}</a>
        <a className="link" href="#enquiry">{connected ? 'Send an enquiry' : 'Prepare an enquiry'}<Icon name="drop"/></a>
      </div>
    </PageHero>
    <div className={'wrap section '+s.layout}>
      <aside className={s.details} aria-label="Office and careers" data-reveal="office">
        <p className="label">Office</p>
        <h2>Visit us in <em>{office.city}.</em></h2>
        <address>{officeAddress}</address>
        <a className="link" href={directions} target="_blank" rel="noopener noreferrer"><Icon name="pin"/>Get directions on Google Maps<Icon name="diagonal" size={18}/></a>
        <div className={s.links}>
          <a href={office.tel}>{office.phone}</a>
          <a href={office.url}>{office.domain}<Icon name="diagonal" size={16}/></a>
        </div>
        <div className={s.careers}><h3>Want to join us?</h3><Cta href="/careers" variant="text">Explore careers</Cta></div>
      </aside>
      <section id="enquiry" aria-labelledby="enquiry-title" data-reveal="form">
        <p className="label">Business enquiries</p>
        <h2 id="enquiry-title">{connected ? 'Tell us what you need.' : 'Plan your conversation.'}</h2>
        <p>{connected ? 'Choose a service to reach the right team.' : 'Choose a service and download your notes for the call. Your answers stay in this browser. This form does not send an enquiry.'}</p>
        <Suspense fallback={<p>Loading the form…</p>}><ContactForm connected={connected}/></Suspense>
      </section>
    </div>
  </>;
}
