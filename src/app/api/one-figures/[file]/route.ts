import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import figures from '@/content/one-figures.json';
import { mode, repository } from '@/lib/site';

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const {file} = await params;
  const id = /^([a-z]+)\.webp$/.exec(file)?.[1];
  if (mode !== 'review' || !repository.byId(4) || !id || !Object.hasOwn(figures,id)) {
    return new Response(null,{status:404});
  }
  const data = await readFile(join(process.cwd(),'assets','one-figures',file));
  return new Response(new Uint8Array(data),{headers:{
    'Content-Type':'image/webp', 'Cache-Control':'private, max-age=3600',
    'X-Robots-Tag':'noindex, nofollow, noarchive'
  }});
}
