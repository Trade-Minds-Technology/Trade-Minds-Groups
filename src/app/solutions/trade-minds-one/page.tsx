import { Compare, Method } from '@/components/DesignChapters';
import { Journey as Quarter } from '@/components/DesignInteractions';
import { DesignMotion } from '@/components/DesignMotion';
import type { Metadata } from 'next';
import { Breadcrumbs, Cta, Disclosure, Photo, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { HealthCheck } from '@/components/HealthCheck';
import { Roadmap } from '@/components/Roadmap';
import { method } from '@/content/one';
import { symptoms, inaction, providerComparison, coverage, providers, implementation,
  firstQuarter, fullYear, transformation, questions } from '@/content/one-catalogue';
import { gate } from '@/lib/gate';
import { mode } from '@/lib/site';
import { DirectPage } from './Inline';
import { AcademyContact, CaseStory, Experience } from './Academy';
import { FiveCapacities, Network } from './Networks';
import { BusinessReality, ClientFit, Transformation, Delivery, Responsibilities } from './Explorers';
import { Journey } from './Journey';
import d from './direct.module.css';
import { CapacityExplorer, CostExample, AssessmentWheel } from './Interactions';
import plan from './plan.module.css';
import s from './one.module.css';

export const metadata: Metadata = {
  title: 'Trade Minds ONE · Profit Acceleration System',
  description: 'From stuck to scalable. Explore the five capacities, growth assessment, first 90 days and 12-month implementation journey for Indian SMEs and MSMEs.',
};

function Comparison({labels,rows}:{labels:string[];rows:string[][]}) {
  return <div className={s.table}><table>
    <thead><tr>{labels.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
    <tbody>{rows.map(([name,...columns])=><tr key={name}><th scope="row">{name}</th>
      {columns.map((value,i)=><td data-caption={labels[i+1]} key={value}>{value}</td>)}</tr>)}</tbody>
  </table></div>;
}
function CoverageTable() {
  // drawn marks, so they look the same on every device
  const symbols=[
    <svg key="0" viewBox="0 0 24 24"><path d="M6 12h12"/></svg>,
    <svg key="1" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 0 0 15z" fill="currentColor" stroke="none"/></svg>,
    <svg key="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.6 12.4l3 3 5.8-6.2" stroke="#fff"/></svg>,
  ];
  const meanings=['Not normally included','Limited or partial','Complete coverage'];
  return <>
    <p>Five different vendors or one connected growth system? This comparison uses typical service scopes. Individual providers may offer different services.</p>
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
      <Breadcrumbs items={[['Trade Minds ONE']]}/>
      <div className={s.heroLayout}>
        <div className={s.copy}>
          <p className="label">From stuck to scalable</p>
          <h1>Trade Minds <em>ONE</em></h1>
          <h2>Profit Acceleration System</h2>
          <p>One coach brings marketing, sales, hiring, training and technology into a single plan for your business.</p>
          <p>We find where growth slows down, agree who owns each action and review progress with your team.</p>
          <div className="actions">
            <a className="btn" href="#roadmap">See the first 90 days <Icon name="drop"/></a>
            <Cta href="/assessment" variant="text">Assess your business</Cta>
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
    <DesignMotion/>
    <Hero/>

    <Section id="business-health" label="Who it’s for" title={<>When should you choose <em>ONE?</em></>}>
      <div className={plan.fit}>
        <div><h3>Several teams need to work together</h3>
          <p>ONE suits established small and medium businesses with repeat customers, or startups that have proven demand. An owner needs to lead the changes.</p>
        </div>
        <div><h3>Just one priority?</h3>
          <p>For a single need like hiring a salesperson or setting up a CRM, start with a specialist division.</p>
          <Cta href="/#divisions" variant="text">Compare the five divisions</Cta>
        </div>
      </div>
      <Disclosure id="audience" icon="target" title="Check the business size, stage and owner commitment">
        <ClientFit/>
        <p className="notice">Idea-stage ventures without customers, commitment or implementation capacity are not suitable for the complete system.</p>
      </Disclosure>
      <Disclosure id="signals" icon="signal" title="Why growth can stall even when your team works hard">
        <h3>Hard work builds a business. Systems help it scale.</h3>
        <BusinessReality/>
      </Disclosure>
      <Disclosure id="symptoms" icon="list" title="Check your business against 15 common challenges">
        <p>If five or more of these problems are present, your business may be missing important growth capacities.</p>
        <HealthCheck groups={symptoms} showThreshold/>
      </Disclosure>
    </Section>

    <FiveCapacities/>
    <div className={'wrap '+plan.frameworks}>
      <Disclosure id="framework-guide" icon="grid" title="Explore the five frameworks and their implementation steps">
        <CapacityExplorer/>
      </Disclosure>
      <Disclosure id="connections" icon="nodes" title="See how one weak link affects the whole business">
        <Network outcomes/>
        <p className="note">Select each team in the diagram to see its responsibility and the risk when that connection is missing.</p>
      </Disclosure>
    </div>

    <Quarter phases={firstQuarter}/>
    <div className={'wrap '+plan.support}>
      <Disclosure id="full-year" icon="steps" title="Follow the complete 12-month roadmap">
        <div data-figure="year"><Roadmap phases={fullYear} label="Twelve months" chart/></div>
      </Disclosure>
      <Disclosure id="method" icon="loop" title="Step through the implementation method">
        <Method><Journey steps={method} descriptions={implementation}/></Method>
      </Disclosure>
      <Disclosure id="responsibilities" icon="people" title="How coaching and on-site support work">
        <Delivery/>
      </Disclosure>
      <Disclosure id="ownership" icon="person" title="See who owns each task"><Responsibilities type="ownership"/></Disclosure>
      <Disclosure id="outputs" icon="list" title="Review the deliverables and Day 90 checklist">
        <Responsibilities type="outputs"/>
        <h3>What must be clear by Day 90</h3>
        <Ticks items={['The real reasons the business is stuck.','Which capabilities to strengthen first.','Who owns every important action.','Which numbers to review every week and month.','The next six to twelve months of implementation.']}/>
        <p className="notice">Deliverables, timeline and investment are confirmed after diagnosis and depend on the work you choose.</p>
      </Disclosure>
    </div>

    <Section id="transformation" label="Business outcomes" title={<>What could <em>change?</em></>}
      intro="Compare how each team might work before and after implementation. Actual results depend on your business and the agreed scope.">
      <Transformation/>
      <div className={s.details}>
        <Disclosure id="changes" icon="layers" title="Compare all six changes"><Comparison labels={['Business area','Before','After']} rows={transformation}/></Disclosure>
        <Disclosure id="cost" icon="coin" title="Calculate the potential cost of delayed improvements">
          <CostExample/>
        </Disclosure>
        <Disclosure id="inaction" icon="clock" title="How delays affect profit, time and ownership">
          <h3>The original scenario</h3><p>At ₹20 lakh annual profit, the flat three-year total is ₹60 lakh. With 20% yearly improvement, the total reaches ₹87.36 lakh and the potential difference is ₹27.36 lakh.</p>
          {review&&<p className="note">The original table prints ₹20 lakh for the three-year flat total. The calculation here includes all three years.</p>}
          <Comparison labels={['Without action','With the right system']} rows={inaction}/>
          <p>Doing nothing is also a decision. The cost may appear as profit you never earn, time you never recover and growth you never achieve.</p>
        </Disclosure>
        <Disclosure id="coordination" icon="nodes" title="What happens when suppliers work separately?">
          <div className={s.disconnected}>
            <div>
              <h3>Disconnected vendors</h3>
              <p>Different vendors handle marketing, sales, recruitment, training and CRM. When each works in isolation, nobody owns the handover. A lead can go unanswered even when the campaign did its job.</p>
              <p>The owner spends time tracing the problem and resolving disagreements. A shared plan makes the next action and its owner visible.</p>
              <strong>You need one connected system to scale the business.</strong>
            </div>
            <Network/>
          </div>
        </Disclosure>
        <div id="comparison" className={plan.differences}>
          <Disclosure id="differences" icon="layers" title="Vendor model vs system model · 12 differences"><Compare rows={providerComparison}/></Disclosure>
          <Disclosure id="coverage" icon="grid" title="Compare coverage across five types of provider"><CoverageTable/></Disclosure>
        </div>
        {review && <Disclosure id="story" icon="trend" title="An anonymised example from the programme"><CaseStory/></Disclosure>}
        <Disclosure id="experience" icon="person" title="Leadership and experience"><Experience/></Disclosure>
      </div>
    </Section>

    <section className={'section '+s.assessment} data-chapter="" id="diagnosis"><div className="wrap">
      <AssessmentWheel/>
      <Disclosure id="diagnostic-report" icon="list" title="What does the full diagnosis include?">
        <Ticks columns items={['Overall business health score from the full diagnosis','Clear strengths and weak areas','Root causes behind stalled growth','Priority actions for the next stage','Business diagnostic report and growth direction']}/>
      </Disclosure>
    </div></section>

    <Section id="faq" label="Frequently asked questions" title="Questions owners ask." tint>
      {questions.map(([q,a])=><Disclosure key={q} title={q}><p>{a}</p></Disclosure>)}
    </Section>
    <Section id="next" label="Your next step" title={<>Start with <em>one conversation.</em></>}
      intro="Share your priorities with us. Together we’ll decide whether you need one division or the complete programme.">
      <Disclosure icon="steps" title="What happens after your initial assessment?">
        <ol className={s.steps}>{['Complete the initial business questionnaire.','Attend the owner-level diagnosis discussion.','Review the findings and priority roadmap.','Choose the right starting point for implementation.'].map(item=><li key={item}>{item}</li>)}</ol>
        <h3>How we work with owners</h3>
        <Ticks items={['Diagnosis before recommendation.','A strategy customised to your business.','Practical support throughout implementation.','A shared schedule for coordination and review.','Simple numbers and clear ownership.','Training that helps your team run the system independently.']}/>
      </Disclosure>
      <AcademyContact/>
    </Section>
  </DirectPage>;
}
