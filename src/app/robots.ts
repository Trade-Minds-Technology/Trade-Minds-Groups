import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// The preview is private: nothing may be crawled.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
