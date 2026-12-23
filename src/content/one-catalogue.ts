// Source: documents/trademindone.pdf. Numbers refer to the physical PDF pages, including the cover.
export const pageTitles = [
  'Profit Acceleration System','From stuck to scalable','The business reality','Who it is for','Recognise the problem',
  'The cost of staying stuck','The cost beyond money','Disconnected vendors','Vendor model vs system model',
  'Five capacities','Provider coverage','Five named frameworks','Business coaching and mentoring',
  'Complete marketing system','Complete sales system','Team and HR system','CRM and business process automation',
  'How the capacities work together','Implementation journey','The first 90 days','The 12-month engagement',
  'Business transformation','Anonymised transformation story','Leadership and experience','India-wide delivery',
  'Responsibilities','Tangible outputs','Business growth assessment','Frequently asked questions',
  'Why Trade Minds Academy','Contact information',
];

export const symptoms: [string,string[]][] = [
  ['Growth', [
    'Revenue has stopped growing and has stayed at a similar level for several years.',
    'Revenue is increasing, but profit and personal income are not.',
    'The business depends on you for everyday decisions.',
    'You work longer hours and feel tired or burned out.',
    'You have many ideas but no clear priority.',
  ]],
  ['Team', [
    'Marketing happens, but qualified leads are inconsistent.',
    'Money is spent on advertising without clear returns.',
    'Leads come in, but follow-up and conversion are weak.',
    'Sales depend on individuals instead of a written system.',
    'Finding capable and responsible employees is difficult.',
  ]],
  ['Systems', [
    'Employees are present, but accountability is weak.',
    'Processes are not written, causing delays and repeated mistakes.',
    'CRM or technology has been bought but is not used properly.',
    'Different vendors work separately without one common plan.',
    'The business cannot grow without your constant involvement.',
  ]],
];

export const inaction = [
  ['The same delays continue.','Profit has the potential to improve.'],
  ['The same mistakes repeat.','Work becomes faster and more organised.'],
  ['The team continues waiting for instructions.','Team accountability becomes stronger.'],
  ['The owner continues following up on everything.','Business performance becomes measurable.'],
  ['The business remains dependent on the owner.','Owner dependency gradually reduces.'],
];

export const providerComparison = [
  ['Scope','Works mainly on one task.','Works on the complete agreed business result.'],
  ['Starting point','Starts with the requested activity.','Starts with diagnosis and root cause.'],
  ['Direction','Marketing, sales, HR and CRM work separately.','All capacities work under one plan.'],
  ['Ownership','No single owner for the final result.','Clear coach, owners and accountability.'],
  ['Measurement','Focuses on activity or output.','Tracks customers, revenue, profit, team and dependency.'],
  ['Coordination','The business owner coordinates everyone.','The coach coordinates the growth system.'],
  ['Process','A tool or service may come first.','Process is defined before technology.'],
  ['Execution','Advice or delivery may end at handover.','Build, implement, review and correct.'],
  ['People','Recruit or train and hand over.','Define, recruit, onboard, train and measure.'],
  ['Technology','People may be forced to adjust to the software.','We understand the people and process first, then build the technology and train the team.'],
  ['Review','Campaign or project reviews.','Reviews every 7, 15 and 30 days.'],
  ['Outcome','Completed activity.','A more scalable business with less owner involvement.'],
];

// PDF p11 in its printed column order. 2 = complete, 1 = partial, 0 = normally excluded.
export const providers = ['Marketing agency','Sales consultant','HR firm','CRM vendor','Trade Minds ONE'];
export const coverage: [string,number[]][] = [
  ['Complete business diagnosis',[0,2,0,0,2]],
  ['Customised growth strategy',[1,2,0,0,2]],
  ['Complete marketing system',[2,1,0,0,2]],
  ['Sales funnel and conversion system',[1,1,0,1,2]],
  ['Recruitment and structured onboarding',[0,0,2,0,2]],
  ['Sales and team skill development',[0,1,1,0,2]],
  ['Business processes and SOP',[0,1,1,1,2]],
  ['CRM and business automation',[1,0,0,2,2]],
  ['Team training and implementation support',[0,1,1,1,2]],
  ['One accountability system across all capacities',[0,0,0,0,2]],
];

