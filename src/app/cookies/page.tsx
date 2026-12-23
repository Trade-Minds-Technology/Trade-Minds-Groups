import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { legal } from '@/content/legal';

export const metadata: Metadata = { title: legal.cookies.title };
export default function Page() { return <LegalPage {...legal.cookies} />; }
