// A second build with SITE_MODE=public, used to prove gated content is unreachable.
import { spawnSync } from 'node:child_process';
const r = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], { stdio: 'inherit', env: { ...process.env, SITE_MODE: 'public', NEXT_DIST_DIR: '.next-public' } });
process.exit(r.status ?? 1);
