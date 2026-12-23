import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mode, repository } from '@/lib/site';

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if(mode!=='review'||!repository.byId(4)||file!=='trademindone.pdf') return new Response(null,{status:404});
  const source = await readFile(join(process.cwd(),'assets','catalogue','trademindone.pdf'));
  return new Response(new Uint8Array(source),{headers:{
    'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="trademindone.pdf"',
    'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow, noarchive'
  }});
}
