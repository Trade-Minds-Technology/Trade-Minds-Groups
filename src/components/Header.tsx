'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent as Point } from 'react';
import type { Menu } from '@/lib/navigation';
import { assetPath } from '@/lib/site';
import { Icon } from './Icon';
import s from './Header.module.css';

export function Header({ menu }: { menu: Menu[] }) {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [anchor, setAnchor] = useState('');
  const [seen, setSeen] = useState(path);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // close everything when the route changes
  if (seen !== path) { setSeen(path); setOpen(null); setMobile(false); }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // On a phone Escape closes the whole menu. Focus its visible disclosure button.
      const toggle = root.current?.querySelector<HTMLElement>('[aria-controls="site-menu"][aria-expanded="true"]')
        ?? root.current?.querySelector<HTMLElement>('nav [aria-expanded="true"]');
      if (!toggle) return;
      setOpen(null); setMobile(false);
      toggle.focus({ preventScroll: true });
    };
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setOpen(null); setMobile(false); } };
    // reading progress and the scrolled shadow; one style write per frame, only while scrolling
    let frame = 0;
    const paint = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - innerHeight;
      if (track.current) track.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / Math.max(1, total))).toFixed(4)})`;
      root.current?.toggleAttribute('data-scrolled', scrollY > 0);
    };
    const schedule = () => { frame ||= requestAnimationFrame(paint); };
    schedule();
    const syncAnchor = () => setAnchor(location.hash);
    const first = requestAnimationFrame(syncAnchor);
    addEventListener('hashchange', syncAnchor);
    addEventListener('popstate', syncAnchor);
    const narrow = matchMedia('(max-width: 1023px)');
    const clearMenus = () => { setOpen(null); setMobile(false); };
    narrow.addEventListener('change', clearMenus);
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(first);
      removeEventListener('hashchange', syncAnchor);
      removeEventListener('popstate', syncAnchor);
      narrow.removeEventListener('change', clearMenus);
      document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside);
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule);
    };
  }, [path]);
  // enlarged text can wrap the bar: keep scrolled-to and focused items below its real height
  useEffect(() => {
    const bar = root.current;
    if (!bar) return;
    const watch = new ResizeObserver(() => { document.documentElement.style.scrollPaddingTop = `${bar.offsetHeight + 10}px`; });
    watch.observe(bar);
    return () => watch.disconnect();
  }, []);

  const active = (m: Menu) => {
    if (path === '/') {
      if (anchor === '#faq' || anchor === '#industries') return m.label === 'Company';
      return m.label === 'Home';
    }
    if (m.label === 'Divisions') return path.startsWith('/divisions/');
    if (m.label === 'About') return !!m.children?.some(child => child.href === path);
    if (m.label === 'Company') return !!m.children?.some(child => child.href === path) || path.startsWith('/systems/');
    return m.href === path;
  };
  const close = () => { setOpen(null); setMobile(false); };
  // the highlight behind the menu slides to the item under the pointer
  const follow = (e: Point<HTMLUListElement>) => {
    const item = (e.target as Element).closest<HTMLElement>('a, button')?.parentElement;
    if (item?.parentElement !== e.currentTarget) return;
    e.currentTarget.style.setProperty('--at', `${item.offsetLeft}px`);
    e.currentTarget.style.setProperty('--wide', `${item.offsetWidth}px`);
    e.currentTarget.toggleAttribute('data-slide', true);
  };
  const cta = <>Get in touch<Icon name="arrow" /></>;

  return (
    <header className={s.header} ref={root} onBlur={(e) => { if (mobile && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className={`wrap ${s.bar}`}>
        <Link href="/" className={s.brand} onClick={() => { setAnchor(''); close(); }} data-tmg-brand="">
          <img src={assetPath('/brand/trade-minds.webp')} alt="" width={180} height={161} />
          <span>Trade Minds <b>Groups</b></span>
        </Link>
        <button type="button" className={s.burger} aria-expanded={mobile} aria-controls="site-menu" onClick={() => setMobile(!mobile)}>
          <span className="sr">Menu</span><Icon name={mobile ? 'close' : 'menu'} />
        </button>
        <nav id="site-menu" aria-label="Main" className={`${s.nav}${mobile ? ` ${s.open}` : ''}`}>
          <ul onPointerOver={follow}>
            {menu.map((m) => (
              <li key={m.label} className={[active(m) && s.active, m.mobileOnly && s.secondary].filter(Boolean).join(" ")}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && open === m.label) setOpen(null); }}>
                {m.children?.length ? (
                  <>
                    <button type="button" aria-current={active(m) ? 'location' : undefined} aria-expanded={open === m.label} aria-controls={`menu-${m.label.replace(/\s/g, '-')}`} onClick={() => setOpen(open === m.label ? null : m.label)}>
                      {m.label}<Icon name="down" />
                    </button>
                    <ul id={`menu-${m.label.replace(/\s/g, '-')}`} hidden={open !== m.label}>
                      {m.children.map((c) => {
                        const id = `go${c.href.replace(/\W+/g, '-')}`;
                        return (
                          <li key={c.href}>
                            <Link href={c.href} aria-describedby={c.text && id} aria-current={path === c.href ? 'page' : path+anchor === c.href ? 'location' : undefined}
                              onClick={() => { setAnchor(new URL(c.href,location.href).hash); close(); }}>
                              {c.icon && <span className={s.tile}><Icon name={c.icon} size={20} /></span>}
                              <span><b>{c.label}</b>{c.text && <small id={id} aria-hidden="true">{c.text}</small>}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : <Link href={m.href} aria-current={active(m) ? 'page' : undefined} onClick={() => { setAnchor(''); close(); }}>{m.label}</Link>}
              </li>
            ))}
          </ul>
          <Link className={`btn ${s.menuCta}`} href="/contact" aria-current={path === '/contact' ? 'page' : undefined} onClick={close}>{cta}</Link>
        </nav>
        <Link className={`btn ${s.cta}`} href="/contact" aria-current={path === '/contact' ? 'page' : undefined} onClick={close}>{cta}</Link>
      </div>
      <div className={s.track} ref={track} aria-hidden="true" />
    </header>
  );
}
