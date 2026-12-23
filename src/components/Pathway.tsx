'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icon';
import type { Pathway as Model } from '@/content/paths';
import s from './Pathway.module.css';

export function Pathway({ model, variant }: { model: Model; variant: string }) {
  const [index, choose] = useState(0);
  const [stage, detail] = model.steps[index];
  return <div className={s.path} data-reveal="path" data-division-model={variant}>
    <h3>{model.name}</h3>
    <div className={s.steps} role="group" aria-label={model.name}
      onKeyDown={e => {
        const shift = ({ArrowLeft:-1, ArrowRight:1, ArrowUp:-1, ArrowDown:1})[e.key];
        if (!shift) return;
        e.preventDefault();
        const buttons = Array.from(e.currentTarget.querySelectorAll('button'));
        const next = (buttons.indexOf(e.target as HTMLButtonElement) + shift + buttons.length) % buttons.length;
        choose(next);
        buttons[next].focus();
      }}>
      {model.steps.map(([name], i) => <button type="button" key={name} aria-pressed={index === i} onClick={() => choose(i)}>{name}</button>)}
    </div>
    <div className={s.rail}><i style={{transform: 'scaleX(' + (index + 1) / model.steps.length + ')'}} /></div>
    <div className={s.content}>
      <div aria-live="polite"><div key={stage} className={s.step}><h4>0{index + 1} · {stage}</h4><p>{detail}</p></div></div>
      <div><p>{model.note}</p><Link href={model.link}>{model.action}<Icon name="arrow" size={18} /></Link></div>
    </div>
  </div>;
}
