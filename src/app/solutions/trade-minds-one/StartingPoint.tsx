'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { stepKeys } from '@/components/stepKeys';
import s from './plan.module.css';

const routes = [
  ['nodes','Work gets stuck between teams','Trade Minds ONE','If you already have customers and can lead changes across teams, start with one shared plan. Your coach helps each team agree on its next action.'],
  ['target','I know which task needs help','A specialist division','Pick the team that handles the work you need.'],
  ['compass','I’m unsure where to start','A quick business check','Look through 15 common challenges to spot patterns in sales, hiring and daily operations. You can also take the full self-assessment.'],
];

export function StartingPoint({divisions}: {divisions:{slug:string; label:string}[]}) {
  const [active,setActive]=useState(0);
  const [icon,,name,description]=routes[active];
  return <div className={s.finder} data-reveal="body">
    <div className={s.options} role="group" aria-label="Choose your situation" onKeyDown={stepKeys}>
      {routes.map(([symbol,label],i)=><button type="button" key={symbol} aria-pressed={active===i}
        aria-controls="next-route" onClick={()=>setActive(i)}>
        <Icon name={symbol}/><span>{label}</span><i aria-hidden="true"/>
      </button>)}
    </div>
    <div className={s.recommend} id="next-route" aria-live="polite" aria-atomic="true">
      <div key={active}>
        <span><Icon name={icon} size={18}/> Suggested starting point</span>
        <h3>{name}</h3>
        <p>{description}</p>
        {active===0 && <div className={s.actions}>
          <a className="link" href="#roadmap">First 90 days <Icon name="drop"/></a>
          <a className="link" href="#capacities">How ONE works <Icon name="nodes"/></a>
        </div>}
        {active===1 && <div className={s.services}>{divisions.map(({slug,label})=>
          <Link key={slug} href={'/divisions/'+slug}>{label} <Icon name="diagonal" size={16}/></Link>)}</div>}
        {active===2 && <div className={s.actions}>
          <a className="link" href="#symptoms">Check the signs <Icon name="drop"/></a>
          <Link className="link" href="/assessment">Self-assessment <Icon name="arrow"/></Link>
        </div>}
      </div>
    </div>
    <noscript><Link href="/#divisions">Explore the five specialist divisions</Link></noscript>
  </div>;
}
