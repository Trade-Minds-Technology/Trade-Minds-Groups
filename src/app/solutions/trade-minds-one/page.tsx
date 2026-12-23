import type { Metadata } from 'next';
import { Band, Breadcrumbs, Cta, Disclosure, Photo, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { HealthCheck } from '@/components/HealthCheck';
import { Roadmap } from '@/components/Roadmap';
import { method } from '@/content/one';
import { symptoms, inaction, providerComparison, coverage, providers, frameworks, implementation,
  firstQuarter, fullYear, transformation, questions } from '@/content/one-catalogue';
import { gate } from '@/lib/gate';
import { mode } from '@/lib/site';
import { OriginalDocument } from './Catalogue';
import { DirectPage, ExpandSections } from './Inline';
import { AcademyContact, CaseStory, Experience } from './Academy';
import { FiveCapacities, Network } from './Networks';
import { BusinessReality, ClientFit, Transformation, Delivery, Responsibilities } from './Explorers';
import { Journey } from './Journey';
import d from './direct.module.css';
import { CapacityExplorer, CostExample, AssessmentWheel, JumpMenu } from './Interactions';
import shared from '@/components/pages.module.css';
import s from './one.module.css';

export const metadata: Metadata = {
  title: 'Trade Minds ONE · Profit Acceleration System',
  description: 'From stuck to scalable. Explore the five capacities, growth assessment, first 90 days and 12-month implementation journey for Indian SMEs and MSMEs.',
};

const contents = [['business-health','Business fit'],['cost','Cost'],['comparison','Comparison'],['capacities','Five capacities'],
  ['method','Method'],['roadmap','Roadmap'],['transformation','Results'],['responsibilities','Delivery'],['diagnosis','Assessment'],['faq','FAQ']];

function Comparison({labels,rows}:{labels:string[];rows:string[][]}) {
  return <div className={s.table}><table>
    <thead><tr>{labels.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
    <tbody>{rows.map(([name,...columns])=><tr key={name}><th scope="row">{name}</th>
      {columns.map((value,i)=><td data-caption={labels[i+1]} key={value}>{value}</td>)}</tr>)}</tbody>
  </table></div>;
}
function CoverageTable() {
  const symbols=['—','◐','✓'];
  const meanings=['Not normally included','Limited or partial','Complete coverage'];
  return <>
    <p>Five different vendors or one connected growth system? The catalogue compares a typical service scope. Individual providers may offer different services.</p>
    <ul className={s.key}>{meanings.map((text,i)=><li key={text}><b aria-hidden="true">{symbols[i]}</b> {text}</li>)}</ul>
    <div className={s.matrix} role="region" tabIndex={0} aria-label="Typical service coverage by provider">
      <table><thead><tr><th scope="col">Business capacity</th>{providers.map(name=><th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>{coverage.map(([label,values])=><tr key={label}><th scope="row">{label}</th>{values.map((value,i)=>
          <td key={providers[i]}><span aria-hidden="true">{symbols[value]}</span><span className="sr">{meanings[value]}</span></td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className={d.takeaway}>Specialists solve one part. Trade Minds ONE connects the complete business through one coach, one strategy, five connected capacities and one growth system.</p>
  </>;
}
function Hero() {
  return <header id="one-intro" className={s.hero} data-inner-hero="">
    <div className="wrap">
      <Breadcrumbs items={[[ 'Solutions' ],[ 'Trade Minds ONE' ]]}/>
      <div className={s.heroLayout}>
        <div className={s.copy}>
          <p className="label">Trade Minds ONE</p>
          <h1>From stuck<br/><em>to scalable.</em></h1>
          <h2>Profit Acceleration System</h2>
          <p>One coach. One strategy. Five capacities. One implementation rhythm.</p>
          <p>Designed for established Indian SMEs and MSMEs, and selected growth-minded entrepreneurs and startups.</p>
          <div className="actions"><Cta href="/assessment">Start your growth assessment</Cta>
            <OriginalDocument/>
          </div>
        </div>
        <div className={s.scene} data-scene="one">
          <div className={d.heroPhoto}>
            <Photo name="one" priority sizes="(max-width: 760px) 94vw, 48vw"/>
            <span>Business growth and transformation</span>
          </div>
          <svg className={d.sweep} aria-hidden="true" viewBox="0 0 600 490" fill="none">
            <defs><linearGradient id="sweep-line"><stop stopColor="#6932ff"/><stop offset="1" stopColor="#13ccf2"/></linearGradient></defs>
            {[0,1,2,3].map(i=><path key={i} stroke="url(#sweep-line)" strokeWidth={i===0?3:1.1} opacity={1-i*.2} pathLength="1" d={'M-6 '+(246+i*11)+'C-62 620 635 413 603 '+(62+i*15)}/>)}
          </svg>
          <a className={s.shortcut} href="#capacities"><span>One connected system</span><strong>Five capacities <Icon name="drop" size={18}/></strong></a>
        </div>
      </div>
    </div>
  </header>;
}

export default function One() {
  gate(4);
  const review = mode==='review';
  return <DirectPage review={review} className={s.page}>
    <Hero/>
    <nav className={shared.toc+' '+d.nav} aria-label="On this page">
      <div className="wrap">
        <JumpMenu review={review}/>
        <ul>{contents.map(([id,label])=><li key={id}><a href={'#'+id}>{label}</a></li>)}</ul>
        <ExpandSections/>
      </div>
    </nav>

    <Section id="business-health" label="The business reality" title={<>Hard work builds your business. <em>Systems help it scale.</em></>}
      intro="Winning in business is a game of skill, systems and strategy. The next stage requires marketing, sales, team, processes and technology to work together.">
      <BusinessReality/>
      <Disclosure id="audience" title="Is Trade Minds ONE right for your business?">
        <ClientFit/>
        <p className="notice">Idea-stage ventures without customers, commitment or implementation capacity are not suitable for the complete system.</p>
      </Disclosure>
      <Disclosure id="symptoms" title="Are you working hard but still stuck? Check 15 challenges">
        <p>If five or more of these problems are present, your business may be missing important growth capacities.</p>
        <HealthCheck groups={symptoms} showThreshold/>
      </Disclosure>
    </Section>

    <section id="cost" className={'section '+s.ice} data-chapter="">
      <div className="wrap">
        <CostExample/>
        <Disclosure id="inaction" title="The cost is not only money">
          <h3>The original scenario</h3><p>At ₹20 lakh annual profit, the flat three-year total is ₹60 lakh. With 20% yearly improvement, the total reaches ₹87.36 lakh and the potential difference is ₹27.36 lakh.</p>
          {review&&<p className="note">The original table prints ₹20 lakh for the three-year flat total. The calculation here includes all three years.</p>}
          <Comparison labels={['Without action','With the right system']} rows={inaction}/>
          <p>Doing nothing is also a decision. The cost may appear as profit you never earn, time you never recover and growth you never achieve.</p>
        </Disclosure>
      </div>
    </section>

    <Section id="coordination" label="The hidden growth killer" title={<>Who connects <em>the work?</em></>}>
      <div className={s.disconnected}>
        <div>
          <h3>Disconnected vendors</h3>
          <p>Different vendors handle marketing, sales, recruitment, training and CRM. There is little coordination between them. Each vendor works only within its own activity. No one person owns the complete business result. When results are weak, one vendor blames another.</p>
          <p>The business owner pays the cost in time, money and peace of mind. Individual vendors can be strong while nobody owns the connection between all the activities.</p>
          <strong>You need one connected system to scale the business.</strong>
        </div>
        <Network/>
      </div>
      <div id="comparison" className={s.details}>
        <Disclosure id="differences" title="Vendor model vs system model · 12 differences"><Comparison labels={['Area','Typical vendor model','Trade Minds ONE system model']} rows={providerComparison}/></Disclosure>
        <Disclosure id="coverage" title="Compare coverage across five types of provider"><CoverageTable/></Disclosure>
      </div>
    </Section>

    <FiveCapacities/>
    <CapacityExplorer/>

    <section className={'section '+s.ice} data-chapter="" id="connections"><div className="wrap">
      <p className="label">One connected system</p><h2>How the five capacities <em>work together.</em></h2>
      <Network outcomes/>
      <Disclosure title="What happens when one link is weak?"><ol className={d.catalog}>{frameworks.map(f=><li key={f.name}><b>{f.title}</b><p>{f.role}</p></li>)}</ol><Ticks plain items={[1,2,3,4,0].map(i=>frameworks[i].gap)}/></Disclosure>
    </div></section>

    <Section id="method" label="Implementation journey" title="How we move from stuck to scalable."
      intro="We start with the facts. Diagnosis comes before decisions about software, advertising or hiring.">
      <Journey steps={method} descriptions={implementation}/>
    </Section>

    <Section id="roadmap" label="The complete engagement" title={<>The first 90 days and <em>the year ahead.</em></>} tint
      intro="Clarity first. Quick wins next. Capability building begins. The exact sequence changes after diagnosis. Every business needs a different mix of activities at each stage.">
      <div className={s.timeline}>
        <div id="first-quarter"><h3>The first 90 days</h3><Roadmap phases={firstQuarter} label="First 90 days"/></div>
        <div id="full-year" data-figure="year"><h3>A 12-month capability-building journey</h3><Roadmap phases={fullYear} label="Twelve months" chart/></div>
      </div>
      <Disclosure title="What must be clear by Day 90">
        <Ticks items={['The real reasons the business is stuck.','The first capacities to strengthen.','Who owns every important action.','Which numbers to review every week and month.','The next six to twelve months of implementation.']}/>
      </Disclosure>
    </Section>

    <Section id="transformation" label="Business transformation" title="What changes after implementation?"
      intro="These are the intended changes. The results depend on the agreed scope and implementation.">
      <Transformation/>
      <div className={s.details}>
        <Disclosure title="Compare all six changes"><Comparison labels={['Business area','Before','After']} rows={transformation}/></Disclosure>
        <Disclosure id="story" title="Anonymised transformation story"><CaseStory/></Disclosure>
        <Disclosure id="experience" title="Leadership and experience"><Experience/></Disclosure>
      </div>
    </Section>

    <section className={'section '+s.ice} data-chapter="" id="responsibilities"><div className="wrap">
      <Delivery/>
      <Disclosure id="ownership" title="Who is responsible for what?"><Responsibilities type="ownership"/></Disclosure>
      <Disclosure id="outputs" title="What will the business actually receive?"><Responsibilities type="outputs"/>
        <p className="notice">Final deliverables, timeline and investment are confirmed after diagnosis and depend on the capacities selected.</p></Disclosure>
    </div></section>

    <section className={'section '+s.assessment} data-chapter="" id="diagnosis"><div className="wrap">
      <AssessmentWheel/>
      <h3>What you receive</h3><Ticks columns items={['Overall business health score from the full diagnosis','Clear strengths and weak areas','Root causes behind stalled growth','Priority actions for the next stage','Business diagnostic report and growth direction']}/>
    </div></section>

    <Section id="faq" label="Frequently asked questions" title="What business owners usually want to know." tint>
      {questions.map(([q,a])=><Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
    </Section>
    <Section id="next" label="Why Trade Minds Academy" title="Built for field implementation.">
      <div className={shared.two}>
        <div><h3>Your one-stop growth partner</h3><p>Trade Minds ONE is built around the realities of Indian SME and MSME owners. It combines coaching, marketing, sales, people, process and technology under one implementation direction.</p>
          <Ticks items={['Diagnosis before recommendation.','A strategy customised to your business.','Practical support throughout implementation.','One coordination rhythm across all capacities.','Simple numbers, visible ownership and regular reviews.','Capability transfer that reduces permanent dependency.']}/>
        </div>
        <div><h3>Your next step</h3><p>Apply for the Trade Minds ONE Business Growth Assessment to identify your present growth stage, critical bottlenecks, missing capacities and the right first implementation priority.</p>
          <ol className={s.steps}>{['Complete the initial business questionnaire.','Attend the owner-level diagnosis discussion.','Review the findings and priority roadmap.','Choose the right starting point for implementation.'].map((item)=><li key={item}>{item}</li>)}</ol>
          <OriginalDocument/>
        </div>
      </div>
      <AcademyContact/>
    </Section>
    <Band title="Bring disconnected activities into one connected growth system." text="Start with clarity. Build the right capacities. Move from stuck to scalable.">
      <Cta href="/assessment">Start your growth assessment</Cta><Cta href="/contact?service=trade-minds-one" variant="quiet">Speak to the team</Cta>
    </Band>
  </DirectPage>;
}