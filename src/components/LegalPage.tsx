import { onHold } from '@/lib/site';
import { notFound } from 'next/navigation';
import { PageHero } from './ui';
import s from './pages.module.css';

export function LegalPage({ title, lede, sections }: { title: string; lede: string; sections: [string, string][] }) {
  if (onHold) notFound();
  return (
    <>
      <PageHero crumbs={[[title]]} label="Website policies" title={title} lede={lede} />
      <div className={`wrap section ${s.prose}`}>{sections.map(([h, t]) => <section key={h} data-reveal="policy"><h2>{h}</h2><p>{t}</p></section>)}</div>
    </>
  );
}
