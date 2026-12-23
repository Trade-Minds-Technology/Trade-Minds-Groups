import { Icon } from './Icon';

type Resource = { id:string; title:string; type:string; blurb:string; href:string; icon:string };
export function ResourceCards({items,current}:{items:Resource[];current?:string}) {
  return <div className="resource-grid tinted">
    {items.map(t=><a key={t.id} href={t.href} aria-current={current===t.id?'true':undefined} data-tool={t.id}>
      <span className="ico"><Icon name={t.icon}/></span>
      <div><small>{t.type}</small><h3>{t.title}</h3><p>{t.blurb}</p></div>
      <Icon name="diagonal"/>
    </a>)}
  </div>;
}
