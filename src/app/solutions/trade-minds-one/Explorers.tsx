'use client';
import { stepKeys } from '@/components/stepKeys';

import {useState} from 'react';
import { Icon } from '@/components/Icon';
import { frameworks, delivery, roles, deliverables, transformation } from '@/content/one-catalogue';
import india from '@/content/one-outline.json';
import { icons, names, number, order } from './Networks';
import { useCapacity } from './Inline';
import g from './graphics.module.css';
import s from './one.module.css';
import ui from '@/components/ui.module.css';

const signals=[
  ['A strong product, but revenue is stuck.','Check the path from first enquiry to repeat order.',0],
  ['Years of experience, but profit is not improving.','Review pricing, costs and margins together.',1],
  ['Loyal customers, but growth is unpredictable.','Track qualified leads and conversion at each stage.',3],
  ['Employees are working, but still waiting for your decisions.','Give each role clear decision rights and a review date.',2],
  ['The business is running, but everything depends on you.','Document routine work and delegate it with a clear owner.',4]
] as const;
const goals=['Predictable revenue','Stronger profit','A capable team','Better systems and processes','Lower owner dependency','A scalable business'];
const building=[
  ['One coach','compass','A single coach coordinates the owner, teams and priorities.'],
  ['One strategy','target','Every division works towards the same business outcome.'],
  ['Five capacities','nodes','Coaching, marketing, sales, people and processes work together.'],
  ['One rhythm','loop','Progress reviews every 7, 15 and 30 days keep implementation moving.']
];
const segments=[
 ['Indian SME or MSME with annual revenue between ₹1 crore and ₹50 crore.','Operating for at least three years with a proven product or service.','Growth, profit or cash flow has become stagnant or inconsistent.','The business depends heavily on the owner.'],
 ['A validated product or service and genuine customer traction.','A committed founder or leadership team.','Clear growth ambition and implementation readiness.','The financial and people capacity to act on the plan.']
];

export function BusinessReality(){
  const [active,select]=useState(0);
  return <div className={s.reality} data-figure="signals">
    <div>
      <h3>Is this your business reality?</h3>
      <div className={g.signals} onKeyDown={stepKeys} role="group" aria-label="Select a challenge">
        {signals.map(([label,,goal],i)=><button key={label} type="button" onClick={()=>select(i)} aria-pressed={active===i}>
          <Icon name={['trend','coin','signal','people','key'][i]}/><span>{label}{active===i&&<small className={g.enter}>{goals[goal]} · {signals[i][1]}</small>}</span><Icon name="arrow" size={17}/>
        </button>)}
      </div>
    </div>
    <div className={s.promise}>
      <h3>What Trade Minds ONE helps you build</h3>
      <ul>{goals.map((goal,i)=><li key={goal} className={signals[active][2]===i?g.lit:''}><Icon name={['trend','coin','people','nodes','key','signal'][i]}/>{goal}</li>)}</ul>
      <div className={g.meter} aria-hidden="true"><i style={{left:active*20+'%'}}/></div>
    </div>
  </div>;
}

export function ClientFit(){
  const [active,select]=useState(0);
  const [client,pick]=useState(0);
  return <>
    <div data-figure="promise">
      <div role="group" aria-label="One connected system" className={g.path} onKeyDown={stepKeys}>
        {building.map(([label,icon],i)=><button key={label} type="button" aria-pressed={active===i} onClick={()=>select(i)}>
          <span><Icon name={icon}/></span>{label}</button>)}
      </div>
      <p className={g.statement} aria-live="polite"><span key={active} className={g.enter}>{building[active][2]}</span></p>
    </div>
    <div data-figure="segments">
      <div role="group" aria-label="Business type" className={g.switch} onKeyDown={stepKeys}>
        {['Established SMEs','Entrepreneurs & startups'].map((label,i)=><button key={label} type="button" aria-pressed={client===i} onClick={()=>pick(i)}>{label}</button>)}
      </div>
      {segments.map((list,i)=><div key={i} hidden={client!==i} className={g.segment} data-current={client===i}>
        <h3>{i?'Selected entrepreneurs and startups':'Primary client segment'}</h3>
        <ul>{list.map((line,j)=><li key={line} style={order(j)}><Icon name={['coin','record','trend','key'][j]}/>{line}</li>)}</ul>
      </div>)}
    </div>
  </>;
}

