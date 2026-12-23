import Link from 'next/link';
import { canLink } from '@/lib/site';
import { photo, type PhotoName } from '@/content/photos';
import { InnerHero } from './InnerHero';
import { Icon } from './Icon';
import { Waves } from './Waves';
import s from './ui.module.css';

/** A button or text link that renders nothing when its destination is not available. */
export function Cta({ href, children, variant = 'primary' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'quiet' | 'navy' | 'white' | 'text' }) {
  if (!canLink(href)) return null;
  const cls = variant === 'text' ? 'link' : `btn${variant === 'primary' ? '' : ` ${variant}`}`;
  return <Link className={cls} href={href}>{children}<Icon name="arrow" /></Link>;
}

export function Photo({ name, sizes, priority = false, className = '' }: { name: PhotoName; sizes: string; priority?: boolean; className?: string }) {
  const p = photo(name);
  const img = <img className={className} src={p.large.src} srcSet={p.srcSet} sizes={sizes} width={p.large.width} height={p.large.height} alt={p.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
  // inside <picture>, links to this page do not download its opening photo in advance
  return priority ? <picture>{img}</picture> : img;
}

export function Breadcrumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className={s.crumbs}>
      <ol>{[['Home', '/'] as [string, string?], ...items].map(([label, href], i, all) => <li key={label}>{href && i < all.length - 1 && canLink(href) ? <Link href={href}>{label}</Link> : <span aria-current={i === all.length - 1 ? 'page' : undefined}>{label}</span>}</li>)}</ol>
    </nav>
  );
}

export function PageHero({ crumbs, label, title, lede, children, image, story }: { crumbs: [string, string?][]; label: React.ReactNode; title: React.ReactNode; lede: string; children?: React.ReactNode; image?: PhotoName; story?: boolean }) {
  const words = typeof title === 'string' ? title.split(' ') : [];
  const tail = words.length > 6 ? 3 : 2;
  const scene = image || story;
  return (
    <header className={s.hero} data-inner-hero={image ?? (story ? 'story' : 'document')}>
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <div className={scene ? s.split : s.document}>
          <div className={s.copy}><p className="label">{label}</p><h1>{words.length > 2 ? <>{words.slice(0, -tail).join(' ')} <em>{words.slice(-tail, -1).join(' ')} <span className={s.signed}>{words.at(-1)}<svg aria-hidden="true" viewBox="0 0 180 12" preserveAspectRatio="none" fill="none"><path d="M3 8 Q81 -1 176 6" pathLength="1" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round"/></svg></span></em></> : title}</h1><p className="lede">{lede}</p>{children}</div>
          {scene ? <InnerHero image={image} /> :
            <div className={s.documentArt} aria-hidden="true">
              <i/><i/><i/><span><Icon name={title === 'Privacy' ? 'key' : title === 'Terms' ? 'list' : title === 'Cookie preferences' ? 'chip' : 'layers'} size={48}/></span>
            </div>}
        </div>
      </div>
    </header>
  );
}

export function Section({ id, label, title, intro, children, tint = false }: { id?: string; label?: string; title: React.ReactNode; intro?: string; children?: React.ReactNode; tint?: boolean }) {
  const words = typeof title === 'string' ? title.split(' ') : [];
  return (
    <section id={id} data-chapter="" className={`section${tint ? ' tint' : ''}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="wrap">
        <div className={s.head} data-reveal="heading">{label && <p className="label">{label}</p>}<h2 id={id ? `${id}-title` : undefined}>{words.length > 3 ? <>{words.slice(0, -2).join(' ')} <em>{words.slice(-2).join(' ')}</em></> : title}</h2>{intro && <p className="lede">{intro}</p>}</div>
        {children}
      </div>
    </section>
  );
}

export function Disclosure({ title, children, open = false, id, icon }: { title: string; children: React.ReactNode; open?: boolean; id?: string; icon?: string }) {
  return <details data-reveal="question" className={s.disclosure} open={open} id={id}><summary>{icon ? <span className={s.lead}><i><Icon name={icon} size={20} /></i><span>{title}</span></span> : title}<Icon name="down" size={20} /></summary><div>{children}</div></details>;
}

/** `plain` swaps the tick for a dot: use it for problems and open items, which are not achievements. */
export function Ticks({ items, columns = false, plain = false }: { items: string[]; columns?: boolean; plain?: boolean }) {
  return <ul className={`${s.ticks}${columns ? ` ${s.columns}` : ''}${plain ? ` ${s.plain}` : ''}`}>{items.map((t) => <li key={t}>{!plain && <Icon name="check" size={18} />}{t}</li>)}</ul>;
}

export function Band({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className={s.band} data-closing="">
      <Waves className={s.waves} />
      <div className={`wrap ${s.bandRow}`}>
        <div data-reveal><h2>{title}</h2><p>{text}</p><div className="actions">{children}</div></div>
        <svg data-reveal="logo" className={s.bandArt} viewBox="0 0 600 420" fill="none" aria-hidden="true"><g stroke="#88c7ff" opacity=".4"><ellipse cx="300" cy="210" rx="267" ry="148.5" transform="rotate(-32 300 210)" /><ellipse cx="300" cy="210" rx="306.5" ry="170" transform="rotate(-20 300 210)" /></g></svg>
      </div>
    </section>
  );
}
