import type { KeyboardEvent } from 'react';

// Keep standard button, tab and touch behaviour. Arrow keys are an extra shortcut.
export function stepKeys(e:KeyboardEvent<HTMLElement>){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const buttons=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
  const current=buttons.indexOf(e.target as HTMLButtonElement);
  if(current<0)return;
  const offset={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,Home:-current,End:buttons.length-1-current}[e.key];
  if(offset===undefined)return;
  e.preventDefault();
  const next=buttons[(current+offset+buttons.length)%buttons.length];
  next.focus({preventScroll:true});
  next.click();
  if(next.getBoundingClientRect().bottom>innerHeight || next.getBoundingClientRect().top<130)next.scrollIntoView({block:'center'});
}
