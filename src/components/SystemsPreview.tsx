'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icon';
import s from './SystemsPreview.module.css';

export interface Item { slug: string; name: string; line: string; stages?: string; photo: { src: string; srcSet: string; alt: string; width: number; height: number } }

/** Two product rows; the photograph crossfades to the row under the pointer or keyboard focus. */
export function SystemsPreview({ items, children }: { items: Item[]; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className={items.length ? s.layout : undefined}>
      {items.length > 0 && (
        <figure data-reveal="showcase" className={s.image}>
          {items.map((x, i) => <img key={x.slug} className={i === active ? s.on : undefined} src={x.photo.src} srcSet={x.photo.srcSet} sizes="(max-width: 760px) 90vw, 46vw" width={x.photo.width} height={x.photo.height} alt={i === active ? x.photo.alt : ''} loading="lazy" decoding="async" />)}
        </figure>
      )}
      <div>
        <div className="workflow-intro"><h3>Choose a workflow</h3><p>See how a shared record helps a team follow up with buyers and review work.</p></div>
        <ul className={s.rows}>
          {items.map((x, i) => <li key={x.slug} data-reveal="row">
            <Link href={'/systems/'+x.slug} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span><strong>{x.name}</strong><small>{x.line}</small>{x.stages && <small>{x.stages}</small>}</span><Icon name="diagonal" />
            </Link>
            {x.stages && <div className={s.demo}>
              <Link href={'/contact?service=technologies&product='+x.slug+'#enquiry'} aria-label={'Request a demo for '+x.name}>Request a demo <Icon name="arrow" size={16}/></Link>
            </div>}
          </li>)}
        </ul>
        <div className={s.actions} data-reveal>{children}</div>
      </div>
    </div>
  );
}
