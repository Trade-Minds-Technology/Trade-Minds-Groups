'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { pageTitles } from '@/content/one-catalogue';
import { Icon } from '@/components/Icon';
import s from './one.module.css';

const OpenPage = createContext<((page:number)=>void) | null>(null);
const src = '/api/one-catalogue/';
const count = pageTitles.length;

export function CatalogueButton({page=1, cover=false, children}: {page?:number; cover?:boolean; children?:ReactNode}) {
  const open = useContext(OpenPage);
  if (!open) return null;
  return <button type="button" className={cover ? s.cover : s.read} onClick={()=>open(page)}
    aria-label={cover ? 'Open the original Trade Minds ONE catalogue' : undefined} aria-haspopup="dialog">
    {cover ? <img src={src+'cover.webp'} alt="Trade Minds ONE · Profit Acceleration System" width={620} height={876} fetchPriority="high" /> :
      <><Icon name="list" size={20}/>{children || 'Read the catalogue'}</>}
  </button>;
}

export function Catalogue({children, enabled}: {children: ReactNode; enabled: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x:number;y:number} | null>(null);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(0);
  if (!enabled) return children;
  function go(n:number) {
    if (n<1 || n>count) return;
    setError(false);
    setPage(n);
    setZoom(1);
    scroll.current?.scrollTo({left:0,top:0,behavior:'instant'});
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  return <OpenPage.Provider value={go}>
    {children}
    <dialog aria-label="Trade Minds ONE catalogue" ref={dialog} className={s.reader}
      onClose={()=>{setPage(0);setLoaded(0);}}
      onKeyDown={event=>{
        if (event.target instanceof HTMLSelectElement || zoom>1) return;
        const step = event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
        if (step) {event.preventDefault();go(page+step);}
      }}>
      {page>0 && <>
        <div className={s.readerTop}>
          <strong>Trade Minds ONE</strong>
          <select value={page} aria-label="Choose catalogue page" onChange={e=>go(Number(e.target.value))}>
            {pageTitles.map((name,i)=><option key={name} value={i+1}>{String(i+1).padStart(2,'0')} · {name}</option>)}
          </select>
          <a href={src+'trademindone.pdf'} download>Download PDF</a>
          <button type="button" aria-label="Close catalogue" onClick={()=>dialog.current?.close()}>×</button>
        </div>
        <div className={s.readerStage} ref={scroll} tabIndex={0} role="region" aria-label="Catalogue page"
          onTouchStart={event=>{
            const start=event.touches[0];
            swipe.current=event.touches.length===1 && zoom===1 ? {x:start.clientX,y:start.clientY}:null;
          }}
          onTouchEnd={event=>{
            const start=swipe.current;
            swipe.current=null;
            if(!start || event.changedTouches.length!==1) return;
            const dx=event.changedTouches[0].clientX-start.x;
            if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(event.changedTouches[0].clientY-start.y)*1.5) go(page+(dx<0?1:-1));
          }}>
          {error ? <p role="alert">This page could not load. Download the original PDF to read it.</p> :
            <img key={page} width={1344} height={1900} alt={'PDF page '+page+' · '+pageTitles[page-1]}
              src={src+page+'.webp'} style={{width:'min('+ (zoom*100) +'%, '+(zoom*70.7)+'cqh)'}}
              onLoad={()=>setLoaded(page)} onError={()=>setError(true)}/>}
          {loaded!==page && !error && <span className={s.loading} role="status">Loading page {page}…</span>}
        </div>
        <div className={s.readerFoot}>
          <button type="button" onClick={()=>go(page-1)} disabled={page===1} aria-label="Previous page">←</button>
          <output aria-live="polite">{page} / {count}<span className="sr"> · {pageTitles[page-1]}</span></output>
          <button type="button" onClick={()=>go(page+1)} disabled={page===count} aria-label="Next page">→</button>
          <button type="button" aria-label="Zoom out" disabled={zoom===1} onClick={()=>setZoom(zoom-.5)}>−</button>
          <button type="button" aria-label="Fit page" onClick={()=>setZoom(1)}>{zoom*100}%</button>
          <button type="button" aria-label="Zoom in" disabled={zoom===3} onClick={()=>setZoom(zoom+.5)}>+</button>
        </div>
        <div className={s.readerNote}>Original Academy catalogue · Private preview. Figures, case evidence and contact details await verification.</div>
      </>}
    </dialog>
  </OpenPage.Provider>;
}
