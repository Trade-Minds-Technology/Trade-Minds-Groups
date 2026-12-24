import { Connection, Founder } from '@/components/DesignChapters';
import { DesignMotion } from '@/components/DesignMotion';
import { FounderSignature } from '@/components/FounderSignature';
import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { Band, Cta, PageHero, Section } from '@/components/ui';
import { gate } from '@/lib/gate';
import s from '@/components/pages.module.css';

export const metadata = pageMetadata('/founder-story');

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
      <PageSchema path="/founder-story" />
      <DesignMotion/>
      <PageHero story crumbs={[['About', '/about'], ['Founder and our story']]} label={<FounderSignature variant="pill" role="Founder and CEO" />} title="From mentoring to transformation." lede="Trade Minds began with one purpose: to help business owners grow sales, improve profit and realise what their business can do." />
      <div id="origin"><Founder/></div>
      <Section id="chapters" label="How the divisions began" title="Each one answers a problem clients had." tint>
        <ol className={s.flow} data-sequence="">{chapters.map(([name, title, text]) => <li key={name} data-reveal><small>{name}</small><strong>{title}</strong><span>{text}</span></li>)}</ol>
      </Section>
      <Connection/>
      <Band title="Discuss where your business is now." text="Book a strategy conversation with the team."><Cta href="/contact?service=sales-growth-mentoring">Book a strategy session</Cta></Band>
    </>
  );
}
