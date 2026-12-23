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
import { useCapacity } from './Inline';
import d from './direct.module.css';
import ui from '@/components/ui.module.css';
import s from './one.module.css';

const summaries = ['Accountability rhythm','Non-negotiable rules','Non-negotiable rules','Standalone hiring flow','Client value'];
function Sequence({steps}:{steps:readonly string[]}) {
  return <p className={s.sequence}>{steps.map((step,i)=><span key={i}>{step}</span>)}</p>;
}

export function CapacityExplorer() {
  const {selected,setSelected}=useCapacity();
  return <>
    <section className="section" id="frameworks" data-chapter="" aria-labelledby="framework-heading">
      <div className="wrap">
        <p className="label">Your action plan</p>
        <h2 id="framework-heading">How we <em>{['set priorities','reach buyers','follow up on leads','build your team','connect your systems'][selected]}.</em></h2>
        <p>See the steps for this area or choose another to compare.</p>
        <details className={ui.disclosure} id="all-flows">
          <summary>Compare all five framework flows <Icon name="down" size={20}/></summary>
          <FlowChooser selected={selected} choose={setSelected}/>
        </details>
        <div className={s.choices} role="group" aria-label="Select a framework" onKeyDown={stepKeys}>
          {names.map((name,i)=><button type="button" data-choice="" key={name} aria-pressed={selected===i} aria-controls="capacity-detail" onClick={()=>setSelected(i)}><span>0{i+1} · </span>{name}</button>)}
        </div>
        <span className="sr" role="status">{frameworks[selected].name} framework selected</span>
        <div className={d.frames}>
          {frameworks.map((card,i)=><div id={i===selected?'capacity-detail':undefined} key={card.slug+i}
            data-framework={i+1} hidden={i!==selected}>
            <article className={s.framework}>
              <div className={s.frameLead}>
                <span>Capacity 0{i+1}</span>
                <h3>{card.title}</h3>
                <Sequence steps={card.flow}/>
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
                {i===3?<Sequence steps={card.rules}/>:<ul>{card.rules.map(rule=><li key={rule}>{rule}</li>)}</ul>}
              </div>
            </article>
          </div>)}
        </div>
        <div className={s.afterPlan}>
          <a className="link" href="#capacities"><Icon name="nodes" /> All five areas</a>
          <a className="link" href="#roadmap">First 90 days <Icon name="drop" /></a>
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
