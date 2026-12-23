'use client';
import { stepKeys } from '@/components/stepKeys';
import { useState } from 'react';
import Link from 'next/link';
import { Process, FlowChooser } from './Explorers';
import { names } from './Networks';
import g from './graphics.module.css';
import { Icon } from '@/components/Icon';
import { frameworks } from '@/content/one-catalogue';
import { stagnationCost } from '@/lib/tools';
import { useCapacity, useExpanded } from './Inline';
import { pageTitles } from '@/content/one-catalogue';
import d from './direct.module.css';
import ui from '@/components/ui.module.css';
import s from './one.module.css';

const summaries = ['Accountability rhythm','Non-negotiable rules','Non-negotiable rules','Standalone hiring flow','Client value'];
export function CapacityExplorer() {
  const {selected,setSelected}=useCapacity();
  const expanded = useExpanded();
  return <>
    <section className="section" id="frameworks" data-chapter="" aria-labelledby="framework-heading">
      <div className="wrap">
        <p className="label">A systematic approach</p>
        <h2 id="framework-heading">Every capacity has <em>a framework.</em></h2>
        <p>Implement the complete Profit Acceleration System or begin with one priority capacity.</p>
        <details className={ui.disclosure} id="all-flows">
          <summary>Compare all five framework flows <Icon name="down" size={20}/></summary>
          <FlowChooser selected={selected} choose={setSelected}/>
        </details>
        <div className={s.choices} role="group" aria-label="Select a framework" onKeyDown={stepKeys}>
          {names.map((name,i)=><button type="button" data-choice="" key={name} aria-pressed={selected===i} aria-controls="capacity-detail" onClick={()=>{
            setSelected(i);
            if(expanded)document.querySelector('[data-framework="'+(i+1)+'"]')?.scrollIntoView();
          }}>0{i+1} · {name}</button>)}
        </div>
        <span className="sr" role="status">{frameworks[selected].name} framework selected</span>
        <div className={d.frames}>
          {frameworks.map((card,i)=><div id={i===selected?'capacity-detail':undefined} key={card.slug+i}
            data-framework={i+1} hidden={!expanded&&i!==selected}>
            <article className={s.framework}>
              <div className={s.frameLead}>
                <span>Capacity 0{i+1}</span>
                <h3>{card.title}</h3><p>{card.purpose}</p>
                <p className={s.sequence}>{card.flow.join(' → ')}</p>
                <Process index={i}/>
                <Link className="link" href={'/divisions/'+card.slug}>Explore the division <Icon name="arrow"/></Link>
              </div>
              <div className={s.frameDetails}>
                <h4>{card.name} Framework</h4>
                {i===1&&<p>Foundation · Identity · Infrastructure · Performance</p>}
                <dl>{card.steps.map(([name,step])=><div key={name}><dt>{name}</dt><dd>{step}</dd></div>)}</dl>
                <strong>{card.note}</strong>
                {card.ladder && <ol className={s.ladder}>{card.ladder.map(x=><li key={x}>{x}</li>)}</ol>}
                <h4>{summaries[i]}</h4>
                {i===3?<p>{card.rules.join(' → ')}</p>:<ul>{card.rules.map(rule=><li key={rule}>{rule}</li>)}</ul>}
              </div>
            </article>
          </div>)}
        </div>
      </div>
    </section>
  </>;
}

const format = (n:number)=>n.toLocaleString('en-IN',{minimumFractionDigits:2, maximumFractionDigits:2});
export function CostExample() {
  const [focus,pick]=useState(3);
  const [profit,setProfit]=useState(20);
  const [rate,setRate]=useState(20);
  const scenario=stagnationCost({profit,rate,years:3});
  if(!scenario.ok) return null;
  const {years,total,gap,flat}=scenario.value;
  const rows=years.map(x=>['Year '+x.year,x.profit,profit] as const);
  const lines=[...rows,['Total',total,flat] as const];
  return <div className={s.cost}>
    <div>
      <p className="label">The cost of staying stuck</p><h2>Doing nothing <em>also has a cost.</em></h2>
      <p>Staying at the same level may feel safe, but it quietly costs profit, time and growth every year.</p>
      <label>Present annual profit <strong>₹{profit} lakh</strong>
        <input type="range" min="1" max="100" value={profit} aria-valuetext={profit+' lakh rupees'} onChange={e=>setProfit(Number(e.target.value))}/>
      </label>
      <label>Potential profit improvement <strong>{rate}% per year</strong>
        <input type="range" min="0" max="50" value={rate} aria-valuetext={rate+' percent per year'} onChange={e=>setRate(Number(e.target.value))}/>
      </label>
      <div className="actions"><button className="btn quiet" type="button" onClick={()=>{setRate(20);setProfit(20);pick(3);}}>Reset example</button>
      <Link className="link" href="/insights#cost">More scenarios <Icon name="arrow"/></Link></div>
      <p className="note">This illustration assumes a constant growth rate. Actual results depend on the business, market, investment and implementation.</p>
    </div>
    <div className={s.chart} data-figure="profit">
      <span>Potential additional profit over three years</span>
      <output aria-live="polite" data-testid="one-difference">₹{format(gap)} lakh</output>
      <div className={g.profit} role="group" aria-label="Inspect profit by period" onKeyDown={stepKeys}>
        {lines.map(([name,up,base],i)=><button type="button" key={name} aria-pressed={focus===i} onClick={()=>pick(i)}>
          <span><i style={{height:base/total*100+'%'}}/><i style={{height:up/total*100+'%'}}/></span>{name}
        </button>)}
      </div>
      <div className={g.gain} aria-live="polite"><span key={focus} className={g.enter}>{lines[focus][0]} · ₹{format(lines[focus][1]-lines[focus][2])} lakh potential gain</span></div>
      <table><caption>Profit in ₹ lakh</caption><thead><tr><th>Period</th><th>Flat</th><th>With growth</th><th>Difference</th></tr></thead>
      <tbody>{lines.map(([name,up,base],i)=><tr className={focus===i?g.selectedRow:undefined} key={name}><th scope="row">{name}</th><td>{format(base)}</td><td>{format(up)}</td><td>{format(up-base)}</td></tr>)}</tbody></table>
    </div>
  </div>;
}

export { AssessmentWheel } from './Journey';

const targets = [
  'one-intro','one-intro','business-health','audience','symptoms','cost','inaction','coordination',
  'differences','principle','coverage','all-flows','frameworks','frameworks','frameworks','frameworks',
  'frameworks','connections','method','first-quarter','full-year','transformation','story','experience',
  'responsibilities','ownership','outputs','diagnosis','faq','next','academy',
];

export function JumpMenu({review}:{review:boolean}) {
  return <div className={d.picker}>
    <select aria-label="Jump to a section" value="" onChange={event=>{
      const n=Number(event.target.value);
      if(!n) return;
      const id=targets[n-1];
      let el=document.getElementById(id);
      if(!el) return;
      if(el instanceof HTMLDetailsElement) el.open=true;
      if(n>=13&&n<=17){
        el.querySelectorAll<HTMLButtonElement>('button[data-choice]')[n-13]?.click();
        el=el.querySelector<HTMLElement>('[data-framework="'+(n-12)+'"]')||el;
      }
      const target=el;
      requestAnimationFrame(()=>{
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start',behavior:'instant'});
      });
    }}>
      <option value="" disabled>{review?'31 topics':'Explore topics'}</option>
      {pageTitles.map((name,i)=>review||i!==30?<option key={name} value={i+1}>{String(i+1).padStart(2,'0')} · {name}</option>:null)}
    </select>
    <Icon name="drop" size={16}/>
  </div>;
}