export function FlowChooser({selected,choose}:{selected:number;choose:(n:number)=>void}){
  return <div className={g.flows} data-figure="flows">
    <h3 className="sr">Five framework flows</h3>
    <p>Compare the stages and choose a framework to explore below.</p>
    <div onKeyDown={stepKeys}>
      {frameworks.map((f,i)=><button type="button" key={f.name} aria-pressed={selected===i} onClick={()=>choose(i)}>
        <span className={g.flowTitle}><Icon name={icons[i]}/>{f.name}</span>
        <span className={g.flowSteps}>{f.flow.map((node,j)=><span key={node} style={order(j)}>{node}</span>)}</span>
      </button>)}
    </div>
  </div>;
}

const processes=[
  ['Every 7 days','Every 15 days','Every 30 days'],
  ['Foundation','Identity','Infrastructure','Performance'],
  ['Funnel','Pitch','Follow-up','Referral','Measurement'],
  ['Prepare','Document','Source','Select','Onboard','Perform'],
  ['People','Process','Build','Train','Go live','Optimise']
];
const captions=['Review rhythm','Market authority','Sales conversion','Hiring journey','CRM adoption'];
export function Process({index}:{index:number}){
  const [active,select]=useState(0);
  const item=frameworks[index];
  const steps=processes[index];
  const group=index===1?[[0],[1],[2,3,4],[5]][active]:[active];
  const text=index===0?item.rules[active].split(' · ')[1]:group.map(i=>item.steps[i][1]).join(' ');
  return <div className={g.process} data-figure={['rhythm','marketing','sales','hiring','automation'][index]}>
    <strong>{captions[index]}</strong>
    <div onKeyDown={stepKeys} className={[g.days,g.pillars,g.funnel,g.chain,g.chain][index]}>
      {steps.map((step,i)=><button key={step} type="button" style={order(i)} aria-pressed={i===active} onClick={()=>select(i)}>
        {index===0?<><span>{[7,15,30][i]}</span>days</>:<>{index===1&&<i aria-hidden="true"/>}<span>{number(i)}</span>{step}</>}
      </button>)}
    </div>
    <div aria-live="polite" className={g.note}><span key={active} className={g.enter}>{text}</span></div>
  </div>;
}

export function Transformation(){
  const {area:active,setSelected,showOwner}=useCapacity();
  const select=(i:number)=>i===5?showOwner():setSelected(i);
  const [,before,after]=transformation[active];
  return <div data-figure="change" className={g.change}>
    <div className={g.filters} onKeyDown={stepKeys} role="group" aria-label="Choose a business area">
      {transformation.map(([label],i)=><button key={label} type="button" aria-pressed={active===i} onClick={()=>select(i)}><Icon name={icons[i]??"person"} size={18}/>{label}</button>)}
    </div>
    <div aria-live="polite"><div className={g.sides} key={active}>
      <div><span>Before</span><p>{before}</p></div>
      <Icon name="arrow" size={46}/>
      <div><span>After</span><p>{after}</p></div>
    </div></div>
  </div>;
}

export function TrackRecord({items}:{items:string[][]}){
  const [active,select]=useState(0);
  return <div className={g.trackRecord} data-figure="leadership">
    <div className={g.metric} aria-live="polite"><div className={g.enter} key={active}>
      <Icon name={['compass','cap','grid','people','layers'][active]} size={40}/>
      <small>Track record · {number(active)} / 05</small>
      <strong className={active===4?g.skills:''}>{items[active][1]}</strong><span>{items[active][0]}</span>
    </div></div>
    <div onKeyDown={stepKeys} className={g.recordList}>
      {items.map(([title,value],i)=><button key={title} type="button" aria-pressed={i===active} onClick={()=>select(i)}>
        <span>{number(i)}</span><b>{title}</b><span>{i===4?'+':value.split(' ')[0]}</span></button>)}
    </div>
  </div>;
}

const roleSymbols=['compass','list','megaphone','target','people','chip','key','grid'];
const roleNames=['Coach','Project coordinator','Marketing','Sales','HR','Technology','Owner','Client team'];

