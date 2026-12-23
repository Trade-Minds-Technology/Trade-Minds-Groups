import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, Breadcrumbs, Cta, Disclosure, Photo, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { HealthCheck } from '@/components/HealthCheck';
import { Roadmap } from '@/components/Roadmap';
import { method } from '@/content/one';
import { symptoms, inaction, providerComparison, coverage, providers, frameworks, implementation,
  firstQuarter, fullYear, transformation, delivery, roles, deliverables, questions, areas } from '@/content/one-catalogue';
import { gate } from '@/lib/gate';
import { mode } from '@/lib/site';
import { Catalogue, CatalogueButton } from './Catalogue';
import { CapacityExplorer, CostExample, AssessmentWheel } from './Interactions';
import shared from '@/components/pages.module.css';
import s from './one.module.css';

export const metadata: Metadata = {
  title: 'Trade Minds ONE · Profit Acceleration System',
  description: 'From stuck to scalable. Explore the five capacities, growth assessment, first 90 days and 12-month implementation journey for Indian SMEs and MSMEs.',
};

const contents = [['business-health','Business fit'],['cost','Cost'],['comparison','Comparison'],['capacities','Five capacities'],
  ['method','Method'],['roadmap','Roadmap'],['transformation','Results'],['responsibilities','Delivery'],['diagnosis','Assessment'],['faq','FAQ']];

