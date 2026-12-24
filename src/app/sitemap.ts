import type { MetadataRoute } from 'next';
import { seoPages } from '@/content/seo';
import { canonicalUrl, indexable } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(seoPages).filter(indexable).map(path => ({ url: canonicalUrl(path) }));
}
