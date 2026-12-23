import { defineConfig, devices } from '@playwright/test';

// Production builds only. Run `npm run build` and `node scripts/build-public.mjs` first.
// If port 3005 is in use, for example by `npm run dev`, set REVIEW_PORT so the production build is tested instead.
const port = process.env.REVIEW_PORT || '3005';
const site = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 90_000,
  fullyParallel: true,
  workers: 6,
  reporter: [['list'], ['json', { outputFile: 'docs/results/e2e.json' }]],
  use: { baseURL: site },
  webServer: [
    { command: `npx next start -H 127.0.0.1 -p ${port}`, url: site, reuseExistingServer: true },
    { command: 'node scripts/start-variant.mjs public', url: 'http://127.0.0.1:3006', reuseExistingServer: false },
    { command: 'node scripts/start-variant.mjs crm', url: 'http://127.0.0.1:3007', reuseExistingServer: false },
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
