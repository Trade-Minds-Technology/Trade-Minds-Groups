'use client';
import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { ResourceCards } from './ResourceCards';
import { assetPath } from '@/lib/site';
import { useHydrated } from './useHydrated';
import { SaveReport } from './Resources';
import { checklists, tools, type ToolId } from '@/content/tools';
import { count, money, salesFunnel, stagnationCost, type Failure, type Result } from '@/lib/tools';
import s from './forms.module.css';

type Currency = Parameters<typeof money>[1];
const currencies: [Currency, string][] = [['INR', '₹ Indian rupee'], ['USD', '$ US dollar'], ['GBP', '£ Pound sterling'], ['EUR', '€ Euro'], ['AED', 'AED dirham'], ['SGD','Singapore dollar'], ['AUD','Australian dollar']];

const subscribe = (cb: () => void) => { addEventListener('hashchange', cb); addEventListener('popstate', cb); return () => { removeEventListener('hashchange', cb); removeEventListener('popstate', cb); }; };

export function ToolLibrary() {
  const ready = useHydrated();
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => '');
  const [filter, setFilter] = useState('All');
  const current = (tools.find((t) => t.id === hash)?.id ?? 'cost') as ToolId;
  useEffect(() => {
    if (tools.some((t) => t.id === hash)) document.getElementById('tool')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash]);
  const tool = tools.find((t) => t.id === current)!;
  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter resources">
        {['All', 'Calculator', 'Checklist', 'Self-check'].map(option => <button type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option === 'All' ? 'All tools' : option + 's'}</button>)}
        <Link href="#worksheets" className="link">Planning templates</Link>
        <Link href="/assessment" className="link">Growth assessment</Link>
      </div>
      <section className="chapter library-cards" data-design="05" data-section="14" id="insights" aria-label="Growth tools">
        <ResourceCards current={current} items={[
          ...(filter==='All'?[{id:'growth',title:'Business growth',type:'Assessment',blurb:'Review twelve areas of your business.',icon:'compass',href:assetPath('/assessment')}]:[]),
          ...tools.filter(t=>filter==='All'||t.type===filter).map(t=>({...t,href:'#'+t.id,icon:({
            cost:'pie',funnel:'target',marketing:'megaphone',automation:'chip','owner-dependency':'people'
          } as Record<string,string>)[t.id]}))
        ]}/>
      </section>
      <fieldset id="tool" data-reveal="form" className={current==='cost'?s.calculator:s.panel} disabled={!ready} aria-labelledby="tool-title" style={{minWidth:0,border:0,margin:0}}>
        {tools.filter(t=>t.id!==current).map(item=><span key={item.id} id={item.id}/>)}
        <div id={current} className={current==='cost'?'chapter profit library-profit':undefined} data-design="05" data-section={current==='cost'?'15':undefined}>
        <div className={current==='cost'?'wrap':undefined}>
        <h2 id="tool-title">{tool.title}</h2>
        {current === 'cost' ? <Cost /> : current === 'funnel' ? <Funnel /> : <Checklist key={current} id={current} />}
        <div className={s.row}><SaveReport title={tool.title} /><Link className="link" href={`/contact?service=${tool.service}&tool=${current}`}>Discuss this with the team</Link></div>
        <p className="note">Inputs stay in this browser. Only the tool name follows you to the contact form.</p>
        </div>
        </div>
      </fieldset>
    </>
  );
}

/** Empty, or on the way to 25,00,000: not a mistake until the visitor leaves the field. */
const unfinished = (value: string) => !value.trim() || value.includes(',');

/** While a field is unfinished the last answer stays on screen, dimmed, so a number can be cleared and typed again. */
function useScenario<V extends Record<string, string>, R>(defaults: V, work: (v: V) => Result<R> | Failure) {
  const [v, setV] = useState(defaults);
  const [last, setLast] = useState(() => work(defaults));
  const now = work(v);
  const errors = now.ok ? {} : now.errors;
  const pending = Object.keys(errors).length > 0 && Object.keys(errors).every((k) => unfinished(v[k]));
  const change = (next: V) => { const r = work(next); setV(next); if (r.ok) setLast(r); };
  return { v, errors, pending, shown: pending ? last : now, set: (k: keyof V) => (x: string) => change({ ...v, [k]: x }), reset: () => change(defaults) };
}

