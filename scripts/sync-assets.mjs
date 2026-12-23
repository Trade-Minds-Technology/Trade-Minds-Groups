// Copy local review assets into public/. The originals in assets/ stay untouched. Public mode guards /photos until approval.
import { cpSync, mkdirSync, readdirSync } from 'node:fs';

mkdirSync('public/brand', { recursive: true });
mkdirSync('public/photos', { recursive: true });
cpSync('assets/brand', 'public/brand', { recursive: true });
for (const dir of ['assets/photos', 'derived/photos']) for (const f of readdirSync(dir)) if (f.endsWith('.webp')) cpSync(`${dir}/${f}`, `public/photos/${f}`);
