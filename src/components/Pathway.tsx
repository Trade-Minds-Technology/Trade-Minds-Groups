'use client';

import { useState, type CSSProperties } from 'react';
import { Icon } from './Icon';
import { stepKeys } from './stepKeys';
import type { Pathway as Model } from '@/content/paths';
import type { Step } from '@/content/divisions';
import s from './Pathway.module.css';

const scenes: Record<string, { label: string; icons: string[]; phases?: number[] }> = {
  'sales-growth-mentoring': {
    label: 'Sales review', icons: ['compass','pie','target','trend','layers','bolt','list','steps'],
    phases: [0,0,0,1,1,2,3,3],
  },
  'brand-build': { label: 'Brand positioning', icons: ['signal','target','layers','check','megaphone','trend'] },
  recruit: { label: 'Recruitment', icons: ['list','signal','people','check'], phases: [0,1,2,3] },
  'skill-build': { label: 'Applied training', icons: ['layers','steps','cap'], phases: [0,1,2] },
  technologies: { label: 'Business systems', icons: ['megaphone','target','signal','layers'] },
};

const num = (n: number) => String(n).padStart(2,'0');

// The drawing is decorative. Every step is an actual button with a visible name.
function Diagram({variant, index}: {variant: string; index: number}) {
  if (variant === 'sales-growth-mentoring') return <>
    <svg className={s.dial} viewBox="0 0 400 400" aria-hidden="true" fill="none">
      <circle cx="200" cy="200" r="193" stroke="#99ceff" strokeDasharray="1 7" opacity=".6" />
      <circle cx="200" cy="200" r="157" stroke="#888bf4" strokeWidth="2" />
      <circle cx="200" cy="200" r="113" stroke="#aeceff" strokeDasharray="3 8" opacity=".55" />
      <circle cx="200" cy="200" r="88" stroke="#94c6ff" strokeOpacity=".23" strokeWidth="6" />
      <circle className={s.gauge} cx="200" cy="200" r="88" transform="rotate(-90 200 200)" pathLength="8"
        stroke="#85edff" strokeWidth="6" strokeLinecap="round" strokeDasharray="8" strokeDashoffset={7-index} />
    </svg>
    <span className={s.core} aria-hidden="true"><strong>{num(index+1)}</strong>of 08</span>
  </>;
  if (variant==='technologies') return <>
    <svg className={s.circuit} viewBox="0 0 400 320" aria-hidden="true" fill="none">
      {['M200 160H92Q68 160 68 136V64','M200 160V88Q200 64 224 64H332',
        'M200 160V232Q200 256 224 256H332','M200 160H92Q68 160 68 184V256'].map((d,i)=>
        <g key={d} strokeLinecap="round">
          <path d={d} stroke={i===index?'#71ddfa':'#6f99d2'} strokeWidth={i===index?3:1.4}/>
          {i===index && <path className={s.packet} d={d} pathLength="1" stroke="#fff" strokeWidth="6"/>}
        </g>)}
    </svg>
    <span className={s.core} aria-hidden="true"><Icon name="chip" /><strong>CRM</strong></span>
  </>;
  if (variant==='recruit') return <svg className={s.circuit} viewBox="0 0 400 320" aria-hidden="true" fill="none">
    <path d="M88 73H312V247H88" stroke="#aecbff" strokeOpacity=".65" strokeWidth="2" strokeDasharray="4 5"/>
    <path className={s.gauge} d="M88 73H312V247H88" pathLength="3" strokeDasharray="3" strokeDashoffset={3-index} stroke="#82ecff" strokeWidth="3"/>
  </svg>;
  return null;
}

export function Pathway({ model, variant, engagement }: { model: Model; variant: string; engagement: Step[] }) {
  const [index, choose] = useState(0);
  const [stage, detail] = model.steps[index];
  const scene = scenes[variant];
  const phase = scene.phases ? engagement[scene.phases[index]] : null;
  return <section className={s.path} id="framework" data-division-model={variant} data-sequence="" aria-labelledby="model-title">
    <div className={'wrap '+s.layout} data-reveal="path">
      <div className={s.intro}>
        <h2 className="label">{scene.label}</h2>
        <h3 id="model-title">{model.name}</h3>
        <p>Choose a {variant==='skill-build'?'level':variant==='technologies'?'function':'stage'} to explore.</p>
      </div>
      <div className={s.art}>
        <div className={s.steps} role="group" aria-label={model.name} onKeyDown={stepKeys}>
          <Diagram variant={variant} index={index} />
          {model.steps.map(([name],i)=><button key={name} type="button" style={{'--i':i} as CSSProperties}
            aria-pressed={index===i} aria-controls="model-detail" onClick={()=>choose(i)}>
            <Icon name={scene.icons[i]}/><span>{name}</span>
          </button>)}
        </div>
      </div>
      <div className={s.content}>
        <div className={s.counter}>
          <span>{num(index+1)} / {num(model.steps.length)}</span>
          <span aria-hidden="true">{model.steps.map(([name],i)=><i key={name} data-current={i===index}/>)}</span>
        </div>
        <div id="model-detail" aria-live="polite" aria-atomic="true">
          <div className={s.step} key={stage}>
            <h4>{stage}</h4><p>{detail}</p>
            {phase && <p className={s.phase}>{phase.name!==stage && <strong>{phase.name} · </strong>}{phase.detail}</p>}
          </div>
        </div>
      </div>
      <ol className={s.staticSteps}>{model.steps.map(([name, text],i)=>{
        const milestone=scene.phases && engagement[scene.phases[i]];
        return <li key={name}><strong>{name}</strong> {text}
          {milestone && scene.phases?.[i]!==scene.phases?.[i-1] && <p>{milestone.name} · {milestone.detail}</p>}
        </li>;
      })}</ol>
    </div>
  </section>;
}