export const frameworks = [
  {
    title:'Business coaching and mentoring', name:'Growth Diagnosis and Accountability', slug:'sales-growth-mentoring',
    purpose:'Diagnose, direct and coordinate. Your business coach owns the direction and coordinates the complete growth journey.',
    flow:['Diagnose','Assess','Root cause','Strategy','Solution','Implement','Review','Accelerate'],
    steps:[
      ['Diagnose','Diagnose the business across 12 areas.'],
      ['Assess','Assess the bottlenecks.'],
      ['Root cause','Find the real root cause.'],
      ['Strategy','Build a customised strategy.'],
      ['Solution','Design practical solutions.'],
      ['Implement','Support implementation.'],
      ['Review','Review and correct.'],
      ['Accelerate','Accelerate what works.'],
    ],
    note:'One person understands the full business, aligns the teams and catches problems before they grow.',
    rules:['Every 7 days · Quick progress review','Every 15 days · Deep coordination review','Every 30 days · Full business-results review'],
    role:'Designs the strategy and coordinates execution.',
    gap:'Technology without strategy leads to expensive software nobody uses.',
  },
  {
    title:'Complete marketing system', name:'Market Authority Building', slug:'brand-build',
    purpose:'Create visibility, trust and leads. Move from being unknown to becoming visible, trusted and preferred.',
    flow:['Foundation','Identity','Infrastructure','Nurturing','Sales tools','Campaigns'],
    steps:[
      ['Strategic foundation','Ideal customer, market need, competitors and unique message.'],
      ['Brand identity','Logo, colours, fonts, tone and brand book.'],
      ['Marketing infrastructure','Website, social channels, tracking and lead capture.'],
      ['Trust building','Educational content, proof, stories and a 180-day calendar.'],
      ['Sales tools','Brochures, catalogues, presentations, flyers and demo material.'],
      ['Performance campaigns','Measured advertising, testing and optimisation.'],
    ],
    note:'Market Authority Ladder',
    ladder:['Instability','Invisibility','Marketability','Credibility','Visibility','Market leadership'],
    rules:['No advertising without strategy.','No ads without CRM tracking ready.','No spending without measurement.'],
    role:'Creates visibility, trust and opportunities.',
    gap:'Marketing without sales wastes leads.',
  },
  {
    title:'Complete sales system', name:'Predictable Sales Conversion', slug:'sales-growth-mentoring',
    purpose:'Convert opportunities into revenue. Turn leads into paying customers without the owner closing every deal.',
    flow:['Funnel','Pitch','Follow-up','Referral','Measurement'],
    steps:[
      ['Funnel','Map the journey from new lead to customer and referral.'],
      ['Pitch','Build scripts, presentations and value-based answers.'],
      ['Follow-up','Use a clear Day 1, 3, 7, 15 and 30 rhythm.'],
      ['Referral','Ask, thank, reward, remind and track.'],
      ['Measurement','Review calls, meetings, proposals, pipeline, deals and revenue.'],
    ],
    note:'Every opportunity has a clear stage, action, owner and timeline.',
    rules:['No selling without a defined process.','No follow-up from memory.','No sales meeting without preparation.'],
    role:'Converts opportunities into customers and revenue.',
    gap:'Sales without a capable team leaves the owner closing every deal.',
  },
  {
    title:'Team and HR system', name:'Right Team Performance', slug:'recruit',
    purpose:'Build capable and accountable people. Right people. Right roles. Clear accountability.',
    flow:['Prepare','Document','Source','Select','Onboard','Perform'],
    steps:[
      ['Prepare','Clarify the business, role, skill, KPI and training need.'],
      ['Document','Create structure, job descriptions, policies and employment documents.'],
      ['Source','Use multiple channels to attract suitable candidates.'],
      ['Select','Follow structured screening and interview rounds.'],
      ['Onboard','Complete induction, product, role and skill training.'],
      ['Perform','Review KPIs, coach employees and develop leaders.'],
    ],
    note:'Hiring into chaos wastes money. Roles, expectations and training must be ready before the new employee joins.',
    rules:['Documentation','Sourcing','Selection','Onboarding'],
    role:'Delivers the product or service consistently.',
    gap:'A team without a process faces confusion and repeated mistakes.',
  },
  {
    title:'CRM and business process automation', name:'People, Process and Technology', slug:'technologies',
    purpose:'Understand people and process, then build and train. We bring the right technology to people.',
    flow:['Understand people','Understand process','Design','Build','Train','Go live','Optimise'],
    steps:[
      ['Understand people','Study the users, their roles, skills, daily work and difficulties.'],
      ['Understand process','Write the workflows, SOPs, owners and checkpoints.'],
      ['Design and build','Build CRM, automation, reports and dashboards around the approved process.'],
      ['Train the team','Provide both online and offline CRM implementation training.'],
      ['Go live','Support the team in real work until CRM usage becomes a daily habit.'],
      ['Optimise','Fix issues, simplify work and hand over the improved system.'],
    ],
    note:'People first. Process second. Technology third. The technology must fit the team. The team should never be forced to fit the technology.',
    rules:['The team understands the CRM, uses it confidently and receives online and offline support during implementation.'],
    role:'Standardises work, automates tasks and tracks progress.',
    gap:'A process without automation creates excessive manual work and poor visibility.',
  },
];

