import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mode, repository } from '@/lib/site';

// The original contains unapproved claims, contact details and imagery.
// Serve only individually named assets in the private build, never through public/.
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const pdf = file === 'trademindone.pdf';
  if (mode !== 'review' || !repository.byId(4) ||
      (!pdf && !/^(?:cover|[1-9]|[12][0-9]|3[01])\.webp$/.test(file))) {
    return new Response(null, { status: 404 });
  }
  const data = await readFile(join(process.cwd(), 'assets', 'catalogue', file));
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': pdf ? 'application/pdf' : 'image/webp',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      ...(pdf ? { 'Content-Disposition': 'attachment; filename="trademindone.pdf"' } : {}),
    },
  });
}
