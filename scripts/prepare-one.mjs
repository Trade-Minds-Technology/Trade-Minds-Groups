// Rebuild the local catalogue when the supplied PDF changes. Requires Poppler.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import sharp from 'sharp';

const pdf = resolve(process.argv[2] || '../../documents/trademindone.pdf');
const out = resolve('assets/catalogue');
const work = mkdtempSync(join(tmpdir(),'tm-one-catalogue-'));
try {
  execFileSync('pdftoppm',['-png','-scale-to','1900',pdf,join(work,'one')]);
  const images = readdirSync(work).filter(f=>/^one-\d+\.png$/.test(f)).sort();
  if (images.length !== 31) throw Error('Check the page index against the updated PDF before importing.');
  mkdirSync(out,{recursive:true});
  for (const [i,file] of images.entries()) {
    const original = join(work,file);
    if (!i) await sharp(original).resize(620).webp({quality:90}).toFile(join(out,'cover.webp'));
    await sharp(original).webp({quality:91, smartSubsample:true}).toFile(join(out,(i+1)+'.webp'));
  }
  copyFileSync(pdf,join(out,'trademindone.pdf'));
  console.log('Prepared',images.length,'private catalogue pages and the source PDF.');
} finally {
  for(const name of readdirSync(work)) if(/^one-\d+\.png$/.test(name)) rmSync(join(work,name));
  const {rmdirSync}=await import('node:fs');
  rmdirSync(work);
}