export const implementation = [
  'Understand the present business condition.',
  'Identify bottlenecks and root causes.',
  'Decide what must be solved first.',
  'Build missing foundations and capabilities.',
  'Put people, process and technology into operation.',
  'Measure progress every 7, 15 and 30 days.',
  'Fix gaps and improve execution.',
  'Expand what produces results.',
  'Build the team’s ability to operate independently.',
  'Grow with better control and lower owner dependency.',
];

export const firstQuarter = [
  {when:'Days 1–21',name:'Diagnosis and baseline',detail:'Diagnose the business, collect baseline numbers and identify root causes.',output:'Business health assessment, diagnostic report and priority map.'},
  {when:'Days 22–45',name:'Strategy and preparation',detail:'Build the strategy, confirm responsibilities and prepare missing foundations.',output:'90-day action plan, owners, KPIs and implementation calendar.'},
  {when:'Days 46–90',name:'Urgent improvements',detail:'Implement urgent marketing, sales, team, process and CRM improvements.',output:'Quick wins, review rhythm, initial systems and visible progress tracking.'},
];
export const fullYear = [
  {when:'Days 1–21',name:'Diagnosis and baseline',detail:'Facts, bottlenecks and priorities are clear.'},
  {when:'Months 2–3',name:'Quick wins',detail:'Urgent leakage and execution gaps are corrected.'},
  {when:'Months 4–6',name:'Capability building',detail:'Marketing, sales, people and process systems are built.'},
  {when:'Months 7–9',name:'Integration',detail:'CRM, dashboards, reviews and cross-team coordination become routine.'},
  {when:'Months 10–11',name:'Acceleration',detail:'What works is strengthened and expanded.'},
  {when:'Month 12',name:'Transfer and scale',detail:'The team takes greater ownership and owner dependency reduces.'},
];

export const transformation = [
  ['Coaching','No clear priority. The owner follows everyone.','One plan with reviews every 7, 15 and 30 days.'],
  ['Marketing','Random activity and unclear returns.','Clear customer, message, content and tracking.'],
  ['Sales','Follow-up depends on memory.','Defined funnel, scripts, CRM and reviews.'],
  ['Team','Unclear roles and weak accountability.','Defined roles, KPIs, onboarding and performance reviews.'],
  ['CRM and process','Excel files, manual reports and missed updates.','Documented workflows, automation and live dashboards.'],
  ['Owner','Handles routine decisions and coordination.','Focuses more time on strategy, customers and expansion.'],
];


