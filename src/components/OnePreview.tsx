'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { stepKeys } from './stepKeys';
import { assetPath } from '@/lib/site';
import s from './OnePreview.module.css';

const capacities = [
  ['Coaching & mentoring', 'compass', 'Set the direction', 'Your coach helps the owner choose priorities and checks progress with the team.'],
  ['Marketing', 'megaphone', 'Bring the right buyers in', 'Give campaigns a clear audience, offer and measure of lead quality.'],
  ['Sales', 'target', 'Convert with consistency', 'Define a follow-up process and review each opportunity with its owner.'],
  ['Team & HR', 'people', 'Give people clear roles', 'Connect hiring, performance goals and practical training to the work.'],
  ['CRM & automation', 'chip', 'Make the work visible', 'Map the process, choose what to automate and keep human review in place.'],
].map(([name, icon, title, text]) => ({ name, icon, title, text, anchor: 'capacities', link: 'All five' }));
/** One selector for the homepage introduction and the detailed programme. */
export function CapacityOrbit({ active, select, detailed = false }: {
  active: number;
  select: (index: number) => void;
  detailed?: boolean;
}) {
  const wheel = useRef<HTMLDivElement>(null);

  // Below the fold, the orbit assembles once as it comes into view.
  useEffect(() => {
    const el = wheel.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!el || !('IntersectionObserver' in window) || el.getBoundingClientRect().top < innerHeight || motion.matches) return;
    el.setAttribute('data-waiting', '');
    const show = () => { el.removeAttribute('data-waiting'); io.disconnect(); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) show(); }, { threshold: .25 });
    io.observe(el);
    addEventListener('beforeprint', show);
    el.addEventListener('focusin', show);
    motion.addEventListener('change', show);
    return () => { show(); removeEventListener('beforeprint', show); el.removeEventListener('focusin', show); motion.removeEventListener('change', show); };
  }, []);


  return (
    <div ref={wheel} className={s.wheel} role="group" aria-label="Five capacities of Trade Minds ONE"
      data-step={active} data-detailed={detailed || undefined} onKeyDown={stepKeys}>
      <i/><i/><i/>
      {detailed && <svg className={s.links} viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <path d="M200 40 342 152 300 336 100 336 58 152Z" stroke="#96bcff" strokeOpacity=".4" strokeDasharray="3 6"/>
        {[[200,40],[342,152],[300,336],[100,336],[58,152]].map(([x,y],i)=>
          <g key={i}>
            <path d={'M200 200 L'+x+' '+y} stroke={active===i?'#79e9ff':'#99afff'} strokeOpacity={active===i?1:.55} strokeWidth={active===i?2:1}/>
            {active===i && <path className={s.pulse} d={'M200 200 L'+x+' '+y} pathLength="1" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>}
          </g>)}
      </svg>}
      <span className={s.core} aria-hidden="true">
        {detailed ? <><strong>ONE</strong><small>Growth system</small></> :
          <><img src={assetPath('/brand/trade-minds.webp')} alt="" width={180} height={161} loading="lazy"/><strong>Business<br/>outcomes</strong></>}
      </span>
      {capacities.map((x,i)=><button key={x.name} type="button" aria-pressed={i===active}
        aria-controls={detailed?'capacity-summary':undefined} onClick={()=>select(i)}>
        <Icon name={x.icon}/>{x.name}
      </button>)}
    </div>
  );
}

export function OnePreview() {
  const [active, setActive] = useState(0);
  const current = capacities[active];

  return (
    <div className={`wrap ${s.grid}`}>
      <div data-reveal>
        <p className="label">Trade Minds ONE · Profit Acceleration System</p>
        <h2 id="one-title">From stuck <em>to scalable.</em></h2>
        <p className={s.intro}>One coach helps your marketing, sales, people and systems teams work towards the same business goal.</p>
        <div className={s.card} aria-live="polite">
          <div key={current.name}>
            <span className={s.step}>0{active + 1} / 0{capacities.length} · {current.name}<Link href={`/solutions/trade-minds-one#${current.anchor}`}>{current.link}<Icon name="diagonal" /></Link></span>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
          </div>
        </div>
        <Link className="btn" href="/solutions/trade-minds-one">Explore Trade Minds ONE<Icon name="arrow" /></Link>
      </div>
      <CapacityOrbit active={active} select={setActive}/>
    </div>
  );
}
