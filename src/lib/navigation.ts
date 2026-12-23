import { canLink } from './site';

export interface Item { label: string; href: string; icon?: string; text?: string }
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
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ];
  return menu.filter((m) => canLink(m.href)).map((m) => ({ ...m, children: m.children?.filter((c) => canLink(c.href)) }));
}


/** Icon and one short line for each link inside a header menu. */
const details: Record<string, [icon: string, text: string]> = {
  '/#divisions': ['layers', 'See what each team does'],
  '/divisions/sales-growth-mentoring': ['target', 'A sales process your team can run'],
  '/divisions/brand-build': ['megaphone', 'Clear position, useful material'],
  '/divisions/recruit': ['people', 'Clear roles, structured shortlists'],
  '/divisions/skill-build': ['cap', 'Skills practised on real tasks'],
  '/divisions/technologies': ['chip', 'Every enquiry in one view'],
  '/about': ['compass', 'Our purpose and how we work'],
  '/founder-story': ['person', 'How Trade Minds began'],
  '/case-studies': ['trend', 'The evidence behind each story'],
  '/insights': ['pie', 'Calculators and checklists'],
  '/assessment': ['list', 'Twelve areas, about 3 minutes'],
  '/solutions/business-management-systems': ['grid', 'Website, CMS and CRM together'],
  '/careers': ['people', 'Open roles and how we hire'],
  '/#industries': ['grid', 'Choose an industry workflow'],
  '/#faq': ['loop', 'Scope, cost and results'],
};

/** Use the same destinations on every page, including the mobile menu. */
export function headerNavigation(): Menu[] {
  const menu = navigation();
  const group = (label: string) => menu.find(item => item.label === label)?.children ?? [];
  const items: Menu[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about', children: [...group('About')] },
    { label: 'Divisions', href: '/#divisions', children: [...group('Our divisions')] },
    { label: 'Trade Minds ONE', href: '/solutions/trade-minds-one' },
    { label: 'Company', href: '/about', children: [
      { label: 'How we measure results', href: '/case-studies' },
      { label: 'Tools and insights', href: '/insights' },
      { label: 'Growth assessment', href: '/assessment' },
      { label: 'Business systems', href: '/solutions/business-management-systems' },
      { label: 'Industries', href: '/#industries' },
      { label: 'Careers', href: '/careers' },
      { label: 'FAQ', href: '/#faq' },
    ] },
  ];
  return items.filter(item => canLink(item.href)).map(m => ({
    ...m, children: m.children?.filter(c => canLink(c.href)).map(c => ({ ...c, icon: details[c.href]?.[0], text: details[c.href]?.[1] })),
  }));
}
