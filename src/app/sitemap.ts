import type { MetadataRoute } from 'next';
import { repository } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || 'http://localhost:3005';
  return repository.routes.filter(r => r.stage === 'approved').map((r) => ({ url: new URL(r.path as string, base).href }));
}
