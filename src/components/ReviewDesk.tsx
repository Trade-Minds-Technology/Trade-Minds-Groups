'use client';
import { useState, useSyncExternalStore } from 'react';
import { productDrafts, productFields } from '@/content/master-review';
import f from './forms.module.css';

type Revision = { slot: string; saved: string; answers: Record<string,string> };
const key = 'tmg-private-revisions-v2';
function revisions(): Revision[] {
  const data = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(data)) throw Error('Invalid record');
  return data;
}

const subscribe = () => () => {};
export function ReviewDesk() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [slot, choose] = useState(0);
  const [answers, set] = useState<Record<string,string>>({});
  const [saved, log] = useState<Revision[]>([]);
  const [message, status] = useState('');
  const [id, sector, brief] = productDrafts[slot];
  const fieldKey = (index: number) => id + '-' + index;
  const save = () => {
    try {
      const list = revisions();
      list.unshift({slot:id, saved:new Date().toISOString(), answers:Object.fromEntries(Object.entries(answers).filter(([k])=>k.startsWith(id+'-')))});
      localStorage.setItem(key, JSON.stringify(list));
      log(list); status('Draft saved in this browser. Publication is still blocked.');
    } catch { status('Could not save in this browser. The entries are still on the page.'); }
  };
  return <div className={f.panel}>
    <div className={f.filters} role="group" aria-label="Draft verification records">{productDrafts.map(([n],i) => <button key={n} type="button" aria-pressed={i === slot} onClick={()=>{choose(i);status('');}}>Product {n}</button>)}</div>
    <h3>Candidate area · {sector}</h3><p>{brief} Keep customer information and credentials out of the draft.</p>
    <div className={f.grid}>{productFields.map((label,i) => <label key={label} className={f.field}>{i+1}. {label}
      <input disabled={!ready} maxLength={500} value={answers[fieldKey(i)] || ''} onChange={e=>{set({...answers,[fieldKey(i)]:e.target.value});status('Unsaved changes');}} /></label>)}</div>
    <div className={f.row}>
      <button className="btn" type="button" disabled={!ready} onClick={save}>Save private revision</button>
      <button className="btn quiet" type="button" onClick={()=>{try { log(revisions()); status('Revisions loaded from this browser.'); } catch {status('Unable to load revisions.');}}}>Load revision history</button>
    </div>
    <p role="status" style={{marginTop:15}}>{message}</p>
    {saved.filter(item => item.slot === id).map(entry => <details key={entry.saved}>
      <summary>Product {id} · {entry.saved}</summary>
      <dl>{productFields.map((name,i)=><div key={name}><dt>{name}</dt><dd style={{overflowWrap:'anywhere'}}>{entry.answers[fieldKey(i)] || 'Pending'}</dd></div>)}</dl>
    </details>)}
  </div>;
}
