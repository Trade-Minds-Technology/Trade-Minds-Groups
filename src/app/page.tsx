import { FirstQuarter, ToolLinks } from '@/components/HomeHighlights';
import { Experience, Belief, Reality, Stories, Questions } from '@/components/DesignChapters';
import { Industries } from '@/components/Industries';
import { pageMetadata } from '@/lib/seo';
import { PageSchema } from '@/components/PageSchema';
import { DesignMotion } from '@/components/DesignMotion';
import Link from 'next/link';
import { Cta, Photo } from '@/components/ui';
import { DivisionFan } from '@/components/DivisionFan';
import { HeroMarquee } from '@/components/HeroMarquee';
import { HeroMotion } from '@/components/HeroMotion';
import { OnePreview } from '@/components/OnePreview';
import { Icon } from '@/components/Icon';
import { Waves } from '@/components/Waves';
import { divisions } from '@/content/divisions';
import { ninety } from '@/content/one';
import { photo } from '@/content/photos';
import { systems } from '@/content/systems';
import { assetPath, canLink, route, onHold } from '@/lib/site';
import s from './home.module.css';

export const metadata = pageMetadata('/');

const dayRange = (when: string) => when.replace('Days ', '').split('–').map(Number);

/** Three or more fine ellipses around a functional icon: the restrained stand-in for the sample's rendered objects. */
function Orb({ icon, id }: { icon: string; id: string }) {
  return (
    <span className={s.orb} aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none">
        <defs><linearGradient id={id} x1="0" x2="1" y1="1" y2="0"><stop stopColor="#7912ff" /><stop offset=".45" stopColor="#8474ff" /><stop offset="1" stopColor="#01a2e8" /></linearGradient></defs>
        <g stroke={`url(#${id})`} strokeWidth="1.6">{[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cx="100" cy="100" rx={92 - n * 2} ry={44 + n * 7} transform={`rotate(${-38 + n * 13} 100 100)`} opacity={1 - n * 0.16} />)}</g>
      </svg>
      <b><Icon name={icon} /></b>
    </span>
  );
}

