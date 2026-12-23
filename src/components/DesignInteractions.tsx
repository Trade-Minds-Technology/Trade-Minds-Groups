'use client';

import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { ninety, year, challenges } from '@/content/one';
import { Assessment } from './Assessment';
import { HealthCheck } from './HealthCheck';
import { Checklist, Cost, Funnel } from './Tools';
import { SaveReport } from './Resources';
import { sections } from '@/content/design-index';
import { Icon } from './Icon';
import { Spark } from './Spark';

export function TourIndex() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const expand = (event:MouseEvent) => {
      const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="/#"]');
      if (!link || !compact || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target=document.getElementById(link.hash.slice(1));
      if(!target || target.getClientRects().length) return;
      setCompact(false);
      requestAnimationFrame(()=>target.scrollIntoView());
    };
    document.addEventListener('click',expand,true);
    const update = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target && !target.getClientRects().length) {
        setCompact(false);
        requestAnimationFrame(() => target.scrollIntoView());
      }
    };
    window.addEventListener('hashchange', update);
    return () => {window.removeEventListener('hashchange', update);document.removeEventListener('click',expand,true);};
  }, [compact]);
  return <nav aria-label="Homepage sections" className="tour-index wrap" data-compact={compact}>
    <details><summary>Explore all 20 sections</summary>
      <ol>{sections.map(([id,title],i)=><li key={id}><a href={'#'+id} onClick={e=>{
        e.currentTarget.closest('details')!.open=false;
        setCompact(false);
        requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());
      }}><span>{String(i+1).padStart(2,'0')}</span>{title}</a></li>)}</ol>
    </details>
    <label><input type="checkbox" checked={compact} onChange={e=>setCompact(e.target.checked)}/>Short view</label>
  </nav>;
}

const records=[
  ['Website','Capture the enquiry','A visitor selects an industry, describes the requirement and chooses how to be contacted.','Source and permission','Check the enquiry details'],
  ['CMS','Keep the offer up to date','An editor confirms which services, examples and contact routes can appear on the website.','Approved content','Review before publication'],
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

export function Journey() {
  const [phase,choose]=useState(0);
  return <section className="tour-journey dark" data-design="05" data-section="17" id="roadmap">
    <div className="wrap">
      <div className="tour-grid">
        <div><p className="label">Trade Minds ONE</p><h2>Your first <em>90 days.</em></h2>
          <p>Start with the numbers. Agree on the priorities. Then put the first changes into practice with your team.</p>
          <div className="tour-phases">{ninety.map((p,i)=><div key={p.when}>
            <h3><button type="button" aria-expanded={i===phase} aria-disabled={i===phase} aria-controls={'days-'+i} onClick={()=>choose(i)}>
              <span>{p.when}</span>{i===1?'Strategy and preparation':p.name}<b aria-hidden="true">+</b>
            </button></h3>
            <div id={'days-'+i} hidden={i!==phase}><p>{p.detail}</p></div>
          </div>)}</div>
          <Link className="link" href="/solutions/trade-minds-one#roadmap">Explore the implementation roadmap <Icon name="arrow"/></Link>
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
          <div key={phase}><small>Phase 0{phase+1}</small><strong>{ninety[phase].name}</strong></div>
        </div>
      </div>
      <div className="year"><h3>The 12-month journey</h3><ol>{[ninety[0],...year].map(x=><li key={x.when}><b>{x.when}</b><span>{x.name}</span></li>)}</ol>
        <small>Indicative sequence. Timing and outputs depend on diagnosis and scope.</small>
      </div>
    </div>
  </section>;
}

const toolbox = [
  ['growth','Business growth','compass'],['funnel','Sales funnel','target'],['automation','System readiness','chip'],['health','Business health','trend'],['marketing','Marketing','megaphone'],['owner','Owner dependency','people'],
];
export function HomeTools() {
  const [tool,select]=useState('growth');
  const [seen,visit]=useState(['growth']);
  useEffect(()=>{
    const choose=(e:MouseEvent)=>{
      const id=e.target instanceof Element && e.target.closest<HTMLElement>('a[data-tool]')?.dataset.tool;
      if(!id || !toolbox.some(([key])=>key===id)) return;
      select(id); visit(old=>old.includes(id)?old:[...old,id]);
    };
    document.addEventListener('click',choose);
    return ()=>document.removeEventListener('click',choose);
  },[]);
  return <section id="tools" data-design="05" data-section="18" className="chapter tour-tools"><div className="wrap">
    <div className="mh"><div><p className="label">Free growth tools</p><h2>What’s holding your <em>business back?</em><Spark/></h2></div>
    <p>Try a tool and see the results here. No email or marketing consent needed.</p></div>
    <div className="tool-tabs" role="group" aria-label="Free growth tools">
      {toolbox.map(([id,title,icon],i)=><Fragment key={id}>
        {i===3 && <small>More self-checks</small>}
        <button type="button" className={i<3?'main':undefined} aria-pressed={tool===id}
          onClick={()=>{select(id);visit(old=>old.includes(id)?old:[...old,id]);}}><Icon name={icon}/>{title}</button>
        {i===0 && <a className="main" href="#cost"><Icon name="pie"/>Cost of staying stuck</a>}
      </Fragment>)}
    </div>
    {toolbox.map(([id,title])=>seen.includes(id) && <div data-tool-panel="" className="tour-workspace" key={id} hidden={tool!==id}>
      <h3>{title}</h3>
      {id==='growth'?<Assessment/>:id==='health'?<HealthCheck groups={challenges}/>:id==='funnel'?<Funnel/>:<Checklist id={id==='owner'?'owner-dependency':id==='marketing'?'marketing':'automation'}/>}
      {id!=='growth' && <div className="actions"><SaveReport title={title}/>
        <Link className="link" href={'/contact?service='+({marketing:'brand-build',automation:'technologies',funnel:'sales-growth-mentoring',owner:'sales-growth-mentoring'}[id]||'trade-minds-one')+(id==='health'?'':'&tool='+(id==='owner'?'owner-dependency':id))}>Discuss next steps <Icon name="arrow"/></Link>
      </div>}
    </div>)}
    <Link className="link" href="/insights#worksheets">Download planning worksheets <Icon name="arrow"/></Link>
  </div></section>;
}

export function Profit() {
  return <section className="chapter profit" id="cost" data-design="05" data-section="15">
    <div className="wrap" data-tool-panel="">
      <div><p className="label">The cost of staying stuck</p><h2>What could standing still <em>cost you?</em></h2></div>
      <Cost/>
      <div className="actions"><Link href="/contact?service=trade-minds-one&tool=cost" className="link">Discuss my growth plan <Icon name="arrow"/></Link><SaveReport title="Profit scenario"/></div>
    </div>
  </section>;
}