function DeliveryMap({active,select}:{active:number;select:(index:number)=>void}){
  const cycle=(delta:number)=>select((active+delta+delivery.length)%delivery.length);
  return <div className={g.map}>
    <svg viewBox="0 0 340 320" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="india-colour"><stop stopColor="#782aff"/><stop offset="1" stopColor="#018bdf"/></linearGradient>
        <pattern id="india-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="white" opacity=".3"/></pattern>
        <path d={india} id="india-outline"/>
      </defs>
      <g transform="translate(21,-5)"><use href="#india-outline" fill="url(#india-colour)"/><use href="#india-outline" fill="url(#india-dots)"/></g>
      <g key={active} className={g.mapRings}>{[25,51,80].map((r,i)=><circle key={r} cx="149" cy="157" r={r} stroke="#c8fcff" strokeWidth="1.6" style={order(i)}/>)}</g>
      <circle cx="149" cy="157" r="9" fill="#fff" stroke="#04b6f6" strokeWidth="4"/>
    </svg>
    <div className={g.mapNav}>
      <button type="button" onClick={()=>cycle(-1)} aria-label="Previous delivery topic"><Icon name="arrow" size={20}/></button>
      <strong aria-live="polite">{number(active)} / 08 · {delivery[active][0]}</strong>
      <button type="button" onClick={()=>cycle(1)} aria-label="Next delivery topic"><Icon name="arrow" size={20}/></button>
    </div>
    <div aria-live="polite"><p className={g.enter} key={active}>{delivery[active][1]}</p></div>
  </div>;
}

function TopicRows({rows,active,select}:{rows:string[][];active:number;select:(i:number)=>void}){
  return <dl className={g.rows} onKeyDown={stepKeys}>
    {rows.map(([label,value],i)=><div key={label} data-current={active===i}>
      <dt><button type="button" aria-pressed={active===i} onClick={()=>select(i)}><span>{number(i)}</span>{label}</button></dt>
      <dd>{value}</dd>
    </div>)}
  </dl>;
}

export function Delivery(){
  const [active,select]=useState(0);
  return <div data-figure="india">
    <div className={s.delivery}>
      <div>
        <p className="label">Built for India-wide delivery</p>
        <h2>One central system. <em>Online, offline and onsite support.</em></h2>
        <p>Hybrid delivery keeps work moving between onsite visits. Trade Minds coordinates the system. The client owner leads the business. Both sides implement their agreed responsibilities.</p>
        <div className={s.rhythm} onKeyDown={stepKeys}>
          {['Quick progress review','Deep coordination review','Business results review'].map((label,i)=>
            <button key={label} type="button" aria-pressed={i+1===active} onClick={()=>select(i+1)}>
              <strong>{[7,15,30][i]}</strong><small>day cycle</small><span>{label}</span>
            </button>)}
        </div>
      </div>
      <DeliveryMap active={active} select={select}/>
    </div>
    <details className={ui.disclosure}>
      <summary>Delivery model and review rhythm <Icon name="down" size={20}/></summary>
      <div><TopicRows rows={delivery} select={select} active={active}/></div>
    </details>
  </div>;
}

export function Responsibilities({type}:{type:'ownership'|'outputs'}) {
  const [active,select]=useState(0);
  const owners=type==='ownership';
  const rows=owners?roles:deliverables;
  const labels=owners?roleNames:names;
  const symbols=owners?roleSymbols:icons;
  const target=type+'-detail';
  return <div data-figure={type} className={g.panel}>
    <div className={owners?g.teamMap:g.stack} role="group" aria-label={owners?'Choose a role':'Choose a deliverable'} onKeyDown={stepKeys}>
      {rows.map(([key],i)=><button type="button" key={key} style={order(i)}
        aria-pressed={active===i} aria-controls={target} onClick={()=>select(i)}>
        <Icon name={symbols[i]}/><span>{labels[i]}</span>
      </button>)}
    </div>
    <dl id={target} className={g.focus} aria-live="polite" aria-atomic="true">
      {rows.map(([label,description],i)=><div key={label} className={g.enter} hidden={i!==active}>
        <dt><small>{owners?'Role':'Deliverable'} {number(i)} / {number(rows.length-1)}</small>
          <strong>{label}</strong>
        </dt>
        <dd>{description}</dd>
      </div>)}
    </dl>
  </div>;
}
