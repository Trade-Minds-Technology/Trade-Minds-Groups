// Only publish photographs selected for this application. Keep source material intact.
import { cpSync, mkdirSync, readFileSync, readdirSync, existsSync, unlinkSync } from 'node:fs';

const library = JSON.parse(readFileSync('src/content/photo-library.json', 'utf8'));
const files = new Set(Object.values(library).flatMap(({prefix,widths})=>widths.map(width=>prefix+'-'+width+'.webp')));
mkdirSync('public/brand', { recursive: true });
mkdirSync('public/photos', { recursive: true });
cpSync('assets/brand','public/brand',{recursive:true});
for (const file of files) {
  const source=file.startsWith('tmg-')?'assets/business/':'derived/photos/';
  cpSync(source+file, 'public/photos/'+file);
}
if (process.env.GITHUB_PAGES !== 'true' && existsSync('assets/one-figures')) {
  mkdirSync('public/one-figures', { recursive: true });
  for (const f of readdirSync('assets/one-figures')) if (f.endsWith('.webp')) cpSync(`assets/one-figures/${f}`, `public/one-figures/${f}`);
}
// Retire old generated copies only if their source still exists and is byte-identical.
for (const file of readdirSync('public/photos')) {
  if(files.has(file) || !/^[a-z0-9-]+\.webp$/.test(file)) continue;
  const copy='public/photos/'+file;
  const source=['derived/photos/','assets/photos/','assets/business/'].map(dir=>dir+file).find(path=>existsSync(path)&&readFileSync(copy).equals(readFileSync(path)));
  if(source) unlinkSync(copy);
}
