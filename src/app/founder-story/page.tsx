import type { Metadata } from 'next';
import { Band, Cta, PageHero, Section } from '@/components/ui';
import { gate } from '@/lib/gate';
import s from '@/components/pages.module.css';

export const metadata: Metadata = { title: 'Founder and our story', description: 'How sales mentoring led to five specialist divisions.' };

const chapters = [
  ['Sales Growth Mentoring', 'Building the right direction', 'The work began by helping owners understand their challenges, find growth opportunities, set strategy and work towards measurable outcomes.'],
  ['Brand Build', 'Visibility, credibility and demand', 'Owners needed more than marketing strategy. They needed identity, websites, catalogues, videos and digital marketing delivered.'],
  ['Recruit', 'Building the right team', 'As enquiries grew, owners struggled to find people who could turn them into customers.'],
  ['Skill Build', 'Turning people into performers', 'Hiring was only the start. Teams needed knowledge, confidence and consistent practice.'],
  ['Technologies', 'Systems that hold it together', 'Leads, follow-ups, performance and daily operations needed systems that gave owners clarity and control.'],
];

export default function FounderStory() {
  gate(3);
  return (
    <>
      <PageHero story crumbs={[['About', '/about'], ['Founder and our story']]} label="Sam · Founder and CEO" title="From mentoring to transformation." lede="Trade Minds began with one purpose: to help business owners grow sales, improve profit and realise what their business can do." />
      <Section id="origin" label="The gap" title="Good ideas were not enough.">
        <div className={s.two}>
          <div><p>Many owners valued the strategies, and those who put them into action grew. Sam was more concerned about the many who understood the advice but struggled to carry it out.</p><p>Those conversations pointed to six outcomes owners want: more customers, more revenue, better profit, stronger teams, efficient operations and less dependence on the owner.</p></div>
          <blockquote className={s.quote}>Business owners do not simply need better ideas. They need the right people, systems, skills and implementation support.</blockquote>
        </div>
      </Section>
      <Section id="chapters" label="How the divisions began" title="Each one answers a problem clients had." tint>
        <ol className={s.flow}>{chapters.map(([name, title, text]) => <li key={name} data-reveal><small>{name}</small><strong>{title}</strong><span>{text}</span></li>)}</ol>
      </Section>
      <Section label="Today" title="One group, so the owner does not have to connect the providers.">
        <p>The five divisions were not built to sell five services. Sustainable growth needs strategy, people, skills, systems and execution to work together.</p>
        <p className="note">A verified biography, portrait and video will be added once approved.</p>
      </Section>
      <Band title="Discuss where your business is now." text="Book a strategy conversation with the team."><Cta href="/contact?service=sales-growth-mentoring">Book a strategy session</Cta></Band>
    </>
  );
}
