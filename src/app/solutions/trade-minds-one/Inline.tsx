'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import art from '@/content/one-figures.json';
import { assetPath } from '@/lib/site';
import s from './direct.module.css';

type Name = keyof typeof art;
const Review = createContext(false);
type Choice = {selected:number; area:number; setSelected:(index:number)=>void; showOwner:()=>void};
const Capacity = createContext<Choice>({selected:0,area:0,setSelected:()=>{},showOwner:()=>{}});
export function useCapacity(){return useContext(Capacity);}

export function DirectPage({children,review,className}:{children:ReactNode;review:boolean;className:string}) {
  // The before/after view also has an owner perspective beyond the five capacities.
  const [choice,choose]=useState({selected:0,area:0});
  const setSelected=(index:number)=>choose({selected:index,area:index});
  const showOwner=()=>choose(current=>({...current,area:5}));
  // Keep links to individual topics useful even when a reader hasn't opened the group.
  useEffect(()=>{
    const expand=(hash:string)=>{
      const target=document.getElementById(hash.slice(1));
      if(!target?.closest('[data-one-content]')) return;
      let item=target.closest('details');
      while(item){
        item.open=true;
        item=item.parentElement?.closest('details')??null;
      }
    };
    const visit=()=>expand(location.hash);
    const follow=(e:MouseEvent)=>{
      if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey) return;
      const link=e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      if(link && link.origin===location.origin && link.pathname===location.pathname) expand(link.hash);
    };
    visit();
    window.addEventListener('hashchange',visit);
    window.addEventListener('popstate',visit);
    document.addEventListener('click',follow,true);
    return ()=>{
      window.removeEventListener('hashchange',visit);
      window.removeEventListener('popstate',visit);
      document.removeEventListener('click',follow,true);
    };
  },[]);
  return <Review.Provider value={review}>
    <Capacity.Provider value={{...choice,setSelected,showOwner}}><div data-one-content="" className={className}>{children}</div></Capacity.Provider>
  </Review.Provider>;
}

export function Artwork({name,alt,className}:{name:Name;alt:string;className?:string}) {
  const review=useContext(Review);
  if(!review) return null;
  const {width,height,page}=art[name];
  return <img src={assetPath('/one-figures/'+name+'.webp')} width={width} height={height} alt={alt} data-art-page={page}
    className={className} loading="lazy" decoding="async"/>;
}

export function Photos({items}:{items:[Name,string][]}) {
  const review=useContext(Review);
  if(!review) return null;
  return <div className={s.photos}>{items.map(([id,alt])=><Artwork name={id} key={id} alt={alt}/>)}</div>;
}

