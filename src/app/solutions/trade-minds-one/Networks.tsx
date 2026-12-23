'use client';

import { useState, type CSSProperties } from 'react';
import { stepKeys } from '@/components/stepKeys';
import { Icon } from '@/components/Icon';
import { frameworks } from '@/content/one-catalogue';
import { useCapacity } from './Inline';
import { CapacityOrbit } from '@/components/OnePreview';
import p from './plan.module.css';
import g from './graphics.module.css';

export const names=['Coaching','Marketing','Sales','Team & HR','CRM'];
export const icons=['compass','megaphone','target','people','chip'];
export const number=(i:number)=>String(i+1).padStart(2,'0');
export const order=(i:number)=>({'--i':i} as CSSProperties);

const polar=(angle:number,r:number)=>[250+r*Math.cos(angle*Math.PI/180),250+r*Math.sin(angle*Math.PI/180)].map(n=>Number(n.toFixed(2)));
const position=(i:number,r:number,angle=-90)=>{const [x,y]=polar(angle+i*72,r);return {...order(i),left:x/5+'%',top:y/5+'%'};};
export function FiveCapacities(){
  const {selected,setSelected}=useCapacity();
  const item=frameworks[selected];
  const plan=['Coaching','Marketing','Sales','Hiring','CRM'][selected];
  return <section id="principle" className={p.principle} aria-labelledby="capacity-title">
    <div id="capacities" className={'wrap '+p.system} data-figure="pentagon">
      <div className={p.heading} data-reveal="heading">
        <p className="label">The five-capacity principle</p>
        <h2 id="capacity-title">Where does your team <em>need help?</em></h2>
        <p>Pick an area to see a practical next step.</p>
      </div>
      <div className={p.orbit}>
        <CapacityOrbit active={selected} select={setSelected} detailed/>
      </div>
      <div className={p.selected} data-reveal="body">
        <div className={p.indicator}>
          <span>Capacity {number(selected)} / 05</span>
          <span aria-hidden="true">{names.map((n,i)=><i key={n} data-active={selected===i}/>)}</span>
        </div>
        <div id="capacity-summary" aria-live="polite" aria-atomic="true">
          <div key={selected} className={g.enter}>
            <h3>{item.title}</h3>
            <p>{item.purpose}</p>
          </div>
        </div>
        <div className={p.planLinks}>
          <a className="link" href="#frameworks">{plan} plan <Icon name="arrow"/></a>
          <a className="link" href="#transformation" onClick={()=>setSelected(selected)}>Before &amp; after <Icon name="drop"/></a>
        </div>
      </div>
    </div>
  </section>;
}

// A worked example, kept separate from the programme descriptions.
const handovers = [
  ['Set priorities','Coach','The coach and owner agree which buyers to reach and what counts as a qualified enquiry.'],
  ['Attract buyers','Marketing','A buyer requests a quote. Marketing sends sales the request, contact details and campaign source.'],
  ['Follow up','Sales','Sales confirms the order and passes the agreed price, scope and delivery date to the team.'],
  ['Deliver','Team','The delivery lead confirms who will fulfil the order and records the completion date.'],
  ['Track progress','Process & CRM','The CRM flags overdue orders. The owner and coach use that report to plan the next review.'],
];
export function Handover(){
  const {selected,setSelected}=useCapacity();
  const item=frameworks[selected];
  return <div className={p.handover} data-figure="outcomes">
    <h3>Business outcomes depend on the handover.</h3>
    <p>Example · Follow a request for a quote from the first campaign to delivery.</p>
    <div className={p.stages} role="group" aria-label="Explore business outcomes" onKeyDown={stepKeys}>
      {handovers.map(([label],i)=>
        <button key={label} type="button" aria-pressed={i===selected} aria-controls="handover-result" onClick={()=>setSelected(i)}>
          <Icon name={icons[i]}/><span>{label}</span>
        </button>)}
    </div>
    <div id="handover-result" aria-live="polite" aria-atomic="true">
      <div key={selected} className={g.enter}>
        <div><strong>{handovers[selected][1]}</strong><p>{item.role}</p></div>
        <div><strong>Where it can break down</strong><p>{item.gap}</p></div>
        <div className={p.example}><Icon name="arrow" size={22}/><p>{handovers[selected][2]}</p></div>
      </div>
    </div>
  </div>;
}

const vendors=['Marketing','Sales','HR','CRM','Training'];
const issues=[
 ['Lead quality','Marketing can generate enquiries without knowing which ones become customers.','Connect campaigns to the sales funnel and track qualified leads.'],
 ['Sales follow-up','New leads can disappear when the next action has no owner.','Give each opportunity a stage, an owner and a follow-up date.'],
 ['Hiring','An open position can be filled before its responsibilities are clear.','Define the role and its measures before sourcing candidates.'],
 ['CRM adoption','A tool bought in isolation can add work to the team’s day.','Map the workflow first, then train the team on the agreed process.'],
 ['Training','A workshop can end without a change in day-to-day work.','Link training to role expectations and review how the skills are used.']
];

export function Network(){
  const [current,choose]=useState(0);
  const [joined,connect]=useState(false);
  const connected=joined;
  const labels=vendors;
  const symbols=['megaphone','target','people','chip','cap'];
  const name='vendors';
  const center=joined?'One growth plan':'Overloaded owner';
  const angle=-112;
  const radius=168;
  return <div className={g.network} data-figure={name} data-linked={connected}>
    <div className={g.switch} role="group" aria-label="Compare coordination" onKeyDown={stepKeys}>
      {['Separate vendors','Connected system'].map((mode,i)=><button key={mode} type="button" aria-pressed={joined===!!i} onClick={()=>connect(!!i)}>{mode}</button>)}
    </div>
    <div className={g.constellation} role="group" aria-label="Explore a vendor connection" onKeyDown={stepKeys}>
      <svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <defs><linearGradient id={name+'-line'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7912ff"/><stop offset="1" stopColor="#01a2e8"/></linearGradient></defs>
        {[222,198,109].map(r=><circle cx="250" cy="250" r={r} stroke="#a5b8ef" strokeDasharray={r===222?'1 7':'none'} strokeWidth={r===222?2:1} key={r}/>)}
        <circle className={g.linkRing} cx="250" cy="250" r={radius} stroke={'url(#'+name+'-line)'} strokeWidth="3" pathLength="1"/>
        {labels.map((label,i)=>{
          const a=angle+i*72;
          const path='M250 250 Q'+polar(a+(connected?24:0),122)+' '+polar(a,radius);
          return <g key={label}>
            <path d={path} stroke={i===current?'#6332e2':'#8a9cce'} strokeWidth={i===current?3:1.6} strokeDasharray={connected?'none':'6 5'}/>
            {i===current&&<path key={String(joined)} d={path} stroke="#04c8ed" strokeWidth="6" pathLength="1" strokeLinecap="round" className={g.travel}/>}
          </g>;
        })}
      </svg>
      <strong className={g.core}>{center}</strong>
      {labels.map((label,i)=><button key={label} style={position(i,radius,angle)} aria-pressed={current===i} onClick={()=>choose(i)} type="button"><Icon name={symbols[i]}/>{label}</button>)}
    </div>
    <div className={g.readout} aria-live="polite">
      <div key={current+'-'+joined} className={g.enter}>
        <b>{issues[current][0]}</b>
        <p>{issues[current][joined?2:1]}</p>
      </div>
    </div>
  </div>;
}
