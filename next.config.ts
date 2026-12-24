import type { NextConfig } from 'next';

const isGhPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGhPages ? '/Trade-Minds-Groups' : '';

const config: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  turbopack: { root: __dirname },
  ...(isGhPages ? {
    output: 'export',
    basePath,
    assetPrefix: `${basePath}/`,
    trailingSlash: true,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
  } : {
    async rewrites() {
      // The private review and public build share the local public/ directory.
      // Require a separate release decision for photography, including direct asset URLs.
      const block = process.env.SITE_MODE === 'public' && process.env.PHOTOS_APPROVED !== 'yes';
      return { beforeFiles: block ? [{ source: '/photos/:path*', destination: '/unavailable-photo' }] : [] };
    },
    async headers() {
      const headers = [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ];
      if (process.env.SITE_MODE !== 'public' || process.env.RELEASE_APPROVED !== 'yes' || process.env.PHOTOS_APPROVED !== 'yes') {
        headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
      }
      return [{ source: '/:path*', headers }];
    },
  }),
};
export default config;
