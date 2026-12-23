import { notFound } from 'next/navigation';
import { route } from './site';

/** A page exists only when its sitemap record is visible in this mode. */
export function gate(id: number) {
  const record = route(id);
  if (!record) notFound();
  return record;
}
