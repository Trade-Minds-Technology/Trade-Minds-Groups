'use client';
import { useEffect, useRef, useState } from 'react';
import s from './Roadmap.module.css';
import { stepKeys } from './stepKeys';

interface Phase { when: string; name: string; detail: string; output?: string }

/** The active milestone follows the scroll position; any milestone can also be chosen by hand. */
export function Roadmap({ phases, label, chart=false }: { phases: Phase[]; label: string; chart?: boolean }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const manual = useRef(0);
  useEffect(() => {
    // Track viewport height directly, including short landscape screens.
    let frame = 0;
    function update() {
      frame = 0;
      if (Date.now() < manual.current) return;
      const items = refs.current;
      const first = items[0]?.getBoundingClientRect();
      const last = items.at(-1)?.getBoundingClientRect();
      if (!first || !last || first.top > innerHeight || last.bottom < 0) return;
      const line = innerHeight * 0.48;
      const i = items.findIndex(el => el && el.getBoundingClientRect().bottom >= line);
      setActive(i === -1 ? items.length - 1 : i);
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <>
    {chart&&<div className={s.year}>
      <div aria-label="Twelve-month phases" role="group" onKeyDown={stepKeys}>{phases.map((phase,i)=><button key={phase.name} style={{flex:[1,2,3,3,2,1][i]}} aria-pressed={active===i}
        type="button" aria-label={'Phase '+(i+1)+' · '+phase.name} onClick={()=>{manual.current=Date.now()+3000;setActive(i);}}>{i+1}</button>)}</div>
      <span aria-live="polite">{phases[active].when} · {phases[active].name}<small key={active}>{phases[active].detail}</small></span>
    </div>}
    <ol className={s.list} aria-label={label}>
      {phases.map((p, i) => (
        <li key={p.when} ref={(el) => { refs.current[i] = el; }} className={i === active ? s.on : undefined}>
          <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => { manual.current = Date.now() + 1500; setActive(i); }}>
            <small>{p.when}</small><strong>{p.name}</strong><span>{p.detail}</span>{p.output && <span><b>What you receive</b> · {p.output}</span>}
          </button>
        </li>
      ))}
    </ol></>
  );
}
