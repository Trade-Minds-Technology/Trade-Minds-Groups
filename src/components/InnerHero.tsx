import { Icon } from './Icon';
import { photo, type PhotoName } from '@/content/photos';
import s from './ui.module.css';

const scenes: Partial<Record<PhotoName, [string, string, string]>> = {
  group: ['outcomes', 'Our purpose', 'Six outcomes'],
  strategy: ['capacities', 'One strategy', 'Five capacities'],
  reviewing: ['assessment', 'Self-review', '12 questions'],
  operations: ['industries', 'Explore by sector', 'Industries'],
  evidence: ['method', 'Our approach', 'Review evidence'],
  resources: ['library', 'Free resources', 'Growth tools'],
  contact: ['enquiry', 'Next step', 'Choose a service'],
  mentoring: ['framework', 'Sales growth', 'Conversion process'],
  hands: ['framework', 'Market authority', 'Six foundations'],
  interview: ['framework', 'Recruitment', 'Hiring process'],
  owner: ['framework', 'Training design', 'ADDIE model'],
  analytics: ['framework', 'Business systems', 'How they connect'],
  realestate: ['workflow', 'Buyer journey', 'Visit to booking'],
  trading: ['workflow', 'Dealer journey', 'Quote to order'],
};

export function InnerHero({ image }: { image?: PhotoName }) {
  const [anchor, topic, link] = image ? scenes[image]! : ['chapters', 'Our story', 'Five chapters'];
  const file = image ? photo(image) : null;
  return <div className={s.scene} data-scene={image ?? 'story'}>
    <svg viewBox="0 0 600 430" className={s.paths} aria-hidden="true" fill="none">
      <defs><linearGradient id="inner-stroke"><stop stopColor="#7912ff" /><stop offset="1" stopColor="#01a2e8" /></linearGradient></defs>
      <g stroke="url(#inner-stroke)" strokeWidth="1.4">{[0, 1, 2, 3].map(n =>
        <ellipse key={n} cx="300" cy="216" rx={313 + 6 * n} ry={129 + 10 * n} transform={`rotate(${-33 + n * 4} 300 216)`} opacity={1 - n * .19} pathLength="1" />)}</g>
      <circle cx="46" cy="235" r="6" fill="#7912ff" /><circle cx="536" cy="101" r="6" fill="#01a2e8" />
    </svg>
    {file ? <figure className={s.figure}>
      <div className={s.window}><img src={file.large.src} srcSet={file.srcSet} sizes="(max-width: 860px) 85vw, 42vw" width={file.large.width} height={file.large.height} alt={file.alt} fetchPriority="high" /></div>
      <figcaption>Illustrative stock photograph</figcaption>
    </figure> : <div className={s.founding}><img src="/brand/trade-minds.webp" alt="" width={180} height={161} /><strong>Trade Minds Groups</strong></div>}
    <a href={`#${anchor}`} className={s.badge}><small>{topic}</small><strong>{link}<Icon name="arrow" size={18} /></strong></a>
  </div>;
}
