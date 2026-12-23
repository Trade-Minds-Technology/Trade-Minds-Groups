import type { MetadataRoute } from 'next';
import { office } from '@/content/company';
import { repository } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || office.url;
  return repository.routes.filter(r => r.stage === 'approved').map((r) => ({ url: new URL(r.path as string, base).href }));
}
