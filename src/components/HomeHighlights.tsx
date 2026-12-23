import Link from 'next/link';
import { ninety } from '@/content/one';
import { Icon } from './Icon';
import { Spark } from './Spark';
import s from './HomeHighlights.module.css';

const milestones = [
  ['Find the bottleneck', 'Trace the gap between customer enquiries, sales and profit.'],
  ['Set priorities', 'Choose the first changes and agree who owns each one.'],
  ['Put changes to work', 'Test the new process, review progress and adjust.'],
];

export function FirstQuarter() {
  return <section className={s.quarter} data-section="17" id="roadmap" aria-labelledby="quarter-heading">
    <div className="wrap">
      <div className={s.top}>
        <div><p className="label">Trade Minds ONE</p>
          <h2 id="quarter-heading">Your first <em>90 days.</em></h2>
        </div>
        <Link href="/solutions/trade-minds-one#roadmap">Explore the full roadmap <Icon name="arrow"/></Link>
      </div>
      <ol>{milestones.map(([name,detail],i)=><li key={name} data-milestone="">
        <small>{ninety[i].when}</small><h3>{name}</h3><p>{detail}</p>
      </li>)}</ol>
    </div>
  </section>;
}

const links = [
  ['growth', 'compass', 'Where should I start?', 'Growth assessment', '/assessment'],
  ['cost', 'pie', 'What could a delay cost?', 'Profit calculator', '/insights#cost'],
  ['funnel', 'target', 'Where do we lose buyers?', 'Sales funnel', '/insights#funnel'],
  ['marketing', 'megaphone', 'Are we reaching the right people?', 'Marketing checklist', '/insights#marketing'],
  ['automation', 'chip', 'Are our processes ready?', 'Automation checklist', '/insights#automation'],
  ['owner', 'people', 'What can I delegate?', 'Owner dependency', '/insights#owner-dependency'],
];
export function ToolLinks() {
  return <section className={s.tools} data-section="14" id="insights" aria-labelledby="resources-title">
    <div className="wrap">
      <div className={s.top}>
        <div><p className="label">Free business tools</p>
          <h2 id="resources-title">Start with <em>one question.</em><Spark/></h2>
        </div>
        <Link href="/insights">All tools and templates <Icon name="arrow"/></Link>
      </div>
      <ul>{links.map(([id,icon,title,label,path])=><li key={id} data-shortcut="">
        <Link data-tool={id} href={path}>
          <span className={s.iconTile}><Icon name={icon}/></span>
          <span className={s.copy}><strong>{title}</strong><small>{label}</small></span>
          <span className={s.arrow}><Icon name="diagonal"/></span>
        </Link>
      </li>)}</ul>
    </div>
  </section>;
}
