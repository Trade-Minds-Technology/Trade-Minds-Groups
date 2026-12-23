// Test servers: "public" serves the public-mode build; "crm" serves the review build with the accepting CRM fixture.
import { spawn } from 'node:child_process';
const variant = process.argv[2];
const env = variant === 'public' ? { SITE_MODE: 'public', NEXT_DIST_DIR: '.next-public' } : { CRM_FIXTURE: 'accept' };
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', variant === 'public' ? '3006' : '3007'], { stdio: 'inherit', env: { ...process.env, CRM_ENDPOINT: '', CRM_TOKEN: '', ...env } });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
