import { systems } from '@/content/systems';
import { photo } from '@/content/photos';
import { route } from '@/lib/site';
import { Cta } from './ui';
import { Workflow } from './DesignInteractions';
import { SystemsPreview } from './SystemsPreview';
import s from '@/app/home.module.css';

export function SystemsChapter({children}:{children:React.ReactNode}) {
  const named=systems.filter(x=>route(x.id));
  return <section data-design="05" data-section="09" id="systems" className={s.systems} aria-labelledby="systems-title">
    <div className="wrap">
      <div className={s.heading} data-reveal>
        <div><p className="label">Technology</p><h2 id="systems-title">Business management <em>systems.</em></h2></div>
        <p>Connect your website, CMS and CRM. Follow one enquiry from marketing through sales, support and fulfilment.</p>
      </div>
      <div className="tour-systems" id="workflow-example">
        <Workflow/>
        <SystemsPreview items={named.map(x=>{
          const image = photo(x.photo);
          return {slug:x.slug,name:x.name,
            line:x.outcome,stages:x.journey.map(step=>step.stage).join(' → '),photo:{...image.large,srcSet:image.srcSet,alt:image.alt}};
        })}>
          <Cta href="#delivery">Review setup and pricing</Cta>
          <Cta href="/contact?service=technologies" variant="text">Discuss a demo</Cta>
        </SystemsPreview>
      </div>
      {children}
    </div>
  </section>;
}
