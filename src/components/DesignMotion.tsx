'use client';
import '@/app/design05.css';
import '@/app/home-showcase.css';
import { useEffect } from 'react';

// One entrance per section: Design 05's timings, plus the icon pops, drawn strokes and side slides from the reference video.
type Entrance = [string, Keyframe[], number];
const pop: Keyframe[] = [{opacity:0,scale:.3,rotate:'-35deg'},{opacity:1,scale:1.14,rotate:'6deg',offset:.62},{opacity:1,scale:1,rotate:'0deg'}];
const extras: Record<string, Entrance[]> = {
  // the drawn hub arrives as one piece: moving the parts of a drawing lays it out again on every frame
  '02':[['.figures .art:not(svg) > *',pop,45],['.figures svg.art',pop,0]],
  '03':[['.pin',[{opacity:0,scale:.2},{opacity:1,scale:1.12,offset:.6},{opacity:1,scale:1}],0]],
  '04':[['.out-grid .ico',pop,85]],
  '05':[['.scribble',[{opacity:0,rotate:'-16deg',translate:'0 12px'},{opacity:1,rotate:'0deg',translate:'0 0'}],0]],
  '10':[['[role="group"] button',[{opacity:0,translate:'min(34px, 3vw) 0'},{opacity:1,translate:'0 0'}],110]],
  '12':[['.shot b',[{opacity:0,scale:.6},{opacity:1,scale:1}],170]],
  '13':[['.founder li',[{opacity:0,translate:'-30px 0'},{opacity:1,translate:'0 0'}],95]],
  '14':[['.resource-grid .ico',pop,80],['[data-shortcut]',[{opacity:0,translate:'0 13px'},{opacity:1,translate:'0 0'}],65]],
  '17':[['[data-milestone]',[{opacity:.2,translate:'-14px 0'},{opacity:1,translate:'0 0'}],125]],
  '19':[['.ask',[{opacity:.3,scale:.95},{opacity:1,scale:1}],0]],
};
const motions: Record<string, Entrance> = {
  '02':['.figures div',[{opacity:.42,transform:'translateX(-20px)'},{opacity:1,transform:'none'}],105],
  '03':['.atlas img',[{opacity:.1,clipPath:'inset(0 28% 0 72%)'},{opacity:1,clipPath:'inset(0)'}],0],
  '04':['.out-grid article',[{opacity:.2,transform:'perspective(700px) rotateX(-18deg) translateY(38px)'},{opacity:1,transform:'none'}],85],
  '05':['.symptoms li',[{opacity:.2,transform:'translateX(min(32px, 3vw))'},{opacity:1,transform:'none'}],90],
  '06':['.network > svg > path',[{strokeDasharray:'1',strokeDashoffset:'1'},{strokeDasharray:'1',strokeDashoffset:'0'}],68],
  '08':['[data-step] button',[{opacity:.25,scale:.65},{opacity:1,scale:1}],125],
  '09':['.workflow-demo',[{transform:'perspective(1350px) rotateY(22deg) rotateX(8deg) scale(.94)'},{transform:'none'}],0],
  '10':['figure',[{clipPath:'inset(12% 8% 12% 8% round 55px)'},{clipPath:'inset(0 round 0px)'}],0],
  '11':['.method li',[{opacity:.1,clipPath:'inset(100% 0 0 0 round 24px)'},{opacity:1,clipPath:'inset(0 round 24px)'}],105],
  '12':['.case-strip article',[{opacity:.5,transform:'translateX(-42px) rotate(-4deg)'},{opacity:1,transform:'none'}],170],
  '13':['.book img',[{scale:1.17,filter:'saturate(.15)'},{scale:1,filter:'saturate(1)'}],0],
  // Reveal the text inside each card so the link always keeps its full tap area.
  '14':['.resource-grid a > div',[{opacity:.2,clipPath:'inset(0 92% 0 0 round 22px)'},{opacity:1,clipPath:'inset(0 round 22px)'}],80],
  '16':['.matrix tbody td:last-child',[{backgroundColor:'#d7ceff',translate:'-12px 0'},{backgroundColor:'#f2eeff',translate:'0 0'}],115],
  '17':['.year li',[{opacity:.2,translate:'0 15px'},{opacity:1,translate:'0 0'}],102],
  '19':['.faq summary svg',[{rotate:'-135deg',opacity:.15},{rotate:'0deg',opacity:1}],105],
  '20':['[data-reveal="logo"]',[{scale:.3,opacity:0},{scale:1,opacity:1}],145]
 };

