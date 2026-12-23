import { mode } from '@/lib/site';
import { Icon } from '@/components/Icon';
import s from './one.module.css';

export function OriginalDocument() {
  if(mode!=='review') return null;
  return <a className={s.read} href="/api/one-catalogue/trademindone.pdf" download>
    <Icon name="list" size={20}/> Download original PDF · 31 pages
  </a>;
}
