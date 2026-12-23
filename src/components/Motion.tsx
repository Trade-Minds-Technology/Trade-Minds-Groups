'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Read only visible scenes. One animation frame handles both scroll and pointer motion. */
function trackScenes() {
  const scene = document.querySelector<HTMLElement>('[data-inner-hero] [data-scene], [data-inner-hero="document"]');
  const tracks = document.querySelectorAll<HTMLElement>('[data-sequence], [data-closing]');
  if (!scene && !tracks.length) return;
  let frame = 0, x = 0, y = 0, toX = 0, toY = 0;
  const visible = new Set<HTMLElement>();
  const paint = () => {
    frame = 0;
    const bounds = scene?.getBoundingClientRect();
    const rows = Array.from(visible, el => ({ el, rect: el.getBoundingClientRect() }));
    const compact = innerWidth < 900;
    const height = innerHeight;
    if (scene && bounds && bounds.bottom >= 0) {
      const progress = clamp(scrollY / Math.max(1, bounds.height)) * (compact ? .52 : 1);
      x += (toX - x) * .115;
      y += (toY - y) * .115;
      scene.style.setProperty('--dx', x.toFixed(2) + 'px');
      scene.style.setProperty('--dy', y.toFixed(2) + 'px');
      scene.style.setProperty('--angle', (-18 * progress).toFixed(2) + 'deg');
      scene.style.setProperty('--lift', (-32 * progress).toFixed(1) + 'px');
      scene.style.setProperty('--photo-scale', (1 + .052 * progress).toFixed(4));
      if (Math.abs(x - toX) + Math.abs(y - toY) > .06) request();
    }
    for (const { el, rect } of rows) {
      if (el.hasAttribute('data-sequence')) {
        const progress = clamp((height * .92 - rect.top) / Math.max(1, rect.height + height * .12));
        el.style.setProperty('--journey', progress.toFixed(4));
      } else {
        const offset = clamp((height - rect.top) / (height + rect.height)) - .5;
        el.style.setProperty('--wave-y', (offset * (compact ? 22 : 42)).toFixed(2) + 'px');
        el.style.setProperty('--mark-y', (offset * -38).toFixed(2) + 'px');
        el.style.setProperty('--wave-angle', (offset * 28).toFixed(2) + 'deg');
      }
    }
  };
  const request = () => { frame ||= requestAnimationFrame(paint); };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(el);
      else visible.delete(el);
    }
    request();
  }, { rootMargin: '120px' });
  tracks.forEach(el => observer.observe(el));
  const move = (event: PointerEvent) => {
    if (!scene || event.pointerType !== 'mouse' || innerWidth < 900 || scrollY > innerHeight) return;
    toX = (event.clientX / innerWidth - .5) * 24;
    toY = (event.clientY / innerHeight - .5) * 17;
    request();
  };
  const reset = () => { toX = toY = 0; request(); };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', reset);
  addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerleave', reset);
  request();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    removeEventListener('scroll', request);
    removeEventListener('resize', reset);
    removeEventListener('pointermove', move);
    document.removeEventListener('pointerleave', reset);
    for (const key of ['--dx', '--dy', '--angle', '--lift', '--photo-scale']) scene?.style.removeProperty(key);
    tracks.forEach(el => {
      for (const key of ['--journey', '--wave-y', '--mark-y', '--wave-angle']) el.style.removeProperty(key);
    });
  };
}

function revealBlocks() {
  const reveal = (el: Element) => { el.classList.remove('pre'); io.unobserve(el); };
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target);
    });
  }, { rootMargin: '0px 0px 36px' });
  const groups = document.querySelectorAll<HTMLElement>('[data-chapter] > .wrap > *, [data-chapter] ol > li, [data-chapter] ul > li, [data-chapter] dl > div, [data-resources] > li');
  groups.forEach(el => {
    if (el.matches('ol, ul, dl') || el.closest('details, [hidden], [role="group"], [data-reveal="example"]')) return;
    el.dataset.reveal ||= el.matches('li, dl > div') ? 'step' : 'body';
  });
  // Use the innermost blocks, so no item waits on a second, invisible container.
  const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
  const below = blocks.filter(el => !el.querySelector('[data-reveal]') &&
    !el.closest('details:not([open]) > :not(summary), [hidden]') &&
    el.getBoundingClientRect().top >= innerHeight);
  below.forEach(el => { el.classList.add('pre'); io.observe(el); });
  const focus = (e: Event) => {
    if (!(e.target instanceof Element)) return;
    const el = e.target.closest('[data-reveal].pre');
    if (el) reveal(el);
  };
  // a press holds a block that is still sliding in, so its link cannot move away from the pointer
  let held: Animation[] = [];
  const hold = (e: Event) => {
    const el = e.target instanceof Element && e.target.closest('[data-reveal]');
    held = el ? el.getAnimations().filter(a => a.playState === 'running') : [];
    held.forEach(a => a.pause());
  };
  const release = () => { held.forEach(a => a.play()); held = []; };
  const show = () => { io.disconnect(); below.forEach(el => el.classList.remove('pre')); };
  addEventListener('beforeprint', show);
  document.addEventListener('focusin', focus);
  document.addEventListener('pointerdown', hold);
  document.addEventListener('pointerup', release);
  document.addEventListener('pointercancel', release);
  return () => {
    show();
    release();
    document.removeEventListener('pointerdown', hold);
    document.removeEventListener('pointerup', release);
    document.removeEventListener('pointercancel', release);
    removeEventListener('beforeprint', show);
    document.removeEventListener('focusin', focus);
  };
}

export function Motion() {
  const path = usePathname();
  const previous = useRef(path);
  useEffect(() => { dispatchEvent(new Event('tmg:ready')); }, []);
  // A plain # link adds a history entry the router does not know, and Back would then show the wrong page.
  // Give that entry the state of the page it belongs to.
  useEffect(() => {
    let state = history.state;
    const before = () => { if (history.state?.__NA) state = history.state; };
    const after = () => { if (!history.state && state) history.replaceState(state, ''); };
    document.addEventListener('click', before, true);
    addEventListener('hashchange', after);
    return () => { document.removeEventListener('click', before, true); removeEventListener('hashchange', after); };
  }, [path]);
  useEffect(() => {
    if (previous.current !== path) {
      previous.current = path;
      if (!location.hash) document.getElementById('main')?.focus({ preventScroll: true });
    }
    if (!('IntersectionObserver' in window)) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      if (reduced.matches) { stop = undefined; return; }
      const stopScenes = trackScenes();
      const stopBlocks = revealBlocks();
      stop = () => { stopScenes?.(); stopBlocks(); };
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => { stop?.(); reduced.removeEventListener('change', sync); };
  }, [path]);
  return null;
}
