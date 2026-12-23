'use client';
import { useEffect } from 'react';

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Depth for the home hero and closing band, using the sample's own values: up to 11.5 × 8 px of pointer drift, a 17 px lift
    and a 4.7% zoom across the hero's height. Mouse devices from 950 px only; frames run only while something is moving. */
export function HeroMotion() {
  useEffect(() => {
    const hero = document.getElementById('home');
    const band = document.getElementById('next-step');
    // set on the two moving parts only, so the rest of the section is not restyled on every frame
    const stage = hero?.querySelector<HTMLElement>('[data-hero-stage]'), orbs = hero?.querySelector<HTMLElement>('[data-hero-orbs]');
    const fine = matchMedia('(pointer: fine) and (min-width: 950px)');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    if (!hero || !band || !stage || !orbs) return;
    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0;
    const off = () => still.matches || !fine.matches;
    const draw = () => {
      frame = 0;
      if (off()) return;
      const head = hero.getBoundingClientRect(), foot = band.getBoundingClientRect();
      x += (targetX - x) * .095;
      y += (targetY - y) * .095;
      if (head.bottom >= 0) {
        const travel = clamp(-head.top / head.height);
        const set = (name: string, value: string) => stage.style.setProperty(name, value);
        set('--px', `${x.toFixed(2)}px`);
        set('--py', `${y.toFixed(2)}px`);
        set('--lift', `${(-travel * 17).toFixed(1)}px`);
        set('--grow', (1 + travel * .047).toFixed(4));
        set('--sweep', `${(-travel * 16).toFixed(1)}deg`);
        orbs.style.setProperty('--spin', `${(travel * 63).toFixed(1)}deg`);
        set('--note', `${(-44 * clamp(scrollY / head.height)).toFixed(1)}px`);
      }
      if (foot.top < innerHeight && foot.bottom > 0) band.style.setProperty('--art', `${((clamp((innerHeight - foot.top) / (innerHeight + foot.height)) - .5) * 44).toFixed(1)}deg`);
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > .075) request();
    };
    const request = () => { if (!frame && !off()) frame = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = (e.clientX / innerWidth - .5) * 23;
      targetY = (e.clientY / innerHeight - .5) * 16;
      request();
    };
    const leave = () => { targetX = 0; targetY = 0; request(); };
    const change = () => { stage.removeAttribute('style'); orbs.removeAttribute('style'); band.removeAttribute('style'); request(); };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    document.documentElement.addEventListener('pointerleave', leave);
    still.addEventListener('change', change);
    fine.addEventListener('change', change);
    request();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
      document.documentElement.removeEventListener('pointerleave', leave);
      still.removeEventListener('change', change);
      fine.removeEventListener('change', change);
    };
  }, []);
  return null;
}
