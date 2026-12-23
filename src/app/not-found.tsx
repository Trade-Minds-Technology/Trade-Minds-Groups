import type { Metadata } from 'next';
import Link from 'next/link';
import { canLink } from '@/lib/site';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap section">
      <p className="label">Page not found</p>
      <h1>This page is not available.</h1>
      <p>The link may be out of date, or the content has not been published.</p>
      <div className="actions"><Link className="btn" href="/">Go to the home page</Link>{canLink("/contact") && <Link className="link" href="/contact">Contact us</Link>}</div>
    </div>
  );
}
