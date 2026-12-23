import type { MetadataRoute } from 'next';

// The preview is private: nothing may be crawled.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
