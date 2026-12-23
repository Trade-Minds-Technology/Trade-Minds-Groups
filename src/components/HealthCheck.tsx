'use client';
import { useState } from 'react';
import s from './pages.module.css';

export function HealthCheck({ groups, showThreshold=false }: { groups: [string, string[]][]; showThreshold?: boolean }) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (c: string) => setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  return (
    <>
      <div className={s.health}>
        {groups.map(([name, list]) => <fieldset key={name}><legend>{name}</legend>{list.map((c) => <label key={c}><input type="checkbox" checked={picked.includes(c)} onChange={() => toggle(c)} />{c}</label>)}</fieldset>)}
      </div>
      <p className="notice" role="status" tabIndex={-1} style={{ marginTop: 18 }}>
        {picked.length === 0 ? 'Tick the challenges you recognise. Your choices stay on this page.' : `You ticked ${picked.length} of ${groups.reduce((n,[,items])=>n+items.length,0)}. This is your own view, not a diagnosis. Bring these to the first conversation.`}
        {showThreshold && picked.length >= 5 && <strong> Five or more challenges may indicate missing growth capacities. Start with a business growth assessment.</strong>}
        {picked.length > 0 && <> <button type="button" onClick={(e) => { e.currentTarget.closest<HTMLElement>('[role="status"]')?.focus(); setPicked([]); }} style={{ background: 'none', border: 0, color: 'var(--link)', textDecoration: 'underline', minHeight: 24 }}>Clear</button></>}
      </p>
    </>
  );
}
