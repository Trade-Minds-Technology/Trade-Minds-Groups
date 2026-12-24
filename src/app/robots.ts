import type { MetadataRoute } from 'next';
import { discoverable, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!discoverable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: siteUrl.pathname },
    sitemap: new URL('sitemap.xml', siteUrl).href,
  };
}
