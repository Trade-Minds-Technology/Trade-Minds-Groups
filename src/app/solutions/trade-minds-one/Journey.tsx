'use client';
import { stepKeys } from '@/components/stepKeys';
import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { areas } from '@/content/one-catalogue';
import { assessment } from '@/content/tools';
import { Icon } from '@/components/Icon';
import { number, order } from './Networks';
import g from './graphics.module.css';
import ui from '@/components/ui.module.css';

const questions=[
  'Where do sales, margins and cash flow stand today?',
  'Which recurring constraint causes the most disruption?',
  'What needs attention first, and who will own the decision?',
  'Which missing skills or processes could delay the work?',
  'How will the team use the new process in daily work?',
  'Which numbers changed since the last review?',
  'Where is the team losing time or missing a handover?',
  'Which improvement is ready for wider use?',
  'Can a team lead run the process independently?',
  'What can expand without adding daily work for the owner?'
];

export function Journey({steps,descriptions}:{steps:string[];descriptions:string[]}){
  const [current,select]=useState(0);
  return <div data-figure="journey" className={g.journey}>
    <ol aria-label="Ten implementation steps" onKeyDown={stepKeys}>{steps.map((step,i)=>
      <li key={step} data-done={i<current} style={order(i)}>
        <button type="button" aria-pressed={current===i} onClick={()=>select(i)}>
          <span>{number(i)}</span><b>{step}</b>
        </button>
      </li>)}
    </ol>
    <div className={g.checkpoint}>
      <div className={g.progress}><span style={{width:((current+1)*10)+'%'}}/></div>
      <div aria-live="polite"><div key={current} className={g.enter}>
        <small>Step {number(current)} of 10</small>
        <h3>{steps[current]}</h3><p>{descriptions[current]}</p>
        <p className={g.question}>{questions[current]}</p>
      </div></div>
      <div className={g.pager}>
        <button type="button" aria-label="Previous implementation step" onClick={()=>select(current-1)} disabled={current===0}><Icon name="arrow" size={20}/></button>
        <button type="button" aria-label="Next implementation step" onClick={()=>select(current+1)} disabled={current===9}><Icon name="arrow" size={20}/></button>
      </div>
    </div>
  </div>;
}

const at=(angle:number,r:number)=>[250+r*Math.sin(angle*Math.PI/180),250-r*Math.cos(angle*Math.PI/180)].map(n=>Number(n.toFixed(2)));
const slices=areas.map((_,i)=>{
  const a=i*30-14.5,b=i*30+14.5;
  return 'M'+at(a,237)+' A237 237 0 0 1 '+at(b,237)+' L'+at(b,141)+' A141 141 0 0 0 '+at(a,141)+' Z';
});
export function AssessmentWheel(){
  const [current,choose]=useState(0);
  return <div data-figure="assessment">
    <div className={g.assess}>
      <div className={g.dial} role="group" aria-label="Twelve areas of business health" onKeyDown={stepKeys}>
        <svg viewBox="0 0 500 500" aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="dial-focus" x2="1" y2="1"><stop stopColor="#8523ff"/><stop offset="1" stopColor="#3926d6"/></linearGradient>
            <linearGradient id="dial-first" gradientUnits="userSpaceOnUse" x1="250" x2="435" y1="0" y2="450"><stop stopColor="#26366f"/><stop offset="1" stopColor="#3f52bd"/></linearGradient>
            <linearGradient id="dial-last" gradientUnits="userSpaceOnUse" x1="250" x2="60" y1="0" y2="450"><stop stopColor="#036b99"/><stop offset="1" stopColor="#17449a"/></linearGradient>
          </defs>
          {slices.map((path,i)=><path key={path} d={path} data-on={current===i} onClick={()=>choose(i)}
            fill={current===i?'url(#dial-focus)':i<6?'url(#dial-first)':'url(#dial-last)'}/>)}
          <circle className={g.pointer} cx="250" cy="250" r="131" strokeWidth="5" strokeLinecap="round" stroke="#00b9e8" strokeDasharray="51 830" style={{rotate:(current*30-101)+'deg'}}/>
        </svg>
        {areas.map((area,i)=>{
          const [x,y]=at(i*30,190);
          return <button key={area} type="button" aria-label={area} aria-pressed={current===i} onClick={()=>choose(i)}
            style={{left:x/5+'%',top:y/5+'%',...order(i)} as CSSProperties}>{number(i)}</button>;
        })}
        <div aria-live="polite"><div key={current} className={g.enter}><small>Area {number(current)} / 12</small><strong>{areas[current]}</strong></div></div>
      </div>
      <div className={g.assessBody}>
        <p className="label">Diagnosis comes first</p><h2>The Trade Minds ONE <em>Business Growth Assessment.</em></h2>
        <p>Wrong diagnosis leads to wrong decisions, wasted money and more stress. Select an area on the wheel to preview its question.</p>
        <div className={g.quote} aria-live="polite"><span className={g.enter} key={current}>{assessment.areas[current][1]}</span></div>
        <p>The full diagnostic report covers business health, strengths, weak areas, root causes, priority actions and growth direction. The online self-review provides guidance while the scoring rubric awaits approval.</p>
        <Link className="btn" href="/assessment">Start the 12 questions <Icon name="arrow"/></Link>
      </div>
    </div>
    <details className={ui.disclosure}>
      <summary>All twelve assessment areas <Icon name="down" size={20}/></summary>
      <div className={g.areaChoices} onKeyDown={stepKeys}>
        {[0,6].map(start=><div key={start}>
          <h3>Areas {start+1}–{start+6}</h3>
          {areas.slice(start,start+6).map((area,i)=><button type="button" key={area} aria-pressed={current===i+start} onClick={()=>choose(i+start)}>
            <span>{number(start+i)}</span>{area}{current===i+start&&<small className={g.enter}>{assessment.areas[current][1]}</small>}
          </button>)}
        </div>)}
      </div>
    </details>
  </div>;
}
