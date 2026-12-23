import { readFileSync, readdirSync } from 'node:fs';

const prefix = '/Trade-Minds-Groups/';
const files = new Set(readdirSync('out', { recursive: true }).map(name => name.replaceAll('\\', '/')));
const { routes } = JSON.parse(readFileSync('content/site-map.json', 'utf8'));
const pages = routes.filter(route => route.path && route.stage !== 'draft-only').map(route => route.path);
pages.push('/privacy', '/terms');
const errors = new Set();

for (const file of ['.nojekyll', '404.html', 'robots.txt', 'sitemap.xml']) {
  if (!files.has(file)) errors.add('Missing ' + file);
}
for (const file of files) {
  if (/^(?:api|one-figures)\/|\.pdf$/i.test(file)) errors.add('Private file in export: ' + file);
}

let links = 0;
for (const page of pages) {
  const file = page === '/' ? 'index.html' : page.slice(1) + '/index.html';
  const html = readFileSync('out/' + file, 'utf8');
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
console.log('Verified %d pages and %d local links and assets under %s', pages.length, links, prefix);
