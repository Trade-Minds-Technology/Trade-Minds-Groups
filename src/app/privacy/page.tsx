import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/LegalPage';
import { legal } from '@/content/legal';

export const metadata = pageMetadata('/privacy');
export default function Page() { return <LegalPage {...legal.privacy} />; }
