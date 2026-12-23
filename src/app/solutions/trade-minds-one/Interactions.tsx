'use client';
import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { OnePreview } from '@/components/OnePreview';
import { Icon } from '@/components/Icon';
import { areas, frameworks } from '@/content/one-catalogue';
import { assessment } from '@/content/tools';
import { stagnationCost } from '@/lib/tools';
import { CatalogueButton } from './Catalogue';
import s from './one.module.css';

const names = ['Coaching','Marketing','Sales','Team & HR','CRM'];
const summaries = ['Accountability rhythm','Non-negotiable rules','Non-negotiable rules','Standalone hiring flow','Client value'];
export function CapacityExplorer() {
  const [selected, setSelected] = useState(0);
  const item = frameworks[selected];
  return <>
    <section id="capacities" aria-labelledby="capacities-title" className={'section dark '+s.capacity} data-chapter="">
      <OnePreview full activeIndex={selected} onCapacityChange={setSelected}/>
    </section>
    <section className="section" id="frameworks" data-chapter="" aria-labelledby="framework-heading">
      <div className="wrap">
        <p className="label">A systematic approach</p>
        <h2 id="framework-heading">Every capacity has <em>a framework.</em></h2>
        <p>Implement the complete Profit Acceleration System or begin with one priority capacity.</p>
        <div className={s.choices} role="group" aria-label="Select a framework" onKeyDown={event=>{
          const step = event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
          if(!step) return;
          event.preventDefault();
          const next=(selected+step+names.length)%names.length;
          setSelected(next);
          event.currentTarget.querySelectorAll('button')[next].focus();
        }}>
          {names.map((name,i)=><button type="button" key={name} aria-pressed={selected===i} aria-controls="capacity-detail" onClick={()=>setSelected(i)}>0{i+1} · {name}</button>)}
        </div>
        <div id="capacity-detail" aria-live="polite">
          <article className={s.framework} key={selected}>
            <div className={s.frameLead}>
              <span>Capacity 0{selected+1}</span>
              <h3>{item.title}</h3><p>{item.purpose}</p>
              <p className={s.sequence}>{item.flow.join(' → ')}</p>
              <Link className="link" href={'/divisions/'+item.slug}>Explore the division <Icon name="arrow"/></Link>
              <CatalogueButton page={13+selected}>See catalogue page {13+selected}</CatalogueButton>
            </div>
            <div className={s.frameDetails}>
              <h4>{item.name} Framework</h4>
              <dl>{item.steps.map(([name,step])=><div key={name}><dt>{name}</dt><dd>{step}</dd></div>)}</dl>
              <strong>{item.note}</strong>
              {item.ladder && <ol className={s.ladder}>{item.ladder.map(x=><li key={x}>{x}</li>)}</ol>}
              <h4>{summaries[selected]}</h4>
              {selected===3?<p>{item.rules.join(' → ')}</p>:<ul>{item.rules.map(rule=><li key={rule}>{rule}</li>)}</ul>}
            </div>
          </article>
        </div>
      </div>
    </section>
  </>;
}

const format = (n:number)=>n.toLocaleString('en-IN',{minimumFractionDigits:2, maximumFractionDigits:2});
export function CostExample() {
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
      <div className="actions"><button className="btn quiet" type="button" onClick={()=>{setRate(20);setProfit(20);}}>Reset example</button>
      <Link className="link" href="/insights#cost">More scenarios <Icon name="arrow"/></Link></div>
      <p className="note">This illustration assumes a constant growth rate. Actual results depend on the business, market, investment and implementation.</p>
    </div>
    <div className={s.chart}>
      <span>Potential additional profit over three years</span>
      <output aria-live="polite" data-testid="one-difference">₹{format(gap)} lakh</output>
      <div className={s.bars} aria-hidden="true">{lines.map(([name,up,base])=>
        <div key={name}>
          <div><i style={{height:base/total*100+'%'}}/><i style={{height:up/total*100+'%'}}/></div>
          <span>{name}</span>
        </div>)}</div>
      <table><caption>Profit in ₹ lakh</caption><thead><tr><th>Period</th><th>Flat</th><th>With growth</th><th>Difference</th></tr></thead>
      <tbody>{lines.map(([name,up,base])=><tr key={name}><th scope="row">{name}</th><td>{format(base)}</td><td>{format(up)}</td><td>{format(up-base)}</td></tr>)}</tbody></table>
    </div>
  </div>;
}

export function AssessmentWheel() {
  const [current,choose]=useState(0);
  return <div className={s.diagnostic}>
    <div className={s.dial} role="group" aria-label="Twelve areas of business health"
      onKeyDown={e=>{
        const by={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
        if(!by) return;
        e.preventDefault();const next=(current+by+12)%12;
        choose(next);e.currentTarget.querySelectorAll('button')[next].focus();
      }}>
      {areas.map((area,i)=><button type="button" key={area} aria-label={area} aria-pressed={i===current}
        style={{'--pos': i*30+'deg'} as CSSProperties} onClick={()=>choose(i)}>{String(i+1).padStart(2,'0')}</button>)}
      <div aria-live="polite"><small>Area {current+1} / 12</small><strong>{areas[current]}</strong></div>
    </div>
    <div>
      <p className="label">Diagnosis comes first</p><h2>The Trade Minds ONE <em>Business Growth Assessment.</em></h2>
      <p>Select an area on the wheel to preview its question.</p>
      <div className={s.prompt} aria-live="polite" key={current}>{assessment.areas[current][1]}</div>
      <p>The full diagnostic report covers business health, strengths, weak areas, root causes, priority actions and growth direction. The online self-review provides guidance while the scoring rubric awaits approval.</p>
      <Link className="btn" href="/assessment">Start the 12 questions <Icon name="arrow"/></Link>
    </div>
  </div>;
}
