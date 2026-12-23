'use client';

import Link from 'next/link';
import { useState } from 'react';
import { photo, type PhotoName } from '@/content/photos';
import { Icon } from './Icon';
import s from './Industries.module.css';

type Industry = { image: PhotoName; name: string; title: string; detail: string; path?: string };

/** The sample's industry selector: photographs crossfade, and each option carries its own thumbnail. */
export function Industries({ items }: { items: Industry[] }) {
  const [current, setCurrent] = useState(0);
  const selected = items[current];
  const move = (step: number, group: HTMLElement) => {
    const next = (current + step + items.length) % items.length;
    setCurrent(next);
    group.querySelectorAll<HTMLButtonElement>('button')[next].focus();
  };
  return <div className={s.layout}>
    <figure className={s.photo}>
      {items.map((item, index) => {
        const image = photo(item.image);
        return <img key={item.image} data-shot={index === current ? 'on' : 'off'} src={image.large.src} srcSet={image.srcSet} sizes="(max-width: 680px) 90vw, 88vw"
          width={image.large.width} height={image.large.height} alt={index === current ? image.alt : ''} loading="lazy" decoding="async" />;
      })}
      <figcaption>Illustrative photograph</figcaption>
    </figure>
    <div className={s.panel}>
      <div role="group" aria-label="Choose an industry" className={s.choices}
        onKeyDown={(e) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (by) { e.preventDefault(); move(by, e.currentTarget); } }}>
        {items.map((item, index) => {
          const thumb = photo(item.image).small;
          return <button key={item.image} type="button" aria-pressed={current === index} aria-controls="industry-summary" onClick={() => setCurrent(index)}>
            <img src={thumb.src} width={thumb.width} height={thumb.height} alt="" loading="lazy" decoding="async" />{item.name}
          </button>;
        })}
      </div>
      <div id="industry-summary" aria-live="polite" className={s.summary}>
        <div key={selected.image}>
          <h3>{selected.title}</h3>
          <p>{selected.detail}</p>
          <Link className="link" href={selected.path || '/contact?service=technologies'}>
            {selected.path ? 'Explore the workflow' : 'Discuss this industry'} <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </div>
  </div>;
}
