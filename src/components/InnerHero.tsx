import { Icon } from './Icon';
import { photo, type PhotoName } from '@/content/photos';
import { assetPath } from '@/lib/site';
import s from './ui.module.css';

const scenes: Partial<Record<PhotoName, [string, string, string]>> = {
  group: ['outcomes', 'Our purpose', 'Six outcomes'],
  strategy: ['capacities', 'One strategy', 'Five capacities'],
  reviewing: ['assessment', 'Self-review', '12 questions'],
  operations: ['systems', 'Business systems', 'Explore workflows'],
  evidence: ['method', 'Our approach', 'Review evidence'],
  resources: ['library', 'Free resources', 'Growth tools'],
  desk: ['teams', 'Careers', 'Explore five teams'],
  contact: ['enquiry', 'Your next step', 'Plan an enquiry'],
  mentoring: ['framework', 'Sales growth', 'Eight stages'],
  hands: ['framework', 'Market authority', 'Six stages'],
  interview: ['framework', 'Recruitment', 'Hiring process'],
  owner: ['framework', 'Skills in practice', 'Three levels'],
  analytics: ['framework', 'Business systems', 'How they connect'],
  realestate: ['workflow', 'Buyer journey', 'Visit to booking'],
  trading: ['workflow', 'Dealer journey', 'Quote to order'],
};

// The photograph stays in a stable frame. The orbit and indicator move independently.
const accents: Partial<Record<PhotoName,string>> = {
  group:'compass', strategy:'nodes', reviewing:'list', operations:'grid',
  evidence:'trend', resources:'pie', desk:'people', contact:'phone',
  mentoring:'target', hands:'megaphone', interview:'people', owner:'cap',
  analytics:'chip', realestate:'key', trading:'layers',
};

export function InnerHero({ image }: { image?: PhotoName }) {
  const [anchor, topic, link] = image ? scenes[image]! : ['chapters', 'Our story', 'Five chapters'];
  const file = image ? photo(image) : null;
  return <div className={s.scene} data-scene={image ?? 'story'}>
    <svg viewBox="0 0 600 430" className={s.paths} aria-hidden="true" fill="none">
      <defs><linearGradient id="inner-stroke"><stop stopColor="#7912ff" /><stop offset="1" stopColor="#01a2e8" /></linearGradient></defs>
      <g stroke="url(#inner-stroke)" strokeWidth="1.4">{[0, 1, 2, 3].map(n =>
        <ellipse key={n} cx="300" cy="216" rx={313 + 6 * n} ry={129 + 10 * n} transform={`rotate(${-33 + n * 4} 300 216)`} opacity={1 - n * .19} pathLength="1" />)}</g>
      <g className={s.beacon}>
        <circle cx="46" cy="235" r="13" fill="#7912ff" opacity=".14" />
        <circle cx="46" cy="235" r="6" fill="#7912ff" stroke="#fff" strokeWidth="2"/>
      </g>
    </svg>
    {file ? <figure className={s.figure}>
      <div className={s.window}><picture><img src={file.large.src} srcSet={file.srcSet} sizes="(max-width: 860px) 85vw, 42vw" width={file.large.width} height={file.large.height} alt={file.alt} fetchPriority="high" /></picture></div>
    </figure> : <div className={s.founding}><img src={assetPath('/brand/trade-minds.webp')} alt="" width={180} height={161} /><strong>Trade Minds Groups</strong></div>}
    <a href={'#'+anchor} className={s.badge}>
      <span className={s.symbol} aria-hidden="true"><Icon name={(image && accents[image]) || 'compass'} /></span>
      <small>{topic}</small><strong>{link}<Icon name="arrow" size={18} /></strong></a>
  </div>;
}
