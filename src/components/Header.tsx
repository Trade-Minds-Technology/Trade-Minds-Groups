'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Menu } from '@/lib/navigation';
import { Icon } from './Icon';
import s from './Header.module.css';

export function Header({ menu }: { menu: Menu[] }) {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState('');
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
      const at = (root.current?.offsetHeight ?? 0) + innerHeight * .23;
      const here = ['faq', 'industries', 'divisions', 'one', 'systems', 'roadmap'].find(id => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= at && rect.bottom > at;
      });
      setSection(here ?? '');
      if (track.current) track.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / Math.max(1, total))).toFixed(4)})`;
      root.current?.toggleAttribute('data-scrolled', scrollY > 0);
    };
    const schedule = () => { frame ||= requestAnimationFrame(paint); };
    schedule();
    const narrow = matchMedia('(max-width: 1023px)');
    const clearMenus = () => { setOpen(null); setMobile(false); };
    narrow.addEventListener('change', clearMenus);
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      narrow.removeEventListener('change', clearMenus);
      document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside);
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule);
    };
  }, [path]);

  const active = (m: Menu) => {
    if (path === '/') {
      const groups:Record<string,string>={faq:'FAQ', industries:'Industries', systems:'Industries', one:'Trade Minds ONE',roadmap:'Trade Minds ONE',divisions:'Divisions'};
      return (groups[section] || 'Home') === m.label;
    }
    if (m.label === 'Divisions') return path.startsWith('/divisions/');
    if (m.label === 'Industries') return path.startsWith('/systems/') || path === m.href.split('#')[0];
    if (section === 'faq' && path === '/solutions/trade-minds-one') return m.label === 'FAQ';
    return m.href === path;
  };
  const close = () => { setOpen(null); setMobile(false); };
  const cta = <>Get in touch<Icon name="arrow" /></>;

  return (
    <header className={s.header} ref={root}>
      <div className={`wrap ${s.bar}`}>
        <Link href="/" className={s.brand} onClick={close} data-tmg-brand="">
          <img src="/brand/trade-minds.webp" alt="" width={180} height={161} />
          <span>Trade Minds <b>Groups</b></span>
        </Link>
        <button type="button" className={s.burger} aria-expanded={mobile} aria-controls="site-menu" onClick={() => setMobile(!mobile)}>
          <span className="sr">Menu</span><Icon name={mobile ? 'close' : 'menu'} />
        </button>
        <nav id="site-menu" aria-label="Main" className={`${s.nav}${mobile ? ` ${s.open}` : ''}`}>
          <ul>
            {menu.map((m) => (
              <li key={m.label} className={[active(m) && s.active, m.mobileOnly && s.secondary].filter(Boolean).join(" ")}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && open === m.label) setOpen(null); }}>
                {m.children?.length ? (
                  <>
                    <button type="button" aria-current={active(m) ? 'location' : undefined} aria-expanded={open === m.label} aria-controls={`menu-${m.label.replace(/\s/g, '-')}`} onClick={() => setOpen(open === m.label ? null : m.label)}>
                      {m.label}<Icon name="drop" />
                    </button>
                    <ul id={`menu-${m.label.replace(/\s/g, '-')}`} hidden={open !== m.label}>
                      {m.children.map((c) => <li key={c.href}><Link href={c.href} aria-current={path === c.href ? 'page' : undefined} onClick={close}>{c.label}</Link></li>)}
                    </ul>
                  </>
                ) : <Link href={path === '/' && ['Industries','FAQ'].includes(m.label) ? '/#' + m.label.toLowerCase() : m.href} aria-current={active(m) ? (m.href === path ? 'page' : 'location') : undefined} onClick={close}>{m.label}</Link>}
              </li>
            ))}
          </ul>
          <Link className={`btn ${s.menuCta}`} href="/contact" onClick={close}>{cta}</Link>
        </nav>
        <Link className={`btn ${s.cta}`} href="/contact" onClick={close}>{cta}</Link>
      </div>
      <div className={s.track} ref={track} aria-hidden="true" />
    </header>
  );
}
