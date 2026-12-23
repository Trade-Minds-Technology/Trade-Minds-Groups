import { canLink } from './site';

export interface Item { label: string; href: string }
export interface Menu extends Item { children?: Item[]; mobileOnly?: boolean }

/** The header menu from the sitemap. Links without a visible destination are dropped. */
export function navigation(): Menu[] {
  const menu: Menu[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about', children: [{ label: 'About the group', href: '/about' }, { label: 'Founder and story', href: '/founder-story' }] },
    { label: 'Our divisions', href: '/#divisions', children: [
      { label: 'Sales Growth Mentoring', href: '/divisions/sales-growth-mentoring' }, { label: 'Brand Build', href: '/divisions/brand-build' },
      { label: 'Recruit', href: '/divisions/recruit' }, { label: 'Skill Build', href: '/divisions/skill-build' }, { label: 'Technologies', href: '/divisions/technologies' }] },
    { label: 'Solutions', href: '/solutions/trade-minds-one', children: [
      { label: 'Trade Minds ONE', href: '/solutions/trade-minds-one' }, { label: 'Growth assessment', href: '/assessment' }, { label: 'Business management systems', href: '/solutions/business-management-systems' }] },
    { label: 'Success stories', href: '/case-studies' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ];
  return menu.filter((m) => canLink(m.href)).map((m) => ({ ...m, children: m.children?.filter((c) => canLink(c.href)) }));
}


/** Five primary destinations from the approved header. Full site navigation stays in the footer. */
export function headerNavigation(): Menu[] {
  const menu = navigation();
  const divisions = menu.find(item => item.label === 'Our divisions');
  const items: Menu[] = [
    { label: 'Home', href: '/' },
    { label: 'Divisions', href: '/#divisions', children: [
      { label: 'Explore all divisions', href: '/#divisions' },
      ...(divisions?.children ?? []),
    ] },
    { label: 'Trade Minds ONE', href: '/solutions/trade-minds-one' },
    { label: 'Industries', href: '/solutions/business-management-systems#industries' },
    { label: 'FAQ', href: '/solutions/trade-minds-one#faq' },
    ...menu.filter(item => ['About', 'Success stories', 'Insights'].includes(item.label)).map(item => ({...item, mobileOnly: true})),
    { label: 'Growth assessment', href: '/assessment', mobileOnly: true },
    { label: 'Business systems', href: '/solutions/business-management-systems', mobileOnly: true },
  ];
  return items.filter(item => canLink(item.href));
}

