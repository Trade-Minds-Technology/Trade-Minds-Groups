import type { Metadata } from 'next';
import { gate } from '@/lib/gate';
import { Band, Cta, PageHero, Section } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { office } from '@/content/company';
import { divisions } from '@/content/divisions';
import { CareerTeams } from './CareerTeams';

export const metadata: Metadata = {
  title:'Careers at Trade Minds Groups',
  description:'Explore the work of our five specialist teams and contact Trade Minds Groups in Coimbatore about career opportunities.',
};

export default function Careers() {
  gate(21);
  return <>
    <PageHero image="desk" crumbs={[[ 'Careers' ]]} label="Careers at Trade Minds Groups"
      title={<>Help businesses <em>grow.</em></>}
      lede="From coaching sales teams to building software, our five divisions help business owners solve everyday problems. Find where your skills fit.">
      <div className="actions">
        <a className="btn" href="#teams">Explore the teams<Icon name="drop"/></a>
        <a className="link" href="#opportunities">Current openings<Icon name="arrow"/></a>
      </div>
    </PageHero>
    <Section id="teams" label="Our five divisions" title={<>Where could you <em>contribute?</em></>}>
      <CareerTeams teams={divisions.map(({slug, name, icon, photo})=>({slug,name,icon,photo}))}/>
    </Section>
    <Section id="opportunities" label="Current openings" title="Ask about opportunities in Coimbatore." tint
      intro="There are no open positions listed here at present. Call the team to check availability and ask how to apply.">
      <div className="dark openings">
        <p>Tell us which team interests you, what you worked on and what changed as a result. Please leave out confidential client information.</p>
        <div className="actions"><a className="btn" href={office.tel}><Icon name="phone"/>Call {office.phone}</a><Cta href="/contact" variant="text">Office details</Cta></div>
      </div>
    </Section>
    <Band title="Hiring for your business?" text="Our Recruit division helps employers define roles, screen candidates and plan onboarding.">
      <Cta variant="white" href="/divisions/recruit">Explore Recruit</Cta>
    </Band>
  </>;
}
