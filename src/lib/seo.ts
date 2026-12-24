import type { Metadata } from 'next';
import { office } from '@/content/company';
import { photo } from '@/content/photos';
import { seoPages } from '@/content/seo';
import { mode, onHold, repository } from './site';

const pagesBuild = process.env.GITHUB_PAGES === 'true';
// Only the public Pages workflow supplies SITE_URL for static exports.
export const siteUrl = new URL((process.env.SITE_URL || office.url).replace(/\/+$/, '') + '/');
export const discoverable = !onHold && (pagesBuild ? !!process.env.SITE_URL : mode === 'public');
export const websiteLabel = siteUrl.hostname === office.domain ? office.domain : 'Trade Minds Groups home';

export function canonicalUrl(path: string) {
  const slug = path.replace(/^\/+|\/+$/g, '');
  return new URL(slug + (slug && pagesBuild ? '/' : ''), siteUrl).href;
}

export function indexable(path: string) {
  const page = seoPages[path];
  return discoverable && !!page && !page.draft && !!repository.byPath(path);
}

export function pageDetails(path: string) {
  const page = seoPages[path];
  if (!page) throw new Error('Missing SEO details for ' + path);
  const { large, alt } = photo(page.image);
  // Photo paths already include the project prefix. Resolve against the origin once.
  const image = {
    url: new URL(large.src, siteUrl).href,
    width: large.width, height: large.height, type: 'image/webp', alt,
  };
  return { ...page, title: page.title + ' | ' + office.name, url: canonicalUrl(path), image };
}

export function pageMetadata(path: string): Metadata {
  if (onHold) return { title: { absolute: office.name }, robots: { index: false, follow: false } };
  const { title, description, url, image } = pageDetails(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: indexable(path)
      ? { index: true, follow: true, 'max-image-preview': 'large' }
      : { index: false, follow: discoverable },
    openGraph: {
      type: 'website', locale: 'en_IN', siteName: office.name, url, title, description, images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
