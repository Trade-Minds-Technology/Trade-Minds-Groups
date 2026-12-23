'use client';
import { useState } from 'react';
import Link from 'next/link';
import s from './forms.module.css';

function download(title: string, rows: string[]) {
  const url = URL.createObjectURL(new Blob([['Trade Minds Groups', title, '', ...rows].join('\r\n')], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'trade-minds-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SaveReport({ title, rows }: {title:string; rows?:string[]}) {
  return <button type="button" className="btn quiet" onClick={e => {
    const panel = e.currentTarget.closest('#tool, [data-tool-panel]');
    if (rows) return download(title,rows);
    if (!panel) return;
    const invalid = panel.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (invalid) { invalid.focus(); return; }
    const fields = Array.from(panel.querySelectorAll('input,select')).map(el => {
      const input = el as HTMLInputElement | HTMLSelectElement;
      const label = input instanceof HTMLSelectElement ? 'Currency' : input.labels?.[0]?.innerText.trim() ?? input.name;
      const value = input instanceof HTMLInputElement && input.type === 'checkbox' ? (input.checked ? 'Yes' : 'No') : input.value;
      return label + ' — ' + value;
    });
    const outcome = (panel.querySelector('[aria-live], [role="status"]') as HTMLElement | null)?.innerText;
    download(title,[...fields, '', outcome || 'Review the inputs before using this scenario.', '', 'For discussion only. Results depend on your own inputs.']);
  }}>Save my summary</button>;
}

const worksheets = [
  {name:'Strategic growth blueprint', intro:'Choose one goal for the next 90 days and assign the next review.', fields:['Vision for the business','Current baseline and measure','90-day goal','Days 1–21 · What needs diagnosis?','Days 22–45 · Priorities and resources','Days 46–90 · First changes','Owner and next review date']},
  {name:'Role description', intro:'Define the role before writing a job advertisement. Leave candidate information out of this worksheet.', fields:['Role title and location','Purpose of the role','Reports to','Core responsibilities','Required skills and experience','First 30-day outcomes','How performance will be reviewed']},
];

export function Worksheets() {
  const [selected, setSelected] = useState(0);
  const [drafts, setDrafts] = useState<Record<string,string>>({});
  const sheet = worksheets[selected];
  return <section className={s.panel} id="worksheets" style={{marginTop:32}} data-reveal="form">
    <p className="label">Planning resources</p>
    <h2>Turn a priority into a plan.</h2>
    <div className={s.filters} role="group" aria-label="Choose a worksheet">{worksheets.map((x,i) => <button type="button" key={x.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{x.name}</button>)}</div>
    <p>{sheet.intro} Your entries stay on this page until you download or leave.</p>
    <div className={s.grid}>{sheet.fields.map(field => <label key={field} className={s.field}>{field}<input maxLength={400} value={drafts[field] || ''} onChange={e=>setDrafts({...drafts,[field]:e.target.value})} /></label>)}</div>
    <div className={s.row}>
      <button type="button" className="btn" onClick={()=>download(sheet.name,sheet.fields.map(field => field + ' — ' + (drafts[field]?.trim() || '________________')))}>Download worksheet</button>
      <Link className="link" href={selected ? '/divisions/recruit' : '/assessment'}>{selected ? 'Explore Recruit' : 'Review your business'}</Link>
    </div>
  </section>;
}
