'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import art from '@/content/one-figures.json';
import s from './direct.module.css';

type Name = keyof typeof art;
const Review = createContext(false);
const Capacity = createContext<{selected:number;setSelected:(index:number)=>void}>({selected:0,setSelected:()=>{}});
export function useCapacity(){return useContext(Capacity);}

export function DirectPage({children,review,className}:{children:ReactNode;review:boolean;className:string}) {
  const [selected,setSelected]=useState(0);
  return <Review.Provider value={review}>
    <Capacity.Provider value={{selected,setSelected}}><div data-one-content="" className={className}>{children}</div></Capacity.Provider>
  </Review.Provider>;
}

export function Artwork({name,alt,className}:{name:Name;alt:string;className?:string}) {
  const review=useContext(Review);
  if(!review) return null;
  const {width,height,page}=art[name];
  return <img src={'/api/one-figures/'+name+'.webp'} width={width} height={height} alt={alt} data-art-page={page}
    className={className} loading="lazy" decoding="async"/>;
}

export function Photos({items}:{items:[Name,string][]}) {
  const review=useContext(Review);
  if(!review) return null;
  return <div className={s.photos}>{items.map(([id,alt])=><Artwork name={id} key={id} alt={alt}/>)}</div>;
}

