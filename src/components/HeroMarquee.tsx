import Link from 'next/link';
import { regions } from '@/content/regions';
import { Icon } from './Icon';
import s from './HeroMarquee.module.css';

const topics = [
  'Strategy & diagnosis', 'Brand & lead generation', 'Sales systems',
  'Hiring & onboarding', 'Team skill building', 'CRM & automation', ...regions,
];

type Destination = { name: string; icon: string; href: string };
type Item = Destination | { name: string };

function Track({ items, label }: { items: Item[]; label: string }) {
  // Repeat the complete sequence, including the last separator, for a seamless loop.
  return (
    <div className={s.viewport}>
      <div className={s.track}>
        {[0, 1, 2, 3].map(copy => (
          <ul key={copy} aria-label={copy ? undefined : label} aria-hidden={copy ? true : undefined}>
            {items.map(item => (
              <li key={item.name}>
                {'href' in item ? (
                  <Link className={s.link} href={item.href} tabIndex={copy ? -1 : undefined} prefetch={false}>
                    <span className={s.symbol}><Icon name={item.icon} size={16} /></span>
                    {item.name}
                  </Link>
                ) : item.name}
                <span aria-hidden="true" className={s.separator}>{'href' in item ? '/' : '·'}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function HeroMarquee({ items }: { items: Destination[] }) {
  return (
    <div className={s.marquee} data-hero-marquee="">
      <label className={s.toggle}>
        <input type="checkbox" aria-label="Pause scrolling highlights" />
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          <path d="M4 3h3v10H4zM9 3h3v10H9z" />
          <path d="M5 2.5 13 8 5 13.5Z" />
        </svg>
      </label>
      <Track items={items} label="Divisions and programme" />
      <Track items={topics.map(name => ({ name }))} label="Services and regions" />
    </div>
  );
}
