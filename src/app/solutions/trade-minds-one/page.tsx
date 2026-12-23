import { Compare, Method, Questions } from '@/components/DesignChapters';
import { Journey as Quarter } from '@/components/DesignInteractions';
import { DesignMotion } from '@/components/DesignMotion';
import type { Metadata } from 'next';
import { Breadcrumbs, Disclosure, Photo, Section, Ticks } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { HealthCheck } from '@/components/HealthCheck';
import { Roadmap } from '@/components/Roadmap';
import { method } from '@/content/one';
import { symptoms, inaction, providerComparison, implementation,
  firstQuarter, fullYear, transformation, questions } from '@/content/one-catalogue';
import { gate } from '@/lib/gate';
import { mode } from '@/lib/site';
import { CoverageTable } from './CoverageTable';
import { StartingPoint } from './StartingPoint';
import { divisions } from '@/content/divisions';
import { DirectPage } from './Inline';
import { AcademyContact, CaseStory, Experience } from './Academy';
import { FiveCapacities, Handover, Network } from './Networks';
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
function Hero() {
  return <header id="one-intro" className={s.hero} data-inner-hero="">
    <div className="wrap">
      <Breadcrumbs items={[['Trade Minds ONE']]}/>
      <div className={s.heroLayout}>
        <div className={s.copy}>
          <p className="label">For growing businesses</p>
          <h1>Trade Minds <em>ONE<svg aria-hidden="true" viewBox="0 0 180 14" preserveAspectRatio="none" fill="none"><path d="M3 10Q76 -1 177 6" pathLength="1" stroke="#169dec" strokeLinecap="round" strokeWidth="4"/></svg></em></h1>
          <h2>Profit Acceleration System</h2>
          <p>One coach connects marketing, sales, people and technology. Find where work stalls, agree on who takes the next step and track progress together.</p>
          <div className="actions">
            <a className="btn" href="#business-health">Find my fit <Icon name="drop"/></a>
            <a className="link" href="#roadmap">First 90 days <Icon name="arrow"/></a>
          </div>
        </div>
        <div className={s.scene} data-scene="one">
          <div className={d.heroPhoto}>
            <Photo name="one" priority sizes="(max-width: 760px) 94vw, 48vw"/>
          </div>
          <svg className={d.sweep} aria-hidden="true" viewBox="0 0 600 490" fill="none">
            <defs><linearGradient id="sweep-line"><stop stopColor="#6932ff"/><stop offset="1" stopColor="#13ccf2"/></linearGradient></defs>
            {[0,1,2,3].map(i=><path key={i} stroke="url(#sweep-line)" strokeWidth={i===0?3:1.1} opacity={1-i*.2} pathLength="1" d={'M-6 '+(246+i*11)+'C-62 620 635 413 603 '+(62+i*15)}/>)}
          </svg>
          <a className={s.shortcut} href="#capacities">
            <span className={s.teamIcons} aria-hidden="true">
              {['compass','megaphone','target','people','chip'].map(icon=><i key={icon}><Icon name={icon} size={18}/></i>)}
            </span>
            <strong>Explore all five areas <Icon name="drop" size={18}/></strong>
          </a>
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
    <FiveCapacities/>
    <div className={'wrap '+plan.frameworks+' '+plan.resources}>
      <Disclosure id="framework-guide" icon="grid" title="See the five action plans">
        <CapacityExplorer/>
      </Disclosure>
      <Disclosure id="connections" icon="nodes" title="Follow an enquiry from quote to delivery">
        <Handover/>
      </Disclosure>
    </div>

    <Section id="business-health" label="Find your fit" title={<>Which sounds like <em>your business?</em></>}>
      <StartingPoint divisions={divisions.map(({slug,name})=>({slug,label:name}))}/>
      <div className={plan.resources}>
        <Disclosure id="audience" icon="target" title="Business size, stage and owner commitment">
          <ClientFit/>
          <p className="notice">Idea-stage ventures without customers, commitment or implementation capacity are not suitable for the complete system.</p>
        </Disclosure>
        <Disclosure id="signals" icon="signal" title="Why growth stalls even when teams work hard">
          <h3>Hard work builds a business. Systems help it scale.</h3>
          <BusinessReality/>
        </Disclosure>
        <Disclosure id="symptoms" icon="list" title="Check 15 common challenges">
          <p>If five or more of these problems are present, your business may be missing important growth capacities.</p>
          <HealthCheck groups={symptoms} showThreshold/>
        </Disclosure>
      </div>
    </Section>

    <Quarter phases={firstQuarter}/>
    <section id="implementation" className={'wrap '+plan.support} aria-labelledby="delivery-heading">
      <div data-reveal="heading">
        <p className="label">Working together</p>
        <h2 id="delivery-heading">Who does <em>what?</em></h2>
        <p>Plan your team’s time, see who makes decisions and check what you’ll receive by Day 90.</p>
      </div>
      <div className={plan.resources}>
        <Disclosure id="full-year" icon="steps" title="The 12-month roadmap, from diagnosis to handover">
          <div data-figure="year"><Roadmap phases={fullYear} label="Twelve months" chart/></div>
        </Disclosure>
        <Disclosure id="method" icon="loop" title="How we put the plan into practice">
          <Method><Journey steps={method} descriptions={implementation}/></Method>
        </Disclosure>
        <Disclosure id="responsibilities" icon="people" title="Coaching, visits and review meetings">
          <Delivery/>
        </Disclosure>
        <Disclosure id="ownership" icon="person" title="What your team and ours are responsible for"><Responsibilities type="ownership"/></Disclosure>
        <Disclosure id="outputs" icon="list" title="Deliverables and Day 90 checklist">
          <Responsibilities type="outputs"/>
          <h3>What must be clear by Day 90</h3>
          <Ticks items={['The real reasons the business is stuck.','Which capabilities to strengthen first.','Who owns every important action.','Which numbers to review every week and month.','The next six to twelve months of implementation.']}/>
          <p className="notice">Deliverables, timeline and investment are confirmed after diagnosis and depend on the work you choose.</p>
        </Disclosure>
      </div>
    </section>

    <Section id="transformation" label="Business outcomes" title={<>What changes in <em>daily work?</em></>}
      intro="Choose a team to compare how it works before and after implementation. The changes depend on your business and the agreed scope.">
      <Transformation/>
      <div className={s.details+' '+plan.resources}>
        <Disclosure id="changes" icon="layers" title="Compare all six changes"><Comparison labels={['Business area','Before','After']} rows={transformation}/></Disclosure>
        <Disclosure id="cost" icon="coin" title="Calculate the cost of waiting">
          <CostExample/>
        </Disclosure>
        <Disclosure id="inaction" icon="clock" title="How delays affect profit, time and ownership">
          <h3>The original scenario</h3><p>At ₹20 lakh annual profit, the flat three-year total is ₹60 lakh. With 20% yearly improvement, the total reaches ₹87.36 lakh and the potential difference is ₹27.36 lakh.</p>
          {review&&<p className="note">The original table prints ₹20 lakh for the three-year flat total. The calculation here includes all three years.</p>}
          <Comparison labels={['Without action','With the right system']} rows={inaction}/>
          <p>Doing nothing is also a decision. The cost may appear as profit you never earn, time you never recover and growth you never achieve.</p>
        </Disclosure>
      </div>
      <div className={plan.compare} id="provider-options">
        <div data-reveal="heading">
          <p className="label">Choosing a provider</p>
          <h2>One team or <em>separate providers?</em></h2>
          <p>Compare who owns the work, what each provider covers and how the teams handle a customer enquiry.</p>
        </div>
        <div className={plan.resources}>
          <Disclosure id="coordination" icon="nodes" title="See how teams coordinate on a lead">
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
            <Disclosure id="differences" icon="layers" title="12 differences between providers and ONE"><Compare rows={providerComparison}/></Disclosure>
            <Disclosure id="coverage" icon="grid" title="Compare services by provider"><CoverageTable/></Disclosure>
          </div>
          {review && <Disclosure id="story" icon="trend" title="Case study of a 35-person business"><CaseStory/></Disclosure>}
          <Disclosure id="experience" icon="person" title="Leadership and experience"><Experience/></Disclosure>
        </div>
      </div>
    </Section>

    <section className={'section '+s.assessment} data-chapter="" id="diagnosis"><div className="wrap">
      <AssessmentWheel/>
      <Disclosure id="diagnostic-report" icon="list" title="What does the full diagnosis include?">
        <Ticks columns items={['Overall business health score from the full diagnosis','Clear strengths and weak areas','Root causes behind stalled growth','Priority actions for the next stage','Business diagnostic report and growth direction']}/>
      </Disclosure>
    </div></section>

    <Questions multiple items={questions} title="Questions owners ask."
      description="Find out how much time to set aside, how we work with your existing tools and how you’ll track progress."
      contact="/contact?service=trade-minds-one#enquiry" />
    <Section id="next" label="Your next step" title={<>Tell us where <em>work slows down.</em></>}
      intro="Tell us about a missed follow-up, a delayed order or another recurring problem. We’ll help you decide where to begin.">
      <Disclosure icon="steps" title="What happens after your assessment?">
        <ol className={s.steps}>{['Complete the initial business questionnaire.','Attend the owner-level diagnosis discussion.','Review the findings and priority roadmap.','Choose the right starting point for implementation.'].map(item=><li key={item}>{item}</li>)}</ol>
        <h3>How we work with owners</h3>
        <Ticks items={['Diagnosis before recommendation.','A strategy customised to your business.','Practical support throughout implementation.','A shared schedule for coordination and review.','Simple numbers and clear ownership.','Training that helps your team run the system independently.']}/>
      </Disclosure>
      <AcademyContact/>
    </Section>
  </DirectPage>;
}
