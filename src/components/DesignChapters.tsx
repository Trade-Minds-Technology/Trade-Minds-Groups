import Link from 'next/link';
import { divisions } from '@/content/divisions';
import { Icon } from './Icon';
import { Spark } from './Spark';
import { Photo } from './ui';

// Home page chapters. Sample 05 sets the order, copy and colours; the card and motion ideas come from the supplied references.

/** A hand-drawn line under a few words of a heading. */
const Marked = ({ children }: { children: React.ReactNode }) => <em className="marked">{children}<svg viewBox="0 0 340 14" preserveAspectRatio="none" aria-hidden="true" fill="none"><path d="M3 10Q144 -2 337 8" pathLength="1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></em>;

export function Experience() {
  return (
    <section data-design="05" data-section="02" id="experience" className="chapter proof">
      <div className="wrap">
        <div className="mh"><div><span className="label">Experience & credibility</span><h2>Our approach in <span className="number-accent">numbers.<svg aria-hidden="true" viewBox="0 0 40 32" fill="none" stroke="var(--sky)" strokeLinecap="round" strokeWidth="3.5"><path d="M5 21 2 7M14 18 21 3M23 26 36 18"/></svg></span></h2></div><a href="#founder" className="text-link">Meet our founder<Icon name="arrow" /></a></div>
        <div className="figures">
          <div><strong>5</strong><span>Specialist divisions</span><i className="art stack" aria-hidden="true">{divisions.map(d => <b key={d.slug}><Icon name={d.icon} /></b>)}</i></div>
          <div><strong>1</strong><span>Connected programme</span><svg className="art hub" viewBox="0 0 120 120" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => { const a = (i * 72 - 90) * Math.PI / 180, x = +(60 + 47 * Math.cos(a)).toFixed(1), y = +(60 + 47 * Math.sin(a)).toFixed(1); return <g key={i}><path d={`M60 60 ${x} ${y}`} pathLength="1" /><circle cx={x} cy={y} r="8" /></g>; })}<circle cx="60" cy="60" r="17" /></svg></div>
          <div><strong>12</strong><span>Areas in the assessment</span><i className="art dots" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <b key={i} />)}</i></div>
          {/* widths are the real phase lengths: 21, 24 and 45 days */}
          <div><strong>90</strong><span>Days in the first plan</span><i className="art days" aria-hidden="true">{[21, 24, 45].map(n => <b key={n} style={{ flexGrow: n }} />)}</i></div>
        </div>
      </div>
    </section>
  );
}

export function Belief() {
  return (
    <section data-design="05" data-section="03" id="belief" className="chapter belief">
      <div className="wrap">
        <div className="voice"><span className="label">Our founding belief</span>
          <h2>Indian roots. <Marked>Global vision.</Marked></h2>
          <blockquote>“Every small and medium-sized business, anywhere in the world, has the power to grow like a giant when guided by the right strategies, strong systems, consistent discipline, and a genuine commitment to growth.”</blockquote>
          <p>Sam <span>Founder &amp; CEO, Trade Minds Groups</span></p>
          <Link className="text-link" href="/about#belief">Read our founding belief<Icon name="arrow" /></Link>
        </div>
        <div className="atlas">
          <img src="/art/world.webp" loading="lazy" decoding="async" width="1440" height="600" alt="World map showing India" />
          <figure className="pin"><Photo name="realestate" sizes="140px" /></figure>
          <span><i></i>India</span>
          <small>Where our story began</small>
        </div>
      </div>
    </section>
  );
}

