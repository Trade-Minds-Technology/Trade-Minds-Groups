'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import art from '@/content/one-figures.json';
import s from './direct.module.css';

type Name = keyof typeof art;
const Reading = createContext({ review:false, all:false, toggle:()=>{} });
const Capacity = createContext<{selected:number;setSelected:(index:number)=>void}>({selected:0,setSelected:()=>{}});
export function useCapacity(){return useContext(Capacity);}

export function DirectPage({children,review,className}:{children:ReactNode;review:boolean;className:string}) {
  const [selected,setSelected]=useState(0);
  const [all,setAll]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  function toggle() {
    root.current?.querySelectorAll<HTMLDetailsElement>('details').forEach(el=>{el.open=!all;});
    setAll(!all);
  }
  return <Reading.Provider value={{review,all,toggle}}>
    <Capacity.Provider value={{selected,setSelected}}><div ref={root} data-one-content="" className={className}>{children}</div></Capacity.Provider>
  </Reading.Provider>;
}

export function ExpandSections() {
  const {all,toggle}=useContext(Reading);
  return <button className={s.expand} type="button" aria-expanded={all} onClick={toggle}>
    <span aria-hidden="true">{all?'−':'+'}</span>{all?'Collapse all':'Expand all'}
  </button>;
}

export function useExpanded() {return useContext(Reading).all;}

export function Artwork({name,alt,className}:{name:Name;alt:string;className?:string}) {
  const {review}=useContext(Reading);
  if(!review) return null;
  const {width,height,page}=art[name];
  return <img src={'/api/one-figures/'+name+'.webp'} width={width} height={height} alt={alt} data-art-page={page}
    className={className} loading="lazy" decoding="async"/>;
}

export function Photos({items}:{items:[Name,string][]}) {
  const {review}=useContext(Reading);
  if(!review) return null;
  return <div className={s.photos}>{items.map(([id,alt])=><Artwork name={id} key={id} alt={alt}/>)}</div>;
}