export function DesignMotion() {
  useEffect(()=>{
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window)) return;
    const active = new Set<Animation>();
    const animations = new Map<Element, [Keyframe[],number,number]>();
    const observer = new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const config=animations.get(target);
        if (!config || reduced.matches) continue;
        const [frames,delay,duration]=config;
        const animation = target.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.15,.77,.25,1)'});
        active.add(animation);
        animation.onfinish=()=>active.delete(animation);
      }
    },{rootMargin:'0px 0px -5% 0px'});
    const drawn = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.remove('undrawn');drawn.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
    const live = new IntersectionObserver(entries=>entries.forEach(e=>e.target.toggleAttribute('data-live',e.isIntersecting)));
    for(const section of document.querySelectorAll<HTMLElement>('main [data-section]')) {
      const config=motions[section.dataset.section!];
      if(!config) continue;
      for(const [selector,frames,gap] of [config,...(extras[section.dataset.section!]||[])]) section.querySelectorAll(selector).forEach((el,i)=>{
        animations.set(el,[frames,(i%6)*gap,gap?900:1280]);
        observer.observe(el);
      });
      // strokes draw once; the repeating accents run only while their section is on screen
      if(!reduced.matches) section.querySelectorAll('.marked, .spark').forEach(el=>{el.classList.add('undrawn');drawn.observe(el);});
      if(section.matches('#belief, #connection, #one')) live.observe(section);
    }
    const photo=document.querySelector<HTMLElement>('.owner-shot');
    const line=document.querySelector<HTMLElement>('.method ol');
    const model=document.querySelector<HTMLElement>('.phase-art');
    const targets=[photo,line,model];
    const clamp=(x:number)=>Math.min(1,Math.max(0,x));
    let frame=0;
    const paint=()=>{
      frame=0;
      if(reduced.matches) return;
      const [crop,run,tilt]=targets.map(el=>{
        const r=el?.getBoundingClientRect();
        return r?clamp((innerHeight-r.top)/(innerHeight+r.height)):0;
      });
      if(crop>0 && crop<1) photo?.style.setProperty('--crop',(crop-.5)*-14+'%');
      line?.style.setProperty('--run',String(clamp((run-.13)*2.35)));
      if(tilt>0 && tilt<1) model?.style.setProperty('--tilt',(tilt-.5)*-45+'px');
    };
    const draw=()=>{frame ||= requestAnimationFrame(paint);};
    const cancel=()=>{active.forEach(a=>a.cancel());active.clear();targets.forEach(el=>el?.removeAttribute('style'));};
    const toggle=()=>{if(reduced.matches)cancel();else draw();};
    addEventListener('scroll',draw,{passive:true});
    addEventListener('resize',draw);
    reduced.addEventListener('change',toggle);
    const resize = new ResizeObserver(draw);
    for (const section of document.querySelectorAll("[data-section]")) resize.observe(section);
    draw();
    return ()=>{
      resize.disconnect();
      cancelAnimationFrame(frame);cancel();observer.disconnect();drawn.disconnect();live.disconnect();
      document.querySelectorAll('.undrawn').forEach(el=>el.classList.remove('undrawn'));
      removeEventListener('scroll',draw);removeEventListener('resize',draw);reduced.removeEventListener('change',toggle);
    };
  },[]);
  return null;
}