const outcomes = [
  ['people', 'Reach more customers', 'Find the buyers who have the most to gain from your offer.'],
  ['trend', 'Increase revenue', 'Give every enquiry a next step and an owner.'],
  ['pie', 'Improve profitability', 'See which products and customers contribute to margin.'],
  ['cap', 'Build a high-performing team', 'Give each person clear goals and the skills to reach them.'],
  ['bolt', 'Improve efficiency', 'Document routine tasks so handovers take less time.'],
  ['clock', 'Reduce owner dependency', 'Give the team a way to make everyday decisions.'],
];
export function Outcomes() {
  return (
    <section data-design="05" data-section="04" id="outcomes" className="chapter outcomes">
      <div className="wrap">
        <div className="mh"><div><span className="label">Six business outcomes</span><h2>What would growth <Marked>change for you?</Marked></h2></div><a href="#one" className="text-link">Discover our growth system<Icon name="arrow" /></a></div>
        <div className="out-grid tinted">
          {outcomes.map(([icon, title, text], i) => <article key={title}><span className="ico"><Icon name={icon} /></span><span className="no">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
  );
}

const signs = [
  ['trend', 'Sales have stopped growing.'], ['pie', 'Revenue is up, but margins are thin.'], ['person', 'Decisions pile up on the owner’s desk.'],
  ['signal', 'Qualified leads arrive in bursts.'], ['clock', 'Promising enquiries go cold.'],
];
export function Reality() {
  return (
    <section data-design="05" data-section="05" id="reality" className="chapter reality">
      <div className="wrap">
        <figure className="owner-shot">
          <Photo name="desk" sizes="(max-width: 760px) 90vw, 43vw" />
          <span className="scribble" aria-hidden="true"><img src="/art/familiar.svg" alt="" width={540} height={124} loading="lazy" /><svg viewBox="0 0 70 51" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path pathLength="1" d="M9 4Q13 40 65 42M52 32l14 10-16 6" /></svg></span>
        </figure>
        <div><span className="label">Business reality</span><h2>Hard work builds your business. <em>Systems help it scale.</em></h2><p>Even with good products, loyal customers and a skilled team, these problems can keep coming back.</p>
          <ul className="symptoms tinted">{signs.map(([icon, text]) => <li key={text}><span className="ico"><Icon name={icon} /></span>{text}</li>)}</ul>
          <a className="btn" data-tool="health" href="#tools">Check your business health <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}

const teams = [['Marketing', 250, 38], ['Sales', 411, 145], ['HR', 350, 282], ['Training', 150, 282], ['CRM', 89, 145]] as const;
const tangled = ['M250 38Q160 0 250 168', 'M411 145Q330 65 250 168', 'M350 282Q160 130 250 168', 'M150 282Q330 195 250 168', 'M89 145Q160 260 250 168'];
const joined = ['M250 38L411 145 350 282 150 282 89 145Z', ...teams.map(([, x, y]) => `M${x} ${y}L250 168`)];
const Teams = () => teams.map(([name, x, y]) => <g key={name} transform={`translate(${x},${y})`}><rect x="-73" y="-23" width="146" height="46" rx="23" /><text y="7">{name}</text></g>);
export function Connection() {
  return (
    <section data-design="05" data-section="06" id="connection" className="chapter connection">
      <div className="wrap">
        <div className="mh"><div><span className="label">The hidden growth problem</span><h2>Who connects <em>the work?</em></h2></div><p>When five teams work to separate plans, the owner becomes the link between them. Shared priorities make each handover clear.</p></div>
        <div className="net-pair">
          <figure className="network strained"><figcaption>Everything goes through the owner</figcaption>
            <svg viewBox="0 0 500 324" role="img" aria-label="Five separate functions reporting to a single owner">
              {tangled.map(d => <path key={d} pathLength="1" d={d} />)}
              <Teams /><circle className="halo" cx="250" cy="168" r="61" />
              <g className="centre"><circle cx="250" cy="168" r="61" /><text x="250" y="174">Owner</text></g>
            </svg></figure>
          <span className="turn" aria-hidden="true"><Icon name="arrow" /></span>
          <figure className="network joined"><figcaption>One shared plan</figcaption>
            <svg viewBox="0 0 500 324" role="img" aria-label="Five functions coordinated by a common strategy">
              {joined.map(d => <path key={d} d={d} pathLength="1" />)}
              <g className="flow">{joined.map(d => <path key={d} d={d} />)}</g>
              <Teams /><circle className="halo" cx="250" cy="168" r="61" />
              <g className="centre"><circle cx="250" cy="168" r="61" /><text x="250" y="163">Shared<tspan x="250" dy="23">strategy</tspan></text></g>
            </svg></figure>
        </div>
        <a href="#one" className="text-link">See the connected approach<Icon name="arrow" /></a>
      </div>
    </section>
  );
}

const method = [['Diagnose', 'Find the gaps.'], ['Strategise', 'Choose priorities.'], ['Build', 'Design the tools.'], ['Implement', 'Put them to work.'], ['Measure & improve', 'Review and correct.'], ['Accelerate', 'Scale what works.']];
export function Method() {
  return (
    <section data-design="05" data-section="11" id="method" className="chapter method">
      <div className="wrap">
        <div className="mh"><div><span className="label">Implementation methodology</span><h2>How the work <em>gets done.</em></h2></div><Link className="text-link" href="/solutions/trade-minds-one#method">See how we work<Icon name="arrow" /></Link></div>
        <ol>{method.map(([title, text], i) => <li key={title}><b>0{i + 1}</b><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <section data-design="05" data-section="12" id="stories" className="chapter story">
      <div className="wrap">
        <div className="mh"><div><span className="label">Client transformation approach</span><h2>From manual reports to <em>one shared view.</em></h2></div><p>Illustrative workflow<small>See how a team could change its reporting process.</small></p></div>
        <div className="case-strip">
          <article><div className="shot"><Photo name="reviewing" sizes="(max-width: 760px) 90vw, 28vw" /><b><Icon name="list" />Before</b></div><h3>Scattered records</h3><p>Manual reports make it hard to see which enquiries need attention.</p></article>
          <article><div className="shot"><Photo name="planning" sizes="(max-width: 760px) 90vw, 28vw" /><b><Icon name="layers" />Intervention</b></div><h3>A process everyone could use</h3><p>Map the gaps, assign leads, set up a shared CRM and train the team to review it together.</p></article>
          <article><div className="shot"><Photo name="analytics" sizes="(max-width: 760px) 90vw, 28vw" /><b><Icon name="trend" />What to measure</b></div><h3>A clearer pipeline</h3><p>Check whether each lead has an owner, a next action and a review date. Compare overdue follow-ups over time.</p></article>
        </div>
        <div className="foot"><Link className="text-link" href="/case-studies">How we review case studies<Icon name="arrow" /></Link></div>
      </div>
    </section>
  );
}

const beginnings = [['How will buyers find us?', 'Brand Build'], ['Who will take responsibility?', 'Recruit'], ['What skills will they need?', 'Skill Build'], ['Which systems will support them?', 'Technologies']];
export function Founder() {
  return (
    <section data-design="05" data-section="13" id="founder" className="chapter founder">
      <div className="wrap">
        <div><span className="label">Founder & our story</span><h2>We began with <em>sales growth mentoring.</em></h2><p>Sam, our founder, saw owners agree on a strategy and then struggle to carry it out. Each new division answered a practical question.</p>
          <ol>{beginnings.map(([question, name]) => <li key={name}><i aria-hidden="true"><Icon name={divisions.find(d => d.name === name)!.icon} /></i><span>{question}</span><b>{name}</b></li>)}</ol>
          <Link className="text-link" href="/founder-story">Read our founder story<Icon name="arrow" /></Link>
        </div>
        <figure className="book"><Photo name="strategy" sizes="(max-width: 760px) 90vw, 43vw" /><figcaption><img src="/art/idea.svg" alt="One idea, five divisions." width={778} height={124} loading="lazy" /></figcaption></figure>
      </div>
    </section>
  );
}

const resources = [
  ['growth', 'compass', 'Assessment', 'Business growth', 'Review 12 areas of your business.'],
  ['cost', 'pie', 'Calculator', 'Cost of staying stuck', 'Compare two profit scenarios.'],
  ['funnel', 'target', 'Calculator', 'Sales funnel', 'Model leads, buyers and order value.'],
  ['marketing', 'megaphone', 'Checklist', 'Marketing foundations', 'Check ten steps from audience to handover.'],
  ['automation', 'chip', 'Checklist', 'System readiness', 'Check your processes before automating.'],
  ['owner', 'people', 'Self-check', 'Owner dependency', 'Find decisions your team could take on.'],
];
export function Resources() {
  return (
    <section data-design="05" data-section="14" className="chapter resources" id="insights">
      <div className="wrap">
        <div className="mh"><div><span className="label">Business insights & growth tools</span><h2>Start with <em>one question.</em><Spark /></h2></div><Link href="/insights" className="text-link">Access growth resources <Icon name="arrow" /></Link></div>
        <div className="resource-grid tinted">
          {resources.map(([tool, icon, kind, title, text]) => <a key={tool} href={tool === 'cost' ? '#cost' : '#tools'} data-tool={tool}><span className="ico"><Icon name={icon} /></span><div><small>{kind}</small><h3>{title}</h3><p>{text}</p></div><Icon name="diagonal" /></a>)}
        </div>
      </div>
    </section>
  );
}

const comparison = [
  ['Priorities', 'A brief for each provider', 'One diagnosis and shared priorities'],
  ['Ownership', 'The owner joins the work together', 'Named leads handle each handover'],
  ['Process', 'Tools chosen within each team', 'Map the workflow before choosing tools'],
  ['Measurement', 'Separate activity reports', 'Shared measures and regular reviews'],
  ['Implementation', 'Handover at the end of a project', 'Training and capability transfer throughout'],
];
export function Compare() {
  return (
    <section data-design="05" data-section="16" id="compare" className="chapter compare">
      <div className="wrap">
        <div className="mh"><div><span className="label">Vendor model vs system model</span><h2>What changes when <em>teams share a plan?</em></h2></div><Link className="text-link" href="/solutions/trade-minds-one#comparison">Compare the models<Icon name="arrow" /></Link></div>
        <div className="matrix"><table><thead>
          <tr><th scope="col">Decision</th><th scope="col">Separate providers</th><th scope="col">Coordinated system</th></tr></thead><tbody>
          {comparison.map(([name, apart, together]) => <tr key={name}><th scope="row">{name}</th><td>{apart}</td><td>{together}</td></tr>)}</tbody></table></div>
      </div>
    </section>
  );
}

const questions = [
  ['Do we need all five divisions?', 'No. Start with one priority or bring multiple divisions together through Trade Minds ONE.'],
  ['Can we keep our existing team and CRM?', 'Yes. The first step is to understand what already works and where the gaps are.'],
  ['Is onsite support available?', 'Remote and onsite support can be combined where agreed in the proposal.'],
  ['How is investment decided?', 'After diagnosis, a proposal sets out priorities, scope, timing and investment. You review the plan before deciding.'],
  ['Are results guaranteed?', 'No. We agree on what to measure and review progress with your team. Results depend on implementation, your market and other business conditions.'],
];
export function Questions() {
  return (
    <section data-design="05" data-section="19" id="faq" className="chapter faq">
      <div className="wrap">
        <div className="questions">
          <div className="ask"><span className="label">Frequently asked questions</span><h2>Before we begin.</h2>
            <img className="unsure" src="/art/unsure.svg" alt="Still not sure?" width={490} height={124} loading="lazy" />
            <Link className="btn navy" href="/contact">Ask a question <Icon name="arrow" /></Link></div>
          <div>{questions.map(([question, answer]) => <details key={question} name="questions"><summary>{question}<Icon name="plus" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </div>
    </section>
  );
}