function Pairs({rows}:{rows:string[][]}) {
  return <dl className={s.pairs}>{rows.map(([label,description])=>
    <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>;
}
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
    <CatalogueButton page={11}>Original comparison</CatalogueButton>
  </>;
}
function Hero({review}:{review:boolean}) {
  return <header className={s.hero} data-inner-hero="">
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
            <CatalogueButton>Read all 31 pages</CatalogueButton>
          </div>
        </div>
        <div className={s.scene} data-scene="catalogue">
          <svg viewBox="0 0 610 510" aria-hidden="true" fill="none" className={s.orbits}>
            <defs><linearGradient id="one-ring"><stop stopColor="#7c5cff"/><stop offset="1" stopColor="#09b5e7"/></linearGradient></defs>
            <g stroke="url(#one-ring)" transform="rotate(-29 305 255)">
              {[0,1,2,3,4,5,6].map(i=><ellipse key={i} cx={305} cy={255} rx={303+i*10} ry={141+i*11} opacity={.67-i*.075} pathLength="1"/>)}
              <circle cx={25} cy={157} r={6} fill="#7231ec"/><circle cx={606} cy={337} r={7} fill="#18b3ef"/>
            </g>
          </svg>
          {review ? <CatalogueButton cover/> : <Photo name="strategy" priority sizes="45vw" className={s.fallback}/>}
          <a className={s.shortcut} href="#capacities"><span>One connected system</span><strong>Five capacities <Icon name="drop" size={18}/></strong></a>
        </div>
      </div>
    </div>
  </header>;
}

export default function One() {
  gate(4);
  const review = mode==='review';
  return <Catalogue enabled={review}><div className={s.page}>
    <Hero review={review}/>
    <nav className={shared.toc} aria-label="On this page"><ul className="wrap">{contents.map(([id,label])=>
      <li key={id}><a href={'#'+id}>{label}</a></li>)}</ul></nav>

    <Section id="business-health" label="The business reality" title={<>Hard work builds your business. <em>Systems help it scale.</em></>}
      intro="Winning in business is a game of skill, systems and strategy. The next stage requires marketing, sales, team, processes and technology to work together.">
      <div className={s.reality}>
        <div>
          <h3>Is this your business reality?</h3>
          <Ticks plain items={['A strong product, but revenue is stuck.','Years of experience, but profit is not improving.','Loyal customers, but growth is unpredictable.','Employees are working, but still waiting for your decisions.','The business is running, but everything depends on you.']}/>
        </div>
        <div className={s.promise}>
          <h3>What Trade Minds ONE helps you build</h3>
          <ul>{['Predictable revenue','Stronger profit','A capable team','Better systems and processes','Lower owner dependency','A scalable business'].map((goal,i)=>
            <li key={goal}><Icon name={['trend','coin','people','nodes','key','signal'][i]}/>{goal}</li>)}</ul>
        </div>
      </div>
      <Disclosure title="Is Trade Minds ONE right for your business?">
        <div className={shared.two}>
          <div><h3>Primary client segment</h3><Ticks items={['Indian SME or MSME with annual revenue of ₹1 crore to ₹50 crore.','At least three years in operation with a proven product or service.','Stagnant or inconsistent growth, profit or cash flow.','Heavy dependence on the owner.']}/></div>
          <div><h3>Selected entrepreneurs and startups</h3><Ticks items={['A validated offer with genuine customer traction.','A committed founder or leadership team.','Clear growth ambition and readiness to implement.','The financial and people capacity to act on the plan.']}/></div>
        </div>
        <p className="notice">Idea-stage ventures without customers, commitment or implementation capacity are not suitable for the complete system.</p>
      </Disclosure>
      <Disclosure title="Are you working hard but still stuck? Check 15 challenges">
        <p>If five or more problems are present, your business may be missing important growth capacities.</p>
        <HealthCheck groups={symptoms} showThreshold/>
      </Disclosure>
    </Section>

    <section id="cost" className={'section '+s.ice} data-chapter="">
      <div className="wrap">
        <CostExample/>
        <Disclosure title="The cost is not only money">
          <Comparison labels={['Without action','With the right system']} rows={inaction}/>
          <p>Doing nothing is also a decision. The cost may appear as profit you never earn, time you never recover and growth you never achieve.</p>
        </Disclosure>
      </div>
    </section>

    <Section id="coordination" label="The hidden growth killer" title={<>Who connects <em>the work?</em></>}>
      <div className={s.disconnected}>
        <div>
          <h3>Disconnected vendors</h3>
          <p>Different vendors handle marketing, sales, recruitment, training and CRM. Each works within its own activity, often with little coordination. When results are weak, one vendor blames another.</p>
          <p>The business owner pays the cost in time, money and peace of mind. A specialist can do good work while nobody owns the connection between all the activities.</p>
          <strong>You need one connected system to scale the business.</strong>
        </div>
        <figure aria-label="Five activities coordinated by the owner" className={s.hub}>
          <svg viewBox="0 0 400 240" aria-hidden="true" preserveAspectRatio="none">
            {['M200 120Q100 150 60 64','M200 120Q260 120 340 64','M200 120Q220 70 200 30','M200 120Q100 110 90 200','M200 120Q300 110 310 200'].map(d=>
              <path key={d} d={d} pathLength="1" fill="none" stroke="#8abbe8" strokeWidth="2"/>)}
          </svg>
          <figcaption>Overloaded<br/>business owner</figcaption>
          {['Training','Sales','Marketing','CRM','HR'].map(x=><span key={x}>{x}</span>)}
        </figure>
      </div>
      <div id="comparison" className={s.details}>
        <Disclosure title="Vendor model vs system model · 12 differences"><Comparison labels={['Area','Typical vendor model','Trade Minds ONE system model']} rows={providerComparison}/></Disclosure>
        <Disclosure title="Compare coverage across five types of provider"><CoverageTable/></Disclosure>
      </div>
    </Section>

    <CapacityExplorer/>

    <section className={'section '+s.ice} data-chapter="" id="connections"><div className="wrap">
      <p className="label">One connected system</p><h2>How the five capacities <em>work together.</em></h2>
      <ol className={s.connected}>{frameworks.map((f,i)=><li key={f.name}>
        <span>0{i+1}</span><h3>{['Coach','Marketing','Sales','Team','Process and CRM'][i]}</h3><p>{f.role}</p>
      </li>)}</ol>
      <Disclosure title="What happens when one link is weak?"><Ticks plain items={[1,2,3,4,0].map(i=>frameworks[i].gap)}/></Disclosure>
    </div></section>

    <Section id="method" label="Implementation journey" title="How we move from stuck to scalable."
      intro="We start with the facts. Diagnosis guides the decisions about software, advertising and hiring.">
      <ol className={shared.flow}>{method.map((m,i)=><li key={m}><strong>{m}</strong><span>{implementation[i]}</span></li>)}</ol>
    </Section>

    <Section id="roadmap" label="The complete engagement" title={<>The first 90 days and <em>the year ahead.</em></>} tint
      intro="Clarity first. Quick wins next. Capability building begins. The sequence changes after diagnosis, depending on what your business needs.">
      <div className={s.timeline}>
        <div><h3>The first 90 days</h3><Roadmap phases={firstQuarter} label="First 90 days"/></div>
        <div><h3>The 12-month journey</h3><Roadmap phases={fullYear} label="Twelve months"/></div>
      </div>
      <Disclosure title="What must be clear by Day 90">
        <Ticks items={['The real reasons the business is stuck.','The first capacities to strengthen.','Who owns every important action.','Which numbers to review every week and month.','The next six to twelve months of implementation.']}/>
      </Disclosure>
    </Section>

    <Section id="transformation" label="Business transformation" title="What changes after implementation?"
      intro="These are the intended changes. The results depend on the agreed scope and implementation.">
      <Comparison labels={['Business area','Before','After']} rows={transformation}/>
      <div className={s.details}>
        <Disclosure title="Anonymised transformation story">
          <p>A business working with manual reports had inconsistent lead flow and little visibility into follow-ups. The approach combined diagnosis, marketing foundations, lead generation, a defined sales funnel, CRM workflows, training and regular performance reviews.</p>
          <p>The lesson is to understand people and processes before building and training the team on the system. The original case and reported six-month changes remain subject to evidence and permission.</p>
          <CatalogueButton page={23}>See the original case in private review</CatalogueButton>
        </Disclosure>
        <Disclosure title="Leadership and experience">
          <h3>Sam · CEO, business coach and sales growth specialist</h3>
          <p>The approach draws on field implementation, owner conversations, team challenges and measurable reviews in sales, marketing, recruitment, team building, CRM and business systems for Indian SMEs and MSMEs.</p>
          <div className="actions"><Link className="link" href="/founder-story">Read the founder story <Icon name="arrow"/></Link>
            <CatalogueButton page={24}>Review the catalogue figures</CatalogueButton></div>
        </Disclosure>
      </div>
    </Section>

    <section className={'section '+s.ice} data-chapter="" id="responsibilities"><div className="wrap">
      <div className={s.delivery}>
        <figure><Photo name="strategy" sizes="(max-width: 760px) 90vw, 38vw"/><figcaption>Illustrative photograph</figcaption></figure>
        <div>
          <p className="label">Built for India-wide delivery</p>
          <h2>One central system. <em>Online, offline and onsite support.</em></h2>
          <p>Hybrid delivery keeps work moving between onsite visits. Trade Minds coordinates the system. The client owner leads the business. Both sides implement their agreed responsibilities.</p>
          <div className={s.rhythm}>{['Quick progress review','Deep coordination review','Business results review'].map((name,i)=>
            <div key={name}><strong>{[7,15,30][i]}</strong><small>day cycle</small><p>{name}</p></div>)}</div>
        </div>
      </div>
      <Disclosure title="Delivery model and review rhythm"><Pairs rows={delivery}/></Disclosure>
      <Disclosure title="Who is responsible for what?"><Pairs rows={roles}/></Disclosure>
      <Disclosure title="What will the business actually receive?"><Pairs rows={deliverables}/>
        <p className="notice">Final deliverables, timeline and investment are confirmed after diagnosis and depend on the capacities selected.</p></Disclosure>
    </div></section>

    <section className="section" data-chapter="" id="diagnosis"><div className="wrap">
      <AssessmentWheel/>
      <Disclosure title="All twelve assessment areas"><ol className={s.areaList}>{areas.map(area=><li key={area}>{area}</li>)}</ol>
        <CatalogueButton page={28}>See the original assessment diagram</CatalogueButton></Disclosure>
    </div></section>

    <Section id="faq" label="Frequently asked questions" title="What business owners usually want to know." tint>
      {questions.map(([q,a])=><Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
    </Section>
    <Section id="next" label="Why Trade Minds Academy" title="Built for field implementation.">
      <div className={shared.two}>
        <div><h3>One implementation direction</h3>
          <Ticks items={['Diagnosis before recommendation.','A strategy customised to your business.','Practical support throughout implementation.','One coordination rhythm across all capacities.','Simple numbers, visible ownership and regular reviews.','Capability transfer that reduces permanent dependency.']}/>
        </div>
        <div><h3>Your next step</h3>
          <ol className={s.steps}>{['Complete the initial business questionnaire.','Attend the owner-level diagnosis discussion.','Review the findings and priority roadmap.','Choose the right starting point for implementation.'].map((item)=><li key={item}>{item}</li>)}</ol>
          <CatalogueButton page={31}>View the original Academy contact page</CatalogueButton>
        </div>
      </div>
    </Section>
    <Band title="One connected growth system." text="Start with clarity. Build the right capacities. Move from stuck to scalable.">
      <Cta href="/assessment">Start your growth assessment</Cta><Cta href="/contact?service=trade-minds-one" variant="quiet">Speak to the team</Cta>
    </Band>
  </div></Catalogue>;
}