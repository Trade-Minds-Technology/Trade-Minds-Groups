'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ninety } from '@/content/one';
import { Icon } from './Icon';
import s from './OnePreview.module.css';

const steps = [
  { name: 'Diagnose', icon: 'compass', title: 'A baseline and priority map', text: ninety[0].detail, anchor: 'method', link: 'See the method' },
  { name: 'Implement', icon: 'steps', title: 'Named owners put changes to work', text: ninety[2].detail, anchor: 'roadmap', link: 'See the roadmap' },
  { name: 'Review', icon: 'loop', title: 'Every 7, 15 and 30 days', text: 'Quick progress checks, deeper coordination and a full business results review.', anchor: 'responsibilities', link: 'See who does what' },
];

const capacities = [
  ['Coaching & mentoring', 'compass', 'Set the direction', 'Your coach helps the owner choose priorities and checks progress with the team.'],
  ['Marketing', 'megaphone', 'Bring the right buyers in', 'Give campaigns a clear audience, offer and measure of lead quality.'],
  ['Sales', 'target', 'Convert with consistency', 'Define a follow-up process and review each opportunity with its owner.'],
  ['Team & HR', 'people', 'Give people clear roles', 'Connect hiring, performance goals and practical training to the work.'],
  ['CRM & automation', 'chip', 'Make the work visible', 'Map the process, choose what to automate and keep human review in place.'],
].map(([name, icon, title, text]) => ({ name, icon, title, text, anchor: 'capacities', link: 'All five' }));
export function OnePreview({ full = false, onCapacityChange, activeIndex }: {full?: boolean; onCapacityChange?: (index:number)=>void; activeIndex?: number}) {
  const [local, setActive] = useState(0);
  const active = activeIndex ?? local;
  const [phase, setPhase] = useState<number | null>(null);
  const wheel = useRef<HTMLDivElement>(null);

  // Below the fold, the orbit assembles once as it comes into view.
  useEffect(() => {
    const el = wheel.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!el || el.getBoundingClientRect().top < innerHeight || motion.matches) return;
    el.setAttribute('data-waiting', '');
    const show = () => { el.removeAttribute('data-waiting'); io.disconnect(); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) show(); }, { threshold: .25 });
    io.observe(el);
    addEventListener('beforeprint', show);
    el.addEventListener('focusin', show);
    motion.addEventListener('change', show);
    return () => { show(); removeEventListener('beforeprint', show); el.removeEventListener('focusin', show); motion.removeEventListener('change', show); };
  }, []);

  const select = (i: number) => { setPhase(null); setActive(i); onCapacityChange?.(i); };
  const move = (from: number, step: number) => {
    const next = (from + step + capacities.length) % capacities.length;
    select(next);
    wheel.current?.querySelectorAll<HTMLButtonElement>('button')[next].focus();
  };
  const current = phase === null ? capacities[active] : steps[phase];

  return (
    <div className={`wrap ${s.grid}`}>
      <div data-reveal>
        <p className="label">{full ? 'Five capacities' : 'Trade Minds ONE · Profit Acceleration System'}</p>
        <h2 id={full ? 'capacities-title' : 'one-title'}>{full ? <>What the programme <em>strengthens.</em></> : <>From stuck <em>to scalable.</em></>}</h2>
        <p className={s.intro}>{full ? 'Weakness in one capacity reduces the performance of the complete growth system. Select a capacity to see its purpose and framework below.' : 'One coach, one strategy and five connected capacities.'}</p>
        <div className={s.card} aria-live="polite">
          <div key={current.name}>
            <span className={s.step}>0{(phase ?? active) + 1} / 0{phase === null ? capacities.length : steps.length} · {current.name}{(!full || phase !== null) && <Link href={`/solutions/trade-minds-one#${current.anchor}`}>{current.link}<Icon name="diagonal" /></Link>}</span>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
          </div>
        </div>
        {!full && <p className="capacity-note">Divisions are our specialist teams. Capacities are what they help you build. The first 90 days begin with a diagnosis.</p>}
        {!full && <div className={s.plan}>
          {steps.map((step, i) => <button key={step.name} type="button" aria-pressed={phase === i} onClick={() => setPhase(phase === i ? null : i)}>{step.name}</button>)}
        </div>}
        <Link className="btn" href={full ? '#frameworks' : '/solutions/trade-minds-one'}>{full ? 'Explore this framework' : 'Explore Trade Minds ONE'}<Icon name="arrow" /></Link>
      </div>
      <div ref={wheel} className={s.wheel} role="group" aria-label="Five capacities of Trade Minds ONE" data-step={active}
        onKeyDown={(e) => { const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (by) { e.preventDefault(); move(Array.from(e.currentTarget.querySelectorAll('button')).indexOf(e.target as HTMLButtonElement), by); } }}>
        <i /><i /><i />
        <span className={s.core} aria-hidden="true"><img src="/brand/trade-minds.webp" alt="" width={180} height={161} loading="lazy" /><strong>Business<br />outcomes</strong></span>
        {capacities.map((x, i) => <button key={x.name} type="button" aria-pressed={phase === null && i === active} onClick={() => select(i)}><Icon name={x.icon} />{x.name}</button>)}
      </div>
    </div>
  );
}
