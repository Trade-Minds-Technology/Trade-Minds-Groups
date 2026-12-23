'use client';

import { useState } from 'react';
import { Icon } from './Icon';

const records=[
  ['Website','Capture the enquiry','A visitor selects an industry, describes the requirement and chooses how to be contacted.','Source and permission','Check the enquiry details'],
  ['CMS','Keep the offer up to date','An editor confirms which services, case studies and contact routes can appear on the website.','Approved content','Review before publication'],
  ['CRM','Assign a next step','Sales reviews the enquiry, assigns responsibility and agrees when to follow up.','Named owner','Schedule a conversation'],
  ['Reports','Review the handover','Check which follow-ups are due, what changed and where support or fulfilment needs to step in.','Open commitments','Review exceptions'],
];
export function Workflow() {
  const [index,select]=useState(2);
  const [name,title,detail,record,next]=records[index];
  return <div className="workflow-demo">
    <div><Icon name="grid"/><strong>Enquiry workspace</strong><small>Illustrative workflow</small></div>
    <div className="tour-buttons" role="group" aria-label="Select a workflow" onKeyDown={event=>{
      const step=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
      if (!step) return;
      event.preventDefault();
      const next=(index+step+records.length)%records.length;
      select(next);
      event.currentTarget.querySelectorAll('button')[next].focus();
    }}>{records.map(([label],i)=>
      <button key={label} type="button" aria-pressed={index===i} onClick={()=>select(i)}><Icon name={['compass','record','people','trend'][i]} size={18}/>{label}</button>)}</div>
    <div aria-live="polite"><article key={name}>
      <h3>{title}</h3><p>{detail}</p>
      <dl><div><dt>Record</dt><dd>{record}</dd></div><div><dt>Next action</dt><dd>{next}</dd></div></dl>
    </article></div>
  </div>;
}

type Phase = { when:string; name:string; detail:string; output?:string };
export function Journey({phases}:{phases:Phase[]}) {
  const [phase,choose]=useState(0);
  return <section className="tour-journey dark" data-design="05" data-section="17" id="roadmap">
    <div className="wrap">
      <div className="tour-grid">
        <div><p className="label">Trade Minds ONE</p><h2>Your first <em>90 days.</em></h2>
          <p>Start with the numbers. Agree on the priorities. Then put the first changes into practice with your team.</p>
          <ol className="tour-phases" id="first-quarter" aria-label="First 90 days">{phases.map((p,i)=><li key={p.when}>
            <h3><button type="button" aria-expanded={i===phase} aria-disabled={i===phase} aria-controls={'days-'+i} onClick={()=>choose(i)}>
              <span>{p.when}</span>{i===1?'Strategy and preparation':p.name}<b aria-hidden="true">+</b>
            </button></h3>
            <div id={'days-'+i} hidden={i!==phase}><p>{p.detail}{p.output && <><br/><strong>What you receive</strong><br/>{p.output}</>}</p></div>
          </li>)}</ol>
          <a href="#full-year" className="link">See all twelve months <Icon name="drop"/></a>
        </div>
        <div className="phase-art" data-phase={phase} aria-hidden="true">
          <svg viewBox="0 0 500 460" fill="none">
            <defs>
              <linearGradient id="phase-rim" x2="1" y2="1"><stop stopColor="#a67bff"/><stop offset=".5" stopColor="#625bf6"/><stop offset="1" stopColor="#38dcff"/></linearGradient>
              <linearGradient id="phase-glass" x2="1" y2="1"><stop stopColor="#d6ceff"/><stop offset=".65" stopColor="#8de7fd"/><stop offset="1" stopColor="#77a6ff"/></linearGradient>
              <linearGradient id="phase-bars" x2="0" y2="1"><stop stopColor="#b97dff"/><stop offset="1" stopColor="#6c08fb"/></linearGradient>
            </defs>
            <g className="phase-orbit" stroke="#b2a9ff" transform="rotate(-28 250 240)">
              {[0,1,2,3,4].map(i=><ellipse key={i} cx="250" cy="240" rx={285+i*28} ry={142+i*19} opacity={.31-.045*i}/>)}
              <circle cx="58" cy="75" r="4" fill="#85eeff"/><circle cx="552" cy="172" r="3" fill="#dcbaff"/>
            </g>
            {[2,1,0].map(i=><g key={i} className={'slab '+(phase===i?'chosen':'')}>
              <path d={'M51 '+(222+i*52)+' v13 l199 88 199 -88 v-13'} stroke="#c9eeff" fill="url(#phase-rim)" fillOpacity=".76" />
              <path d={'M51 '+(222+i*52)+' l199 -88 199 88 -199 88Z'} stroke="#c4f4ff" strokeWidth="2" fill={i?'url(#phase-rim)':'url(#phase-glass)'} fillOpacity={i?.86:1}/>
            </g>)}
            {[21,45,90].map((day,i)=>{
              const h=day*1.52;
              return <g key={day} className={'milestone '+(i===phase?'selected':'')} transform={'translate('+(156+i*86)+' '+(238-i*7)+')'}>
                <path d={'M-27 0V-'+h+' l27 12 V12Z'} fill={i===1?'#25cff9':'url(#phase-bars)'} />
                <path d={'M27 0V-'+h+' l-27 12 V12Z'} fill={i===1?'#0093df':'#612de3'} />
                <path d={'M-27 -'+h+'l27 -12 27 12 -27 12Z'} fill={i===1?'#a1f7ff':'#dfbaff'}/>
                <text x="0" y={-h-25} textAnchor="middle" fill="white" fontSize="15" fontWeight="600">Day {day}</text>
              </g>;
            })}
          </svg>
          <div key={phase}><small>Phase 0{phase+1}</small><strong>{phases[phase].name}</strong></div>
        </div>
      </div>
    </div>
  </section>;
}
