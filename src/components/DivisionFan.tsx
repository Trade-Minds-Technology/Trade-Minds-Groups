'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import s from './DivisionFan.module.css';

export interface Card { slug: string; name: string; tagline: string; need: string; outcome: string; icon: string; photo: { src: string; srcSet: string; width: number; height: number } }

function Backdrop({ card, sizes }: { card: Card; sizes: string }) {
  const { src, srcSet, width, height } = card.photo;
  return <img src={src} srcSet={srcSet} sizes={sizes} width={width} height={height} alt="" loading="lazy" decoding="async" draggable={false} />;
}

export function DivisionFan({ cards, label, title }: { cards: Card[]; label: string; title: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [closed, setClosed] = useState(false);
  const [list, setList] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const picks = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);

  // The fan spreads with the scroll position until it is open, then stays open and is only changed by selection.
  useEffect(() => {
    const box = deck.current, area = root.current;
    if (!box || !area || matchMedia('(prefers-reduced-motion: reduce)').matches || box.getBoundingClientRect().top < innerHeight * .5) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      box.style.removeProperty('--spread');
      box.removeAttribute('data-opening');
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
    const paint = () => {
      frame = 0;
      if (done) return;
      const progress = Math.max(0, Math.min(1, (innerHeight - box.getBoundingClientRect().top) / (innerHeight * .585)));
      if (motion.matches) { finish(); return; }
      const open = progress * progress * (3 - 2 * progress);
      if (open >= .995) { finish(); return; }
      box.style.setProperty('--spread', (.13 + open * .87).toFixed(4));
    };
    const schedule = () => { frame ||= requestAnimationFrame(paint); };
    box.style.setProperty('--spread', '.13');
    box.setAttribute('data-opening', '');
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    area.addEventListener('pointerdown', finish);
    area.addEventListener('focusin', finish);
    motion.addEventListener('change', finish);
    addEventListener('beforeprint', finish);
    paint();
    return () => { motion.removeEventListener('change', finish); cancelAnimationFrame(frame); finish(); area.removeEventListener('pointerdown', finish); area.removeEventListener('focusin', finish); removeEventListener('beforeprint', finish); };
  }, []);

  const move = (step: number, focus = false) => {
    const next = (active + step + cards.length) % cards.length;
    setActive(next);
    if (focus) picks.current?.querySelectorAll<HTMLButtonElement>('button')[next].focus();
  };
  const offset = (i: number) => ((i - active + cards.length + 2) % cards.length) - 2;
  const current = cards[active];

  return (
    <div ref={root} data-layout={list ? 'list' : 'fan'}>
      <div className={`wrap ${s.heading}`} data-reveal>
        <div><p className="label">{label}</p>{title}</div>
        <div className={s.tools}>
          <button type="button" className={s.mode} onClick={() => { setList(!list); setClosed(false); }}
            aria-controls="division-list division-cards" aria-label={list ? 'Show division cards' : 'Show divisions as a list'}>
            <Icon name={list ? 'grid' : 'menu'} size={16} />{list ? 'Cards' : 'List'}
          </button>
          <span className={s.counter} aria-hidden="true"><b>{String(active + 1).padStart(2, '0')}</b> / {String(cards.length).padStart(2, '0')}</span>
          <div className={s.arrows}>
            <button type="button" aria-label="Previous division" onClick={() => { setClosed(false); move(-1); }}><Icon name="arrow" /></button>
            <button type="button" aria-label="Next division" onClick={() => { setClosed(false); move(1); }}><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
      <div className={s.wide} id="division-cards">
        <div ref={deck} className={s.deck}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            swiped.current = false;
          }}
          onPointerCancel={() => { drag.current = null; swiped.current = false; }}
          onPointerUp={(e) => {
            const origin = drag.current;
            if (!origin || origin.id !== e.pointerId) return;
            drag.current = null;
            const dx = e.clientX - origin.x, dy = e.clientY - origin.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              swiped.current = true;
              move(dx < 0 ? 1 : -1);
            }
          }}
          onClickCapture={(e) => { if (e.detail !== 0 && swiped.current) { e.preventDefault(); e.stopPropagation(); swiped.current = false; } }}>
          {cards.map((c, i) => {
            const front = i === active;
            return (
              // side cards are a pointer shortcut; the buttons under the deck do the same job for keyboards and screen readers
              <div key={c.slug} className={s.card} data-position={offset(i)} aria-hidden={!front} onClick={front ? undefined : () => setActive(i)}>
                <Backdrop card={c} sizes="(max-width: 680px) 65vw, (max-width: 900px) 40vw, 420px" />
                <span className={s.shade} />
                <span className={s.badge}><Icon name={c.icon} /></span>
                <span className={s.lift}><Icon name="diagonal" /></span>
                <div className={s.face}>
                  {front && <span className={s.brand}><img src="/brand/trade-minds.webp" alt="" width={180} height={161} loading="lazy" />Trade Minds Groups</span>}
                  <strong>{c.name}</strong>
                  {front && <><small>{c.tagline}</small><Link href={`/divisions/${c.slug}`} aria-label={`Explore ${c.name}`} draggable={false}>Explore division<Icon name="diagonal" /></Link></>}
                </div>
              </div>
            );
          })}
        </div>
        <dl key={current.slug} className={s.detail}>
          <div><dt>When</dt><dd>{current.need}</dd></div>
          <div><dt>What changes</dt><dd>{current.outcome}</dd></div>
        </dl>
        <div ref={picks} className={s.picks} role="group" aria-label="Choose a division"
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1, true); } }}>
          {cards.map((c, i) => <button key={c.slug} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{c.name}</button>)}
        </div>
        <p className="sr" role="status">{current.name}, {active + 1} of {cards.length}</p>
        <p className={s.credit}>Illustrative stock photographs</p>
      </div>
      <ul id="division-list" className={`wrap ${s.rows}`}>
        {cards.map((c, i) => {
          const open = !closed && i === active;
          return (
            <li key={c.slug}>
              <h3><button type="button" aria-expanded={open} aria-controls={`row-${c.slug}`} onClick={() => { setClosed(open); setActive(i); }}>
                <span className={s.rowIcon}><Icon name={c.icon} size={20} /></span>{c.name}<Icon name="down" size={18} />
              </button></h3>
              <div id={`row-${c.slug}`} hidden={!open} className={s.panel}>
                <Backdrop card={c} sizes="88vw" />
                <span className={s.shade} />
                <p><strong>{c.tagline}</strong></p><p>{c.need}</p><p>{c.outcome}</p>
                <Link href={`/divisions/${c.slug}`}>Explore {c.name}<Icon name="diagonal" /></Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
