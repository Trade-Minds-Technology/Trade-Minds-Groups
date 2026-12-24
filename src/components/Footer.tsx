import Link from 'next/link';
import { office, directions, officeAddress } from '@/content/company';
import { siteUrl, websiteLabel } from '@/lib/seo';
import { navigation } from '@/lib/navigation';
import { assetPath, canLink } from '@/lib/site';
import s from './Footer.module.css';

export function Footer() {
  const menu = navigation();
  const group = (label: string) => menu.find((m) => m.label === label)?.children ?? [];
  const explore = [...group('About'), ...group('Solutions'), { label: 'Measuring results', href: '/case-studies' }, { label: 'Insights', href: '/insights' }];
  const contact = [{ label: 'Careers', href: '/careers' }, { label: 'Contact', href: '/contact' }, { label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }];
  const utility = ['/privacy', '/terms'];
  const columns = [['Divisions', group('Our divisions')], ['Explore', explore], ['Contact & policies', contact]] as const;
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <div className={s.grid}>
          <div className={s.intro} data-reveal="footer">
            <Link href="/" className={s.brand}><img src={assetPath('/brand/trade-minds.webp')} alt="" width={180} height={161} loading="lazy" /><span>Trade Minds <b>Groups</b></span></Link>
            <address className={s.address}><a href={office.tel}>{office.phone}</a><a href={directions} target="_blank" rel="noopener noreferrer">{officeAddress}</a></address>
          </div>
          {columns.map(([title, items]) => (
            <nav key={title} data-reveal="footer" aria-label={`Footer: ${title.toLowerCase()}`}>
              <h2>{title}</h2>
              <ul>{items.filter((i) => utility.includes(i.href) || canLink(i.href)).map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className={s.bottom}>
          <p className={s.colophon}>© {new Date().getFullYear()} {office.name} · <a href={siteUrl.href}>{websiteLabel}</a></p>
          <a href="#main" className={s.top}>Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
