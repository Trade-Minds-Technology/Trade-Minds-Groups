'use client';

import { useState } from 'react';
import { useHydrated } from '@/components/useHydrated';
import { coverage, providers } from '@/content/one-catalogue';
import d from './direct.module.css';
import s from './one.module.css';

const alternatives = providers.slice(0, -1);

export function CoverageTable() {
  const [selected, setSelected] = useState(0);
  const ready = useHydrated();
  const secondary = (index: number) => ready && index < alternatives.length && index !== selected;
  // drawn marks, so they look the same on every device
  const symbols=[
    <svg key="0" viewBox="0 0 24 24"><path d="M6 12h12"/></svg>,
    <svg key="1" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 0 0 15z" fill="currentColor" stroke="none"/></svg>,
    <svg key="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.6 12.4l3 3 5.8-6.2" stroke="#fff"/></svg>,
  ];
  const meanings=['Not normally included','Limited or partial','Complete coverage'];
  return <>
    <p>See which tasks each provider typically handles. The exact scope depends on your agreement.</p>
    <ul className={s.key}>{meanings.map((text,i)=><li key={text}><b aria-hidden="true">{symbols[i]}</b> {text}</li>)}</ul>
    <div className={s.providerComparison}>
      <label className={s.providerPicker}>
        Compare Trade Minds ONE with
        <select value={selected} onChange={event => setSelected(Number(event.target.value))} disabled={!ready}>
          {alternatives.map((name, index) => <option value={index} key={name}>{name}</option>)}
        </select>
      </label>
      <div className={s.matrix} role="region" tabIndex={0} aria-label="Typical service coverage by provider" data-ready={ready}>
        <table>
          <thead>
            <tr>
              <th scope="col">Business capacity</th>
              {providers.map((name, i) => <th scope="col" key={name} data-secondary={secondary(i)}>{name}</th>)}
            </tr>
          </thead>
          <tbody>
            {coverage.map(([label, values]) => <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, i) => <td key={providers[i]} data-secondary={secondary(i)}>
                <span aria-hidden="true">{symbols[value]}</span>
                <span className="sr">{meanings[value]}</span>
              </td>)}
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
    <p className={d.takeaway}>Specialists solve one part. Trade Minds ONE connects the complete business through one coach, one strategy, five connected capacities and one growth system.</p>
  </>;
}
