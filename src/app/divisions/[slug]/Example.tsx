'use client';

import { useState } from 'react';
import { Icon } from '@/components/Icon';
import e from './example.module.css';

function Pipeline() {
  const [orders,setOrders]=useState(12);
  const rows: [string,number][]=[['Enquiries',100],['Qualified',60],['Proposals',35],['Orders',orders]];
  return <figure className={e.funnel} data-reveal="example">
    <figcaption>Sample pipeline · 100 enquiries</figcaption>
    <ol>{rows.map(([label,n])=><li key={label}><span>{label}</span><i style={{width:n+'%'}}/><strong>{n}</strong></li>)}</ol>
    <label>Change the number of orders
      <input type="range" value={orders} min={0} max={35} onChange={event=>setOrders(Number(event.target.value))}/>
    </label>
    <output>{Math.round(orders/35*100)}% of proposals became orders.</output>
  </figure>;
}

function Message() {
  const [retail,setRetail]=useState(false);
  return <figure className={e.message} data-reveal="example">
    <figcaption>Buyer messages for a textile supplier</figcaption>
    <span>Original message</span><p>“Quality fabrics and great service.”</p>
    <div className={e.pick} role="group" aria-label="Choose a buyer">
      <button type="button" aria-pressed={!retail} onClick={()=>setRetail(false)}>Uniform buyer</button>
      <button type="button" aria-pressed={retail} onClick={()=>setRetail(true)}>Retail buyer</button>
    </div>
    <div aria-live="polite"><blockquote key={String(retail)}>{retail?'“Choose colours from our swatch book and request a trial batch for your store.”':'“Compare fabric samples before you place a bulk uniform order.”'}</blockquote></div>
  </figure>;
}

function Hiring() {
  const [checked,toggle]=useState<boolean[]>([false,false,false]);
  return <figure className={e.timeline} data-reveal="example">
    <figcaption>Sample role · sales coordinator</figcaption>
    <ol>{[['Interview','Prioritise three incoming enquiries.'],['First week','Log each lead and agree its next action.'],['First month','Review stalled follow-ups with the sales lead.']].map(([stage,text],i)=>
      <li key={stage}><label><input type="checkbox" checked={checked[i]} onChange={()=>toggle(checked.map((value,j)=>i===j?!value:value))}/>
        <span><b>{stage}</b>{text}</span></label></li>)}</ol>
    <output>{checked.filter(Boolean).length} of 3 checks complete</output>
  </figure>;
}

function Practice() {
  const [choice,choose]=useState<number|null>(null);
  return <figure className={e.practice} data-reveal="example">
    <figcaption>Role play · price objection</figcaption>
    <p>“Your quote is higher than the other one.”</p>
    <div className={e.pick} role="group" aria-label="How would you reply?">
      {['Offer a discount','Compare scope'].map((name,i)=><button key={name} type="button" aria-pressed={choice===i} onClick={()=>choose(i)}>{name}</button>)}
    </div>
    <div aria-live="polite">
      {choice!==null && <p key={choice}>{choice===0?'“Let me see if I can offer a lower price.”':'“Can we compare what each quote includes for installation and support?”'}</p>}
      <small>Coach’s check</small>
      <strong>{choice===null?'Which response would you try first?':choice===0?'Learn what the other quote covers before you discuss a discount.':'You clarified the scope. Now ask which service matters most to the buyer.'}</strong>
    </div>
  </figure>;
}

function Workflow() {
  const [exception,setException]=useState(false);
  return <figure className={e.automation} data-reveal="example">
    <figcaption>Routing a website enquiry</figcaption>
    <ol>{[['grid','Enquiry','Capture the request'],['chip','CRM',exception?'Flag a missing owner':'Assign an owner'],
      ['person',exception?'Manager':'Sales',exception?'Choose a salesperson':'Approve a reply']].map(([icon,title,caption])=>
      <li key={title}><Icon name={icon}/><b>{title}</b><span>{caption}</span></li>)}</ol>
    <label><input type="checkbox" checked={exception} onChange={event=>setException(event.target.checked)}/> Simulate an unassigned lead</label>
    <p aria-live="polite">{exception?'A manager reviews the lead and assigns it before anyone replies.':'The sales owner checks the request and approves the response.'}</p>
  </figure>;
}

export function Example({slug}:{slug:string}){
  switch(slug) {
    case 'sales-growth-mentoring': return <Pipeline/>;
    case 'brand-build': return <Message/>;
    case 'recruit': return <Hiring/>;
    case 'skill-build': return <Practice/>;
    default: return <Workflow/>;
  }
}