export const delivery = [
  ['Owner coaching','Online strategy and accountability reviews with the business owner.'],
  ['Weekly review','Seven-day progress check across the agreed capacities.'],
  ['Deep review','Fifteen-day coordination review with the relevant teams.'],
  ['Monthly review','Full business review covering revenue, profit, people, process and owner dependency.'],
  ['Project coordination','Central coordination group for actions, approvals, deadlines and reporting.'],
  ['CRM training','Online and offline implementation training for owners, managers and users.'],
  ['Onsite support','Diagnosis, workshops and implementation support where required and agreed.'],
  ['Communication','Simple English and local-language support where available.'],
];
export const roles = [
  ['Business coach','Diagnosis, strategy, owner mentoring and cross-capacity direction.'],
  ['Project coordinator','Action tracking, communication, approvals and deadlines.'],
  ['Marketing team','Positioning, content, infrastructure, campaigns and measurement.'],
  ['Sales specialist','Funnel, scripts, follow-up, training and sales reviews.'],
  ['HR team','Role design, documentation, sourcing, onboarding and performance systems.'],
  ['CRM and technology team','Process study, CRM build, automation, dashboards, training and support.'],
  ['Client business owner','Decisions, approvals, leadership participation and resource commitment.'],
  ['Client team','Daily implementation, reporting, CRM usage and process discipline.'],
];
export const deliverables = [
  ['Coaching and mentoring','Business assessment, diagnostic report, strategy, 90-day plan, KPIs, review rhythm and accountability tracker.'],
  ['Marketing','Ideal-customer definition, positioning, brand foundation, marketing infrastructure, content plan, sales materials, campaigns and tracking system.'],
  ['Sales','Sales funnel, stages, qualification rules, scripts, follow-up rhythm, referral process, KPI dashboard and team training.'],
  ['Team and HR','Organisation structure, job descriptions, KPIs, policies, hiring process, onboarding plan, training and performance-review system.'],
  ['CRM and automation','Process maps, CRM configuration, roles, automation, dashboards, online and offline training, go-live support and handover documents.'],
];

export const questions = [
  ['Must we buy the complete system?','No. Diagnosis may recommend the complete system or one priority capacity.'],
  ['Is this only coaching?','No. We coach, design, coordinate, implement, review and transfer capability based on the agreed scope.'],
  ['How much owner time is required?','The owner must attend key diagnosis, decision and review meetings. Daily coordination should gradually reduce.'],
  ['Will you work with our existing team?','Yes. We first assess the existing people, roles, skills and gaps.'],
  ['Can you use our existing CRM?','Yes, if it supports the approved process. We do not replace technology without a business reason.'],
  ['What if employees do not use the CRM?','We provide online and offline implementation training, usage routines, reviews and corrective support.'],
  ['Do you guarantee revenue?','No responsible growth partner can guarantee revenue. We guarantee the agreed diagnosis, implementation process, reviews and deliverables.'],
  ['Is onsite support available?','Yes, where required and agreed. The core delivery model remains hybrid so implementation continues every week.'],
  ['How is progress measured?','Through agreed business, marketing, sales, team, process and owner dependency indicators.'],
  ['How is the investment decided?','After diagnosis, based on scope, duration, team involvement, technology and onsite requirements.'],
];

export const areas = [
  'Vision, goals and owner mindset','Business model and value proposition','Customer acquisition system',
  'Marketing effectiveness','Sales process and conversion','Pricing and profit structure',
  'Team structure and role clarity','Hiring and performance management','Operations and daily processes',
  'Automation and technology usage','Customer delivery and support','Cash flow and financial discipline',
];
