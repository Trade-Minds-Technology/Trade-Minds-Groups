// Keep an unaltered download. The website has its own native content and individual diagrams.
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const pdf = resolve(process.argv[2] || '../../documents/trademindone.pdf');
mkdirSync('assets/catalogue',{recursive:true});
copyFileSync(pdf,'assets/catalogue/trademindone.pdf');
