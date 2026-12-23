'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Reveals blocks that start below the fold, and moves focus to the page after client navigation. */
export function Motion() {
  const path = usePathname();
  const previous = useRef(path);
  // The page can be used now, so the startup loader need not wait for every photograph.
  useEffect(() => { dispatchEvent(new Event('tmg:ready')); }, []);
  useEffect(() => {
    const scene = document.querySelector<HTMLElement>('[data-inner-hero] [data-scene]');
    if (!scene) return;
    const media = matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0, x = 0, y = 0, toX = 0, toY = 0;
    const paint = () => {
      frame = 0;
      if (!media.matches) { scene.removeAttribute('style'); return; }
      const bounds = scene.getBoundingClientRect();
      if (bounds.bottom < 0) return;
      const compact = innerWidth < 900;
      const progress = Math.min(1, Math.max(0, scrollY / Math.max(1, bounds.height))) * (compact ? .52 : 1);
      x += (toX - x) * .115; y += (toY - y) * .115;
      scene.style.setProperty('--dx', x.toFixed(2) + 'px');
      scene.style.setProperty('--dy', y.toFixed(2) + 'px');
      scene.style.setProperty('--angle', (-18 * progress).toFixed(2) + 'deg');
      scene.style.setProperty('--lift', (-32 * progress).toFixed(1) + 'px');
      scene.style.setProperty('--photo-scale', (1 + .052 * progress).toFixed(4));
      if (Math.abs(x - toX) + Math.abs(y - toY) > .06) request();
    };
    const request = () => { frame ||= requestAnimationFrame(paint); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || innerWidth < 900 || !media.matches) return;
      toX = (event.clientX / innerWidth - .5) * 24;
      toY = (event.clientY / innerHeight - .5) * 17;
      request();
    };
    const reset = () => { toX = toY = 0; request(); };
    media.addEventListener('change', reset);
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', reset);
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', reset);
    request();
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', reset);
      removeEventListener('scroll', request);
      removeEventListener('resize', reset);
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
      scene.removeAttribute('style');
    };
  }, [path]);
  useEffect(() => {
    if (previous.current !== path) {
      previous.current = path;
      if (!location.hash) document.getElementById('main')?.focus({ preventScroll: true });
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    // Leave the first viewport visible. Each later block has a single entrance,
    // including items in long lists, without changing the native scroll position.
    const reveal = (el: Element) => { el.classList.remove('pre'); io.unobserve(el); };
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target);
      });
    }, { rootMargin: '0px 0px -24px' });
    const groups = document.querySelectorAll<HTMLElement>('[data-chapter] > .wrap > :not([data-reveal]), [data-chapter] ol > li, [data-chapter] ul > li, [data-chapter] dl > div, [data-resources] > li');
    groups.forEach((el, i) => {
      if (el.matches('ol, ul, dl') || el.closest('details, [hidden], [role="group"]')) return;
      el.dataset.reveal ||= el.matches('li,dt,dl > div') ? 'step' : 'body';
      if (el.dataset.reveal === 'step') el.style.setProperty('--delay', (i % 3) * 68 + 'ms');
    });
    const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
    const below = blocks.filter(el => el.getBoundingClientRect().top >= innerHeight);
    below.forEach(el => { el.classList.add('pre'); io.observe(el); });
    const focus = (e: Event) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('[data-reveal].pre');
      if (el) reveal(el);
    };
    const show = () => { io.disconnect(); below.forEach(el => el.classList.remove('pre')); };
    addEventListener('beforeprint', show);
    document.addEventListener('focusin', focus);
    reduced.addEventListener('change', show);
    return () => {
      show();
      removeEventListener('beforeprint', show);
      document.removeEventListener('focusin', focus);
      reduced.removeEventListener('change', show);
    };
  }, [path]);
  return null;
}
