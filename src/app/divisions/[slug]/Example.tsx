import { Icon } from '@/components/Icon';
import e from './example.module.css';

export const focus: Record<string, {intro:string; problem:string; scope:string; fit:string; questions:string; ask:string; work:string}> = {
  'sales-growth-mentoring':{
    intro:'Find where qualified enquiries go quiet. Give each salesperson a clear next action, then review what moves a deal forward.',
    problem:'Where are buyers dropping out?', scope:'Your sales playbook and conversion measures.',
    fit:'Is your pipeline ready for a review?', questions:'Working with a sales mentor.',
    ask:'Bring a recent proposal that went quiet and the follow-up that came next.', work:'Pipeline review'
  },
  'brand-build':{
    intro:'Give buyers a concrete reason to choose you. Connect the message on your website to the conversation your sales team will have.',
    problem:'Can the right customer recognise your offer?', scope:'Brand assets and lead quality.',
    fit:'When to revisit your positioning.', questions:'Planning a brand engagement.',
    ask:'Share an offer you want to promote and the kind of enquiry you want it to attract.', work:'Message test'
  },
  recruit:{
    intro:'Decide what success in the role looks like before the first interview. Compare candidates against the same work and help the new hire settle in.',
    problem:'Why does the same vacancy keep coming back?', scope:'From role brief to first-month review.',
    fit:'Who should lead the hiring decision?', questions:'Shortlisting and onboarding.',
    ask:'Tell us which role you need to fill and what the new hire must accomplish first.', work:'Hiring plan'
  },
  'skill-build':{
    intro:'Use real workplace situations to practise a skill, collect feedback and check how well it carries over to the job.',
    problem:'What happens after the workshop?', scope:'Practice materials and on-the-job checks.',
    fit:'Which team needs guided practice?', questions:'Preparing for a training programme.',
    ask:'Describe one customer conversation or task that your team finds difficult.', work:'Practice exercise'
  },
  technologies:{
    intro:'Follow one enquiry across your website, team and CRM. Identify manual steps, missing records and decisions that should stay with a person.',
    problem:'Where does the handover break?', scope:'Processes, systems and reporting measures.',
    fit:'What needs to connect first?', questions:'Planning an implementation.',
    ask:'Walk us through one process that involves duplicate entry or missed follow-ups.', work:'Process example'
  }
};

export function Example({slug}:{slug:string}) {
  if (slug==='sales-growth-mentoring') return <figure className={e.funnel} data-reveal="example">
    <figcaption>Example pipeline · sample figures</figcaption>
    <ol>{[['Enquiries',100],['Qualified',60],['Proposals',35],['Orders',12]].map(([label,n])=>
      <li key={label}><span>{label}</span><i style={{width:n+'%'}}/><strong>{n}</strong></li>)}</ol>
    <p>Which proposals reached a decision maker? Start the review there.</p>
  </figure>;
  if (slug==='brand-build') return <figure className={e.message} data-reveal="example">
    <figcaption>Example · textile supplier</figcaption>
    <span>Before</span><p>“Quality fabrics and great service.”</p>
    <span>For a uniform buyer</span><blockquote>“Compare fabric samples before you place a bulk uniform order.”</blockquote>
  </figure>;
  if (slug==='recruit') return <figure className={e.timeline} data-reveal="example">
    <figcaption>Sample role · sales coordinator</figcaption>
    <ol>{[['Interview','Prioritise three incoming enquiries.'],['First week','Log each lead and agree its next action.'],['First month','Review stalled follow-ups with the sales lead.']].map(([stage,text])=>
      <li key={stage}><b>{stage}</b><span>{text}</span></li>)}</ol>
  </figure>;
  if(slug==='skill-build') return <figure className={e.practice} data-reveal="example">
    <figcaption>Role play · price objection</figcaption>
    <p>“Your quote is higher than the other one.”</p>
    <p>“Can we compare what each quote includes for installation and support?”</p>
    <small>Coach’s check</small><strong>Did the team member clarify scope before discussing a discount?</strong>
  </figure>;
  return <figure className={e.automation} data-reveal="example">
    <figcaption>Example · website enquiry</figcaption>
    <ol>{[['grid','Enquiry','Capture the request'],['chip','CRM','Assign an owner'],['person','Sales','Approve a reply']].map(([icon,title,caption])=>
      <li key={title}><Icon name={icon}/><b>{title}</b><span>{caption}</span></li>)}</ol>
    <p>Exception · An unassigned lead goes to a manager for review.</p>
  </figure>;
}
