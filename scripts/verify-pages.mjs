import { readFileSync, readdirSync } from 'node:fs';

const prefix = '/Trade-Minds-Groups/';
const files = new Set(readdirSync('out', { recursive: true }).map(name => name.replaceAll('\\', '/')));
const { routes } = JSON.parse(readFileSync('content/site-map.json', 'utf8'));
const published = routes.filter(route => route.path && route.stage !== 'draft-only').map(route => route.path);
const pages = [...published, '/privacy', '/terms'];
const home = process.env.SITE_URL || 'https://trade-minds-technology.github.io/Trade-Minds-Groups/';
const canonical = path => home + (path === '/' ? '' : path.slice(1) + '/');
const publicUrls = new Set(published.map(canonical));
const titles = new Set();
const descriptions = new Set();
const errors = new Set();

for (const file of ['.nojekyll', '404.html', 'robots.txt', 'sitemap.xml']) {
  if (!files.has(file)) errors.add('Missing ' + file);
}
for (const file of files) {
  if (/^(?:api|one-figures)\/|\.pdf$/i.test(file)) errors.add('Private file in export: ' + file);
}

// Check what crawlers receive before the browser loads any JavaScript.
const robots = readFileSync('out/robots.txt', 'utf8');
if (!robots.includes('Sitemap: ' + home + 'sitemap.xml') || /^Disallow:\s*\//mi.test(robots)) {
  errors.add('The public robots file blocks crawling or points to the wrong sitemap');
}
const xml = readFileSync('out/sitemap.xml', 'utf8');
const listed = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
if (listed.length !== publicUrls.size || [...publicUrls].some(url => !listed.includes(url))) {
  errors.add('Sitemap must contain each published URL exactly once');
}
if (!/<meta name="robots" content="noindex/.test(readFileSync('out/404.html', 'utf8'))) {
  errors.add('404 page needs noindex');
}

function verifySeo(page, html) {
  const url = canonical(page);
  const check = (ok, reason) => { if (!ok) errors.add(page + ' → ' + reason); };
  const head = html.split('</head>')[0];
  const tags = new Map(Array.from(head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g), m => [m[1], m[2]]));
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = tags.get('description');
  check(title && !titles.has(title), 'missing or duplicate title');
  check(description && !descriptions.has(description), 'missing or duplicate description');
  titles.add(title);
  descriptions.add(description);
  check(html.match(/<h1[\s>]/g)?.length === 1, 'expected one h1');
  check(head.match(/<link rel="canonical"/g)?.length === 1 && head.includes('rel="canonical" href="' + url + '"'), 'canonical');
  check(tags.get('og:url') === url && tags.get('og:title') === title && tags.get('og:description') === description, 'social metadata');
  const image = tags.get('og:image');
  check(image?.startsWith(home) && files.has(image.slice(home.length)) && tags.get('og:image:alt'), 'share image');
  check(tags.get('twitter:image') === image && tags.get('twitter:card') === 'summary_large_image', 'Twitter card');
  const isPublic = publicUrls.has(url);
  const directive = tags.get('robots') || '';
  check(isPublic ? /^index, follow\b/.test(directive) : /^noindex\b/.test(directive), 'robots');
  if (!isPublic) return;

  const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  const graph = json ? JSON.parse(json)['@graph'] : [];
  const entry = type => graph.find(node => node['@type'] === type);
  check(entry('Organization')?.url === home && entry('WebSite')?.url === home, 'organization or site schema');
  check(graph.some(node => node['@id'] === url + '#webpage' && node.url === url), 'page schema');
  if (page !== '/') check(entry('BreadcrumbList')?.itemListElement.at(-1)?.item === url, 'breadcrumb');
  if (/^\/(divisions|systems)\//.test(page) || page === '/solutions/trade-minds-one') {
    check(entry('Service')?.url === url, 'service schema');
  }
}

let links = 0;
for (const page of pages) {
  const file = page === '/' ? 'index.html' : page.slice(1) + '/index.html';
  const html = readFileSync('out/' + file, 'utf8');
  verifySeo(page, html);
  if (/Private review|pending evidence and permission|The figures await verification/i.test(html)) {
    errors.add('Private review content in ' + file);
  }
  // A root-relative URL that works locally can break under the Pages project path.
  for (const [, attr, value] of html.matchAll(/\s(href|src|srcset)="(\/(?!\/)[^"]*)"/gi)) {
    const urls = attr.toLowerCase() === 'srcset' ? value.split(',') : [value];
    for (const url of urls) {
      const path = url.trim().split(/[\s?#]/)[0];
      const target = path.slice(prefix.length).replace(/\/$/, '');
      const index = target ? target + '/index.html' : 'index.html';
      if (!path.startsWith(prefix) || (!files.has(target) && !files.has(index))) {
        errors.add(file + ' → ' + path);
      }
      links++;
    }
  }
}
if (errors.size) throw new Error([...errors].join('\n'));
console.log('Verified SEO for %d sitemap URLs, two drafts and the 404 page', publicUrls.size);
console.log('Verified %d pages and %d local links and assets under %s', pages.length, links, prefix);