function Field({ label, name, value, onChange, error, suffix }: { label: string; name: string; value: string; onChange: (v: string) => void; error?: string; suffix?: string }) {
  // an unfinished field reports its error once the visitor leaves it; a wrong value reports it at once
  const [left, setLeft] = useState(false);
  const shown = left || !unfinished(value) ? error : undefined;
  return (
    <div className={s.field}>
      <label htmlFor={`t-${name}`}>{label}{suffix ? ` (${suffix})` : ''}</label>
      <input id={`t-${name}`} name={name} inputMode="decimal" value={value} onChange={(e) => { setLeft(false); onChange(e.target.value); }} onBlur={() => setLeft(true)} aria-invalid={!!shown} aria-describedby={shown ? `${name}-error` : undefined} />
      {/* its line is reserved while it waits, so the buttons below do not move at the moment they are pressed */}
      {error && <span key={shown ? 'on' : 'off'} className={s.error} id={`${name}-error`} role={shown ? 'alert' : undefined} style={shown ? undefined : { visibility: 'hidden' }}>{error}</span>}
    </div>
  );
}

const costDefaults = { profit: '2000000', rate: '20', years: '3' };
export function Cost() {
  const { v, set, reset, errors, pending, shown: r } = useScenario(costDefaults, stagnationCost);
  const [currency, setCurrency] = useState<Currency>('INR');
  return (
    <>
      <p>What would it mean if profit grew each year instead of staying flat?</p>
      <div className={s.grid}>
        <Field name="profit" label="Current annual profit" value={v.profit} onChange={set('profit')} error={errors.profit} />
        <label className={s.field}>Currency (no conversion)<select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>{currencies.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
        <Field name="rate" label="Assumed yearly improvement" suffix="%" value={v.rate} onChange={set('rate')} error={errors.rate} />
        <Field name="years" label="Years, 1 to 10" value={v.years} onChange={set('years')} error={errors.years} />
      </div>
      <div className={s.row}><button type="button" className="btn quiet" onClick={() => { reset(); setCurrency('INR'); }}>Reset values</button></div>
      {r.ok && (
        <div className={s.results} aria-live="polite" data-pending={pending || undefined}>
          <p className="note">Difference over {r.value.years.length} {r.value.years.length === 1 ? 'year' : 'years'} in this scenario</p>
          <p className={s.figure} data-testid="gap">{money(r.value.gap, currency)}</p>
          <ul className={s.bars}>
            {([['Profit stays flat', r.value.flat, 'muted'], ['With the assumed improvement', r.value.total, '']] as const).map(([label, n, cls]) => (
              <li key={label}><span>{label}<b>{money(n, currency)}</b></span><i className={cls ? s.muted : undefined} style={{ width: `${(n / Math.max(r.value.total, r.value.flat, 1)) * 100}%` }} /></li>
            ))}
          </ul>
          <div className={s.table} tabIndex={0} role="region" aria-label="Scenario profit by year"><table><thead><tr><th scope="col">Year</th><th scope="col">Scenario profit</th></tr></thead><tbody>{r.value.years.map((y) => <tr key={y.year}><th scope="row">{y.year}</th><td>{money(y.profit, currency)}</td></tr>)}</tbody></table></div>
          <p className="note" style={{ marginTop: 10 }}>An illustration from your assumptions, not a forecast or a promised result.</p>
        </div>
      )}
    </>
  );
}

const funnelDefaults = { enquiries: '200', qualification: '50', conversion: '20', orderValue: '' };
export function Funnel() {
  const { v, set, reset, errors, pending, shown: r } = useScenario(funnelDefaults, salesFunnel);
  const [currency, setCurrency] = useState<Currency>('INR');
  return (
    <>
      <p>Change one rate to see its effect on customers each month.</p>
      <div className={s.grid}>
        <Field name="enquiries" label="Enquiries per month" value={v.enquiries} onChange={set('enquiries')} error={errors.enquiries} />
        <Field name="qualification" label="Qualified" suffix="%" value={v.qualification} onChange={set('qualification')} error={errors.qualification} />
        <Field name="conversion" label="Qualified who buy" suffix="%" value={v.conversion} onChange={set('conversion')} error={errors.conversion} />
        <Field name="orderValue" label="Average order value, optional" value={v.orderValue} onChange={set('orderValue')} error={errors.orderValue} />
        <label className={s.field}>Currency (no conversion)<select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>{currencies.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
      </div>
      <div className={s.row}><button type="button" className="btn quiet" onClick={() => { reset(); setCurrency('INR'); }}>Reset values</button></div>
      {r.ok && (
        <div className={s.results} aria-live="polite" data-pending={pending || undefined}>
          <p className="note">Customers per month in this scenario</p>
          <p className={s.figure} data-testid="customers">{count(r.value.customers)}</p>
          <ul className={s.bars}>
            {([['Enquiries', r.value.enquiries], ['Qualified', r.value.qualified], ['Customers', r.value.customers]] as const).map(([label, n]) => <li key={label}><span>{label}<b>{count(n)}</b></span><i style={{ width: `${(n / Math.max(r.value.enquiries, 1)) * 100}%` }} /></li>)}
          </ul>
          {r.value.revenue !== null && <p>Scenario order value per month: <strong>{money(r.value.revenue, currency)}</strong></p>}
          <p className="note">Figures are shown to one decimal place. A scenario, not a revenue forecast.</p>
        </div>
      )}
    </>
  );
}

const handovers = [
  ['Marketing', 'Capture the enquiry, source and contact permission. A person checks possible duplicates.'],
  ['Sales', 'Assign an owner and a follow-up date. A manager reviews unusual discounts before the quote goes out.'],
  ['Support', 'Log open questions. Escalate unanswered requests to the named lead.'],
  ['Fulfilment', 'Send confirmed orders to operations. Check stock and flag exceptions before dispatch.'],
] as const;

export function Checklist({ id }: { id: keyof typeof checklists }) {
  const list = checklists[id];
  const [done, setDone] = useState<number[]>([]);
  const dependency = id === 'owner-dependency';
  const gaps = list.items.filter((_, i) => (dependency ? done.includes(i) : !done.includes(i)));
  return (
    <>
      {id === 'automation' && <div className={s.example}>
        <h3>From enquiry to delivery</h3>
        <p>Use the checklist to see which handovers have a documented process.</p>
        <ol>{handovers.map(([stage,detail],i) => <li key={stage} data-ready={done.includes(i+1)}>
          <strong>{stage}</strong><span>{done.includes(i+1) ? 'Process in place' : 'To review'}</span><p>{detail}</p>
        </li>)}</ol>
      </div>}
      <fieldset className={s.group}>
        <legend>{list.question}</legend>
        {list.items.map(([label], i) => <label key={label} className={s.check} style={{ paddingBlock: 6 }}><input type="checkbox" checked={done.includes(i)} onChange={() => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))} />{label}</label>)}
      </fieldset>
      <div className={s.status} role="status">
        <p><strong>{done.length} of {list.items.length} ticked.</strong>{dependency ? ' Self-reported; not a validated diagnosis.' : ''}</p>
        {done.length === 0 ? <p>Tick the items to see suggested next steps.</p> : gaps.length === 0 ? <p>{dependency ? 'Nothing left to tick: nearly everything runs through you. Start with approvals and lead follow-up.' : 'Every item is in place. Review them on a fixed rhythm.'}</p>
          : <><p>Suggested priorities</p><ul className={s.list}>{gaps.slice(0, 3).map(([label, action]) => <li key={label}>{action}</li>)}</ul></>}
      </div>
      <div className={s.row}><button type="button" className="btn quiet" onClick={() => setDone([])} aria-disabled={!done.length}>Reset</button>
        {dependency && <Link className="link" href="/assessment">Review all twelve areas</Link>}
        {id === 'automation' && <Link className="link" href="/solutions/business-management-systems#systems">Compare system workflows</Link>}
      </div>
    </>
  );
}
