'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { regions } from '@/content/regions';
import { assessment } from '@/content/tools';
import { SaveReport } from './Resources';
import s from './forms.module.css';

interface Draft { step: number; context: Record<string, string>; answers: (number | null)[] }
const empty = (): Draft => ({ step: 0, context: {}, answers: assessment.areas.map(() => null) });
const KEY = 'tmg.review.v1';
const total = assessment.areas.length;

function stored(): Draft {
  try { const d = JSON.parse(sessionStorage.getItem(KEY) ?? '') as Draft; if (d.answers?.length === total) return d; } catch { /* storage unavailable or empty */ }
  return empty();
}

const noop = () => () => {};
export function Assessment() {
  const client = useSyncExternalStore(noop, () => true, () => false);
  // The first step is server-rendered so the page does not jump; saved answers are picked up after hydration.
  return client ? <Flow key="live" live /> : <Flow key="static" live={false} />;
}

/** Step 0 is context, 1–12 are the areas and 13 is the guidance. Answers never leave the browser. */
function Flow({ live }: { live: boolean }) {
  const [draft, setDraft] = useState(() => (live ? stored() : empty()));
  const [error, setError] = useState('');
  const [asking, setAsking] = useState(false);
  const head = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (!live) return; try { sessionStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* private mode: answers last for this visit */ } }, [draft, live]);
  useEffect(() => {
    if (!live) return;
    history.replaceState({ ...history.state, review: draft.step }, '');
    const pop = (e: PopStateEvent) => { if (typeof e.state?.review === 'number') { moved.current = true; setError(''); setAsking(false); setDraft((d) => ({ ...d, step: e.state.review })); } };
    addEventListener('popstate', pop);
    return () => removeEventListener('popstate', pop);
    // the first entry is recorded once; later steps push their own
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!moved.current) return;
    head.current?.focus({ preventScroll: true });
    // two frames later the new step has its height; keep its question on screen
    let second = 0;
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(() => head.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second); };
  }, [draft.step]);

  const go = (step: number) => {
    moved.current = true; setError(''); setAsking(false);
    history.pushState({ ...history.state, review: step }, '');
    setDraft((d) => ({ ...d, step }));
  };
  const { step, answers, context } = draft;
  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step >= 1 && step <= total && answers[step - 1] === null) { setError('Choose the answer that is closest, then continue.'); return; }
    go(step + 1);
  };
  // answers cannot be brought back, so the first press asks and the second clears them
  const reset = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail > 1) return;
    // Safari does not focus a pressed button; without focus, moving away would not take the question back
    // (the mouse-down below is held back for the same reason: Safari would drop the focus before the second click)
    if (!asking && answers.some((a) => a !== null)) { e.currentTarget.focus(); setAsking(true); return; }
    setAsking(false); setDraft(empty()); moved.current = true; setError('');
    history.pushState({ ...history.state, review: 0 }, '');
  };
  const again = asking ? 'Clear all?' : 'Start again';
  const resetProps = {
    onClick: reset, onBlur: () => setAsking(false),
    onMouseDown: (e: React.MouseEvent) => e.preventDefault(),
    // holding Enter must not answer the question it has just asked
    onKeyDown: (e: React.KeyboardEvent) => { if (e.repeat) e.preventDefault(); },
  };

  if (step > total) {
    const flagged = assessment.areas.map(([name], i) => ({ name, value: answers[i] ?? 0, i })).filter((a) => answers[a.i] !== null);
    const weak = flagged.filter((a) => a.value <= 1);
    const partly = flagged.filter((a) => a.value === 2);
    const strong = flagged.filter((a) => a.value >= 3);
    return (
      <div className={s.panel}>
        <div ref={head} tabIndex={-1}><h2>Your self-review</h2></div>
        <p>These are your own answers grouped for discussion. Use them to decide what to investigate with your team. A detailed diagnosis can help identify the causes.</p>
        {[['Start here: you marked these as weak', weak], ['Worth a closer look', partly], ['Working for you', strong]].map(([title, list]) => (list as typeof flagged).length > 0 && (
          <section key={title as string} style={{ marginTop: 20 }}><h3>{title as string}</h3><ul className={s.list}>{(list as typeof flagged).map((a) => <li key={a.name}>{a.name}: <em>{assessment.scale[a.value].toLowerCase()}</em></li>)}</ul></section>
        ))}
        <p className={s.status}>{weak.length ? `Pick one area above, name an owner and agree what "better" looks like in 30 days.` : 'Nothing is marked as weak. Choose the area that would matter most if it improved.'}</p>
        <details className={s.responseChart}>
          <summary>Review all twelve answers</summary>
          <ol>{flagged.map(a => <li key={a.name}><strong>{a.name}</strong><span>{assessment.scale[a.value]}</span><i aria-hidden="true" style={{width: ((a.value+1)*20)+'%'}} /></li>)}</ol>
        </details>
        <div className={s.row}>
          <SaveReport title="Business growth self-review" rows={['Personal reflection · ' + assessment.version, ...Object.values(context).filter(Boolean), ...flagged.map(a=>a.name+' — '+assessment.scale[a.value]), '', 'Take one area to your next review. Set an owner, a deadline and a measure of progress.']} />
          <button type="button" className="btn quiet" onClick={() => go(total)}>Back to the last question</button>
          <button type="button" className="btn quiet" {...resetProps}>{again}</button>
          <Link className="btn" href="/contact?service=trade-minds-one&tool=assessment">Book a diagnostic discussion</Link>
        </div>
      </div>
    );
  }

  return (
    <form className={s.panel} onSubmit={next} noValidate>
      <div className={s.progress} role="progressbar" aria-label="Self-review progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step}><i style={{ width: `${(step / total) * 100}%` }} /></div>
      <div ref={head} tabIndex={-1}><p className="label">{step === 0 ? 'Before you start (optional)' : `Area ${step} of ${total}`}</p></div>
      {step === 0 ? (
        <div className={s.grid}>
          {[['region', 'Where do you operate?', regions], ['industry', 'Industry', ['Real estate', 'Trading and distribution', 'Textiles and apparel', 'Manufacturing', 'Services', 'Other']], ['size', 'Team size', ['1–10', '11–50', '51–200', 'Over 200']], ['goal', 'Main objective', ['More customers', 'Better profit', 'A stronger team', 'Less owner dependency', 'Better systems']]].map(([key, label, options]) => (
            <label key={key as string} className={s.field}>{label as string}
              <select value={context[key as string] ?? ''} onChange={(e) => setDraft((d) => ({ ...d, context: { ...d.context, [key as string]: e.target.value } }))}>
                <option value="">Prefer not to say</option>{(options as string[]).map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>
      ) : (
        <fieldset className={s.options} aria-describedby={error ? 'review-error' : undefined}>
          <legend><small style={{ display: 'block', fontSize: '.85rem', color: 'var(--muted)', letterSpacing: 0 }}>{assessment.areas[step - 1][0]}</small>{assessment.areas[step - 1][1]}</legend>
          {assessment.scale.map((label, value) => (
            <label key={label}><input type="radio" name={`area-${step}`} checked={answers[step - 1] === value} onChange={() => { setError(''); setDraft((d) => ({ ...d, answers: d.answers.map((a, i) => (i === step - 1 ? value : a)) })); }} />{label}</label>
          ))}
        </fieldset>
      )}
      {error && <p className={s.error} id="review-error" role="alert" style={{ marginTop: 12 }}>{error}</p>}
      <div className={s.row}>
        {step > 0 && <button type="button" className="btn quiet" onClick={() => go(step - 1)}>Back</button>}
        {step > 0 && <button type="button" className="link" style={{ background: 'none', border: 0, color: 'var(--link)' }} {...resetProps}>{again}</button>}
        <button type="submit" className="btn">{step === 0 ? 'Start the 12 questions' : step === total ? 'See my guidance' : 'Next'}</button>
      </div>
    </form>
  );
}
