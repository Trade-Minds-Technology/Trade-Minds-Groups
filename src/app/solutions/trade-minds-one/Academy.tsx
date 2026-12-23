import { TrackRecord } from './Explorers';
import { Artwork, Photos } from './Inline';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { mode } from '@/lib/site';
import s from './direct.module.css';

const story = [
  ['Before Trade Minds ONE', [
    'The business had 35 employees.',
    'Most work and reporting were handled manually.',
    'There was no structured marketing system.',
    'Lead flow was weak and inconsistent.',
    'Employees were not reporting clearly.',
    'The owner had poor visibility over leads, follow-ups and team activity.',
  ]],
  ['What we implemented', [
    'Diagnosed the marketing, sales, people and process gaps.',
    'Built the marketing foundation and lead-generation structure.',
    'Defined the sales funnel, responsibilities and follow-up process.',
    'Implemented CRM, dashboards and automation around the team’s work.',
    'Trained the team and introduced regular performance reviews.',
  ]],
  ['After six months', [
    'Core marketing and sales processes were automated.',
    'Leads and follow-ups became visible in one system.',
    'Team reporting became structured and reviewable.',
    'The owner gained clear visibility over marketing and sales activity.',
    'A repeatable and more predictable marketing and sales system was established.',
  ]],
] as const;

const indicators=[
  ['Business experience','20+ years of practical field experience'],
  ['Sales professionals trained','15,000+'],
  ['Businesses supported','150+'],
  ['SME and MSME owners coached','100+'],
  ['Core expertise','Sales, marketing, recruitment, team building, CRM and business systems'],
];

export function CaseStory(){
  if(mode!=='review') return <p>The approach brings marketing, sales, training and CRM workflows together with regular performance reviews.</p>;
  return <article className={s.case} data-academy="case">
    <p className={s.notice}>Private review · Academy case study, pending evidence and permission. Client identity is withheld to protect confidentiality.</p>
    <h3>From manual confusion to a predictable marketing and sales system</h3>
    <div className={s.split}>
      <div className={s.story}>{story.map(([title,points])=><div key={title}><h4>{title}</h4><ul>{points.map(point=><li key={point}>{point}</li>)}</ul></div>)}</div>
      <Photos items={[[ 'plant','Industrial plant pictured in the Academy catalogue']]}/>
    </div>
    <p className={s.takeaway}><strong>The lesson</strong> Technology worked because we first understood the people and process, then built the system and trained the team.</p>
    
  </article>;
}

export function Experience(){
  return <article className={s.case} data-academy="leadership">
    <h3>Why business owners can trust the direction</h3>
    <h4>Sam · CEO, Business Coach and Sales Growth Specialist</h4>
    <p>Trade Minds ONE is led by field experience in sales, marketing, recruitment, team building and business implementation for Indian SMEs and MSMEs.</p>
    {mode==='review'&&<>
      <p className={s.notice}>Private review · These are the experience indicators reported by Trade Minds Academy. The figures await verification.</p>
      <TrackRecord items={indicators}/>
    </>}
    <p className={s.takeaway}><strong>Field implementation</strong> The approach is built from field implementation, owner conversations, team challenges and measurable business reviews.</p>
    <div className="actions"><Link className="link" href="/founder-story">Read the founder story <Icon name="arrow"/></Link>
      </div>
  </article>;
}

export function AcademyContact(){
  if(mode!=='review') return null;
  return <section className={s.contact} id="academy" data-academy="contact" aria-labelledby="academy-heading">
    <div>
      <Artwork name="academy" alt="Trade Minds Academy · Scale your business faster"/>
      <h3 id="academy-heading">Trade Minds ONE</h3>
      <p>From stuck to scalable · Tamil Nadu, India</p>
      <address>+91 81221 76424<br/>www.trademindsacademy.in<br/>No. 40, Periyar Nagar East, Masakalipalayam, Coimbatore - 641015</address>
      <small>Private review · Academy contact details and QR code await confirmation.</small>
    </div>
    <figure><Artwork name="website" alt="Website QR code supplied by Trade Minds Academy"/><figcaption>Scan website</figcaption></figure>
  </section>;
}
