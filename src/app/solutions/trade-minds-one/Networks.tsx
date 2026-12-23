'use client';

import { useState, type CSSProperties } from 'react';
import { stepKeys } from '@/components/stepKeys';
import { Icon } from '@/components/Icon';
import { frameworks } from '@/content/one-catalogue';
import { useCapacity } from './Inline';
import g from './graphics.module.css';

export const names=['Coaching','Marketing','Sales','Team & HR','CRM'];
export const icons=['compass','megaphone','target','people','chip'];
export const number=(i:number)=>String(i+1).padStart(2,'0');
export const order=(i:number)=>({'--i':i} as CSSProperties);

const polar=(angle:number,r:number)=>[250+r*Math.cos(angle*Math.PI/180),250+r*Math.sin(angle*Math.PI/180)].map(n=>Number(n.toFixed(2)));
const position=(i:number,r:number,angle=-90)=>{const [x,y]=polar(angle+i*72,r);return {...order(i),left:x/5+'%',top:y/5+'%'};};
const colors=[['#b573ff','#7019ed'],['#9358ff','#4023c7'],['#668aff','#3636d6'],['#38ccff','#055cb9'],['#28e5f7','#1480d8']];

export function FiveCapacities(){
  const {selected,setSelected}=useCapacity();
  const item=frameworks[selected];
  return <section id="principle" className={'section dark '+g.night} data-chapter="">
    <div id="capacities" className={'wrap '+g.principle} data-figure="pentagon">
      <div className={g.head}>
        <p className="label">The five-capacity principle</p>
        <h2>The Trade Minds ONE <em>Profit Acceleration System.</em></h2>
      </div>
      <p className={g.intro}>Trade Minds ONE diagnoses why an established business is stuck and builds the missing capabilities required for predictable growth. Weakness in one capacity affects the whole system.</p>
      <div className={g.fold}>
        <div className={g.pentagon} data-step={selected} role="group" aria-label="Five capacities of Trade Minds ONE" onKeyDown={stepKeys}>
          <svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
            <defs>{colors.map(([start,end],i)=><linearGradient key={start} id={'blade-'+i} x1="0" y1="0" x2="1" y2=".9"><stop stopColor={start}/><stop offset="1" stopColor={end}/></linearGradient>)}</defs>
            {[239,211,102].map((r,j)=><circle key={r} cx="250" cy="250" r={r} stroke="#94caff" opacity=".38" strokeDasharray={j===0?'1 9':'3 7'}/>)}
            {names.map((name,i)=>{
              const p=polar(-126+i*72,234),q=polar(-54+i*72,234),v=polar(-110+i*72,92),w=polar(-38+i*72,92);
              const mid=polar(-90+i*72,8);
              const move=selected===i?'translate('+(mid[0]-250)+'px,'+(mid[1]-250)+'px)':'none';
              return <g key={name} className={g.blade} data-on={selected===i} style={{transform:move,...order(i)}} onClick={()=>setSelected(i)}>
                <path d={'M'+p+' L'+q+' '+w+' '+v+' Z'} fill={'url(#blade-'+i+')'} stroke="#151948" strokeWidth="3" strokeLinejoin="round"/>
                <path d={'M'+p+' L'+w+' '+v+' Z'} fill="#11298b" opacity=".24"/>
                <path d={'M'+p+' L'+q+' '+w} stroke="white" opacity={selected===i?'.95':'.34'} strokeWidth="1.7" pathLength="1"/>
              </g>;
            })}
            <circle cx="250" cy="250" r="62" stroke="#8cafff" strokeOpacity=".42"/>
            <circle className={g.pointer} cx="250" cy="250" r="62" stroke="#79f2ff" strokeWidth="4" strokeLinecap="round" strokeDasharray="55 400" style={{rotate:(selected*72-115)+'deg'}}/>
          </svg>
          {names.map((label,i)=><button key={label} style={position(i,142)} type="button" aria-pressed={selected===i} aria-label={label+' · '+frameworks[i].title} onClick={()=>setSelected(i)}>
            <Icon name={icons[i]}/>{label}
          </button>)}
          <span className={g.one}>ONE</span>
        </div>
        <span className={g.hint}>Select a capacity to explore it</span>
      </div>
      <div className={g.highlight} aria-live="polite">
        <div key={selected} className={g.enter}>
          <small>Capacity {number(selected)} / 05</small>
          <h3>{item.title}</h3><p>{item.purpose}</p>
        </div>
        <a className="link" href="#frameworks">Explore this framework <Icon name="arrow"/></a>
      </div>
    </div>
  </section>;
}

const vendors=['Marketing','Sales','HR','CRM','Training'];
const issues=[
 ['Lead quality','Marketing can generate enquiries without knowing which ones become customers.','Connect campaigns to the sales funnel and track qualified leads.'],
 ['Sales follow-up','New leads can disappear when the next action has no owner.','Give each opportunity a stage, an owner and a follow-up date.'],
 ['Hiring','An open position can be filled before its responsibilities are clear.','Define the role and its measures before sourcing candidates.'],
 ['CRM adoption','A tool bought in isolation can add work to the team’s day.','Map the workflow first, then train the team on the agreed process.'],
 ['Training','A workshop can end without a change in day-to-day work.','Link training to role expectations and review how the skills are used.']
];

export function Network({outcomes=false}:{outcomes?:boolean}){
  const [current,choose]=useState(0);
  const [joined,connect]=useState(false);
  const connected=outcomes||joined;
  const labels=outcomes?['Coach','Marketing','Sales','Team','Process & CRM']:vendors;
  const symbols=outcomes?icons:['megaphone','target','people','chip','cap'];
  const item=frameworks[current];
  const name=outcomes?'outcomes':'vendors';
  const center=outcomes?'Business outcomes':joined?'One growth plan':'Overloaded owner';
  const angle=outcomes?-90:-112;
  const radius=outcomes?174:168;
  return <div className={g.network} data-figure={name} data-linked={connected}>
    {!outcomes&&<div className={g.switch} role="group" aria-label="Compare coordination" onKeyDown={stepKeys}>
      {['Separate vendors','Connected system'].map((mode,i)=><button key={mode} type="button" aria-pressed={joined===!!i} onClick={()=>connect(!!i)}>{mode}</button>)}
    </div>}
    <div className={g.constellation} role="group" aria-label={outcomes?'Explore business outcomes':'Explore a vendor connection'} onKeyDown={stepKeys}>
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
    <div className={g.outcomeInfo}>
    {outcomes&&<div className={g.description}><h3>From strategy to delivery</h3><p>Choose a role to see how it supports the next part of the business.</p></div>}
    <div className={g.readout} aria-live="polite">
      <div key={current+'-'+joined} className={g.enter}>
        <b>{outcomes?labels[current]:issues[current][0]}</b>
        <p>{outcomes?item.role:issues[current][joined?2:1]}</p>
        {outcomes&&<p className={g.consequence}>{item.gap}</p>}
      </div>
    </div>
    </div>
  </div>;
}
