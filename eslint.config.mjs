import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/**', 'test-results/**', '.next-public/**', 'node_modules/**', 'public/**', 'next-env.d.ts'] },
  ...next, ...typescript,
  // Photographs ship as pre-sized WebP variants with explicit dimensions, so plain <img> is deliberate.
  { rules: { '@next/next/no-img-element': 'off' } },
];
export default config;
