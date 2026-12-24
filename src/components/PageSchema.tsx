import { office } from '@/content/company';
import { seoPages } from '@/content/seo';
import { canonicalUrl, indexable, pageDetails } from '@/lib/seo';

export function PageSchema({ path }: { path: string }) {
  if (!indexable(path)) return null;
  const page = pageDetails(path);
  const home = canonicalUrl('/');
  const company = { '@id': home + '#organization' };
  const website = { '@id': home + '#website' };
  const graph: object[] = [
    {
      ...company, '@type': 'Organization', name: office.name, url: home,
      logo: new URL('brand/trade-minds.webp', home).href,
      telephone: office.tel.slice(4),
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.street + ', ' + office.area,
        addressLocality: office.city, addressRegion: office.region,
        postalCode: office.postcode, addressCountry: 'IN',
      },
    },
    { ...website, '@type': 'WebSite', name: office.name, url: home, publisher: company, inLanguage: 'en-IN' },
  ];

  const breadcrumb = path === '/' ? undefined : { '@id': page.url + '#breadcrumb' };
  if (breadcrumb) {
    const trail = page.parent ? ['/', page.parent, path] : ['/', path];
    graph.push({
      ...breadcrumb, '@type': 'BreadcrumbList',
      itemListElement: trail.map((route, i) => ({
        '@type': 'ListItem', position: i + 1, name: seoPages[route].label, item: canonicalUrl(route),
      })),
    });
  }

  let mainEntity;
  if (page.service) {
    mainEntity = { '@id': page.url + '#service' };
    graph.push({
      ...mainEntity, '@type': 'Service', name: page.service, serviceType: page.service,
      url: page.url, provider: company, description: page.description, image: page.image.url,
    });
  } else if (page.type === 'AboutPage' || page.type === 'ContactPage') {
    mainEntity = company;
  }
  graph.push({
    '@type': page.type ?? 'WebPage', '@id': page.url + '#webpage', url: page.url,
    name: page.title, description: page.description, inLanguage: 'en-IN', image: page.image.url,
    isPartOf: website, publisher: company, breadcrumb, mainEntity,
  });
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