export default function Home() {
  if (onHold) return <div className="wrap section"><img src={assetPath('/brand/mark.webp')} alt="" width="54" height="48" style={{ width: 54 }} /><h1>Trade Minds Groups</h1><p className="lede">Our website is being prepared.</p></div>;
  const cards = divisions.filter(d => route(d.id)).map(d => {
    const { large, srcSet } = photo(d.photo);
    return { slug: d.slug, name: d.name, tagline: route(d.id)!.tagline!, need: d.need, outcome: d.outcome, icon: d.icon, photo: { ...large, srcSet } };
  });
  const named = systems.filter((x) => route(x.id));
  const onePortal = { href: '/solutions/trade-minds-one', title: 'Trade Minds ONE', text: 'One coach for your whole growth plan.', icon: 'nodes' };
  const one = canLink(onePortal.href);
  const highlights = cards.map(({ name, icon, slug }) => ({ name, icon, href: `/divisions/${slug}` }));
  if (one) highlights.push({ name: onePortal.title, icon: onePortal.icon, href: onePortal.href });
  const portals = [
    onePortal,
    { href: '/assessment', title: 'Growth assessment', text: 'Find your first business priority.', icon: 'target' },
    { href: '/solutions/business-management-systems', title: 'Business systems', text: 'Connect your website and CRM.', icon: 'grid' },
  ].filter((p) => canLink(p.href));

  return (
    <>
      <PageSchema path="/" />
      <DesignMotion />
      <section data-section="01" id="home" className={s.hero} aria-labelledby="home-title">
        <HeroMotion />
        <div className={`wrap ${s.first}`}>
          <div className={s.lead}>
            <p className="label">Business growth &amp; transformation</p>
            <h1 id="home-title"><span>Build a Better</span> <span>Business. <em>Grow</em></span> <em className={s.last}>Without Boundaries.<svg className={s.underline} viewBox="0 0 340 14" aria-hidden="true" fill="none"><path d="M3 10Q144 -2 337 8" pathLength="1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></em></h1>
            <p className={s.copy}>Our Coimbatore team helps SMEs grow sales, build their brand, hire and train people, and automate daily work. Choose one division or connect all five with Trade Minds ONE.</p>
            <div className={s.actions}>
              <Cta href="/solutions/trade-minds-one">Discover Trade Minds ONE</Cta>
              <Link className={s.walk} href="/#divisions">See all divisions<Icon name="drop" /></Link>
            </div>
          </div>
          <div className={s.visual} data-hero-stage="">
            <div className={s.photo}><Photo name="hero" sizes="(max-width: 680px) 100vw, 67vw" priority /></div>
            {/* The orbit follows the outer edge of the photograph. */}
            <div className={s.orbit} aria-hidden="true">
              <svg className={s.trails} viewBox="0 0 800 650" fill="none">
                <defs><linearGradient id="orbit" x1="0" x2=".95" y1="1" y2="0"><stop stopColor="#7912ff" /><stop offset=".42" stopColor="#8474ff" /><stop offset="1" stopColor="#01a2e8" /></linearGradient></defs>
                <g className={s.lines} stroke="url(#orbit)" strokeWidth="1.55">{[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cx="420" cy="358" rx={388 + n * 14} ry={192 + n * 17} transform={`rotate(${-31 + n * 3} 420 358)`} opacity={1 - n * 0.16} pathLength="1" />)}</g>
                <g fill="#fff" strokeWidth="4"><circle cx="103" cy="327" r="8" stroke="#7912ff" /><circle cx="642" cy="98" r="9" stroke="#01a2e8" /></g>
              </svg>
            </div>
            {one && (
              <Link className={s.chip} href="/solutions/trade-minds-one#roadmap">
                <span className={s.chipName}>Growth roadmap<Icon name="diagonal" /></span>
                <b>90 days</b><small>First action plan</small>
                <span className={s.phases} aria-hidden="true">{ninety.map((p) => { const [from, to] = dayRange(p.when); return <i key={p.when} style={{ flexGrow: to - from + 1 }}><u>{from}–{to}</u></i>; })}</span>
                <span className="sr">: {ninety.map((p) => `${p.when.toLowerCase()} ${p.name.toLowerCase()}`).join(', ')}</span>
              </Link>
            )}
            <span className={s.script} aria-hidden="true"><img src={assetPath('/art/note.svg')} alt="" width={734} height={388} /><svg viewBox="0 0 70 51" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path pathLength="1" d="M9 4Q13 40 65 42M52 32l14 10-16 6" /></svg></span>
          </div>
        </div>
        <ul className={`wrap ${s.portals}`} data-hero-orbs="">
          {portals.map((p, i) => <li key={p.href} data-reveal="shortcut"><Link href={p.href}><Orb icon={p.icon} id={`orb-${i}`} /><span className={s.words}><strong>{p.title}</strong><small>{p.text}</small></span><i className={s.go}><Icon name="diagonal" /></i></Link></li>)}
        </ul>
      </section>

      <HeroMarquee items={highlights} />
      <Experience />
      <Reality />
      {one && <section data-section="08" id="one" className={`dark ${s.capacity}`} aria-labelledby="one-title"><OnePreview /></section>}
      <section data-section="07" id="divisions" className={s.fan} aria-labelledby="divisions-title">
        <DivisionFan cards={cards} label="Five specialist divisions" title={<h2 id="divisions-title">Where do you want <em>to grow?</em></h2>} />
      </section>

      <section id="industries" data-design="05" data-section="10" className="chapter home-industries">
        <div className="wrap">
          <div className="mh"><div><p className="label">Industries we serve</p><h2>Find your <em>industry solution.</em></h2></div><Link className="text-link" href="/solutions/business-management-systems#systems">Explore business systems <Icon name="arrow"/></Link></div>
          <Industries items={[
            { image: 'realestate', name:'Real estate', title:'From enquiry to booking', detail:'Give each buyer an owner, schedule a site visit and track the next decision. Review enquiries by source and follow-up date.', path: named.some(x=>x.id===12)?'/systems/real-estate':undefined },
            { image: 'trading', name:'Trading & distribution', title:'From order to dispatch', detail:'Connect sales commitments with warehouse handovers. Check who confirms availability, releases stock and updates the buyer.', path:named.some(x=>x.id===13)?'/systems/trading-distribution':undefined },
            { image: 'textiles', name:'Textiles & apparel', title:'From sample to repeat order', detail:'Map sample approvals, buyer feedback and repeat orders. Discuss how your team follows up before deciding on software.' },
          ]}/>
        </div>
      </section>
      <FirstQuarter />
      <Stories />
      <Belief />
      <ToolLinks />
      <Questions />
      <section data-section="20" id="contact" className={s.band} aria-labelledby="next-title">
        <Waves className={s.waves} />
        <div className={`wrap ${s.bandRow}`}>
          <div id="next-step" className={s.bandCopy} data-reveal>
            <p className="label">Your next step</p>
            <h2 id="next-title">What would you like <em>to improve first?</em></h2>
            <p>Answer 12 questions about your business or talk through a specific challenge with our team.</p>
            <div className={s.bandActions}>
              <Cta href="/assessment" variant="white"><span>Start your <span className={s.extra}>business growth </span>assessment</span></Cta>
              <Cta href="/contact" variant="text">Contact us</Cta>
            </div>
          </div>
          <svg className={s.bandArt} viewBox="0 0 600 420" fill="none" aria-hidden="true">
            <g className={s.bandLines} stroke="#88c7ff" opacity=".4"><ellipse cx="300" cy="210" rx="267" ry="148.5" transform="rotate(-32 300 210)" /><ellipse cx="300" cy="210" rx="306.5" ry="170" transform="rotate(-20 300 210)" /></g>
          </svg>
          <span className={s.bandMark} data-reveal="logo" aria-hidden="true"><img src={assetPath('/brand/trade-minds.webp')} alt="" width={180} height={161} loading="lazy" /></span>
        </div>
      </section>
    </>
  );
}
