// Five divisions: the 13 fields from master p21, with each division's own copy from p22–p26.
export interface Step { name: string; detail: string }
export interface Division {
  slug: string; id: number; name: string; icon: string;
  need: string; outcome: string; headline: string;
  problems: string[]; consequence: string; rootCause: string;
  capabilities: string[]; framework: { name: string; steps: Step[] }; engagement: Step[];
  deliverables: string[]; measures: string[]; coordination: string; fit: string; proof: string;
  faq: [string, string][]; tool: { label: string; href: string };
  photo: 'mentoring' | 'hands' | 'owner' | 'interview' | 'analytics';
}

const s = (name: string, detail: string): Step => ({ name, detail });

export const divisions: Division[] = [
  {
    slug: 'sales-growth-mentoring', id: 6, name: 'Sales Growth Mentoring', icon: 'target',
    need: 'Sales depend on the owner and a few individuals.', outcome: 'A written sales process your team runs and reviews.',
    headline: 'Build a predictable sales system.',
    problems: ['Good products, but revenue has stalled', 'Enquiries arrive unevenly and few convert', 'Follow-up depends on memory', 'The owner closes most sales'],
    consequence: 'Forecasting becomes guesswork, good enquiries go cold and the business cannot grow past the owner’s diary.',
    rootCause: 'There is usually no agreed funnel, qualification rule or follow-up rhythm, and advice alone does not build one. Mentoring focuses on direction and on transferring the capability to your team.',
    capabilities: ['Business assessment and growth strategy', 'Customer acquisition and marketing alignment', 'Sales funnel and prospect qualification', 'Scripts, presentations and objection handling', 'Proposals, negotiation and lead nurturing', 'Referral systems, sales leadership and performance reviews'],
    framework: { name: 'Predictable Sales Conversion Framework', steps: [s('Funnel', 'Stages from lead to customer and referral'), s('Pitch', 'Scripts built around your value'), s('Follow-up', 'Day 1, 3, 7, 15 and 30, adapted to your cycle'), s('Referral', 'Ask, thank, reward, remind and track'), s('Measurement', 'Calls, meetings, proposals, deals, pipeline and revenue')] },
    engagement: [s('Diagnose and assess', 'Agree a baseline and find root causes'), s('Strategy and solution', 'Choose priorities and owners'), s('Implement', 'Put the process into daily use'), s('Review and accelerate', 'Correct what is not working, then build on what is')],
    deliverables: ['Diagnostic report and business strategy', 'Sales playbook with funnel stages and qualification criteria', 'Follow-up process and referral system', 'Role responsibilities, KPI dashboard and review cadence'],
    measures: ['Lead response time', 'Qualified leads and appointments', 'Conversion and pipeline value', 'Revenue and owner dependency, using agreed definitions'],
    coordination: 'Brand Build supplies qualified demand, Skill Build trains the team and Technologies keeps follow-up visible. Each joins only where you need it.',
    fit: 'Established businesses with a good product, stalled or inconsistent sales and an owner ready to change daily routines.',
    proof: 'Approved client examples are not yet published. Ask to see a sample sales playbook outline and review agenda.',
    faq: [['Do we keep our existing team?', 'Yes. Mentoring is designed to build your team’s capability, not replace it.'], ['How much time does it take?', 'Expect a weekly progress review, plus time for your team to practise. Scope is confirmed after diagnosis.'], ['What does it cost?', 'Fees depend on scope and are proposed after diagnosis.'], ['Do you guarantee revenue?', 'No. Market, product, team and implementation determine results. We commit to agreed deliverables, process and reviews.']],
    tool: { label: 'Model your sales funnel', href: '/insights#funnel' }, photo: 'mentoring',
  },
  {
    slug: 'brand-build', id: 7, name: 'Brand Build', icon: 'megaphone',
    need: 'Buyers do not know why to choose you.', outcome: 'A clear position, usable sales material and leads you can trace.',
    headline: 'Build a brand that attracts the right customers and supports your sales team.',
    problems: ['Positioning sounds like everyone else', 'A weak website and inconsistent content', 'Enquiries that are not a fit', 'Advertising spend with no clear return'],
    consequence: 'You compete on price, sales teams explain the basics again and again, and spending is hard to defend.',
    rootCause: 'Campaigns often start before the customer, message and tracking are agreed. Marketing and sales then measure different things.',
    capabilities: ['Customer, market and competitor definition', 'Logo, colour, type, tone and brand guidelines', 'Website, lead capture and tracking', 'Educational content, case evidence and video', 'Catalogues, brochures, decks and product demos', 'Search, social and email campaigns as scoped'],
    framework: { name: 'Market Authority Building Framework', steps: [s('Foundation', 'Offer, ideal customer, unique value and message'), s('Identity', 'A brand book your team can apply'), s('Infrastructure', 'Website, social presence and lead capture'), s('Trust', 'Content and evidence over an agreed calendar'), s('Sales tools', 'Material that helps a conversation move'), s('Campaigns', 'Measured, and improved as results arrive')] },
    engagement: [s('Assess', 'Review current identity, channels and tracking'), s('Position', 'Agree audience and message'), s('Produce', 'Build assets and infrastructure'), s('Run and measure', 'Launch once tracking and handover are ready')],
    deliverables: ['Positioning statement and brand guidelines', 'Approved asset library', 'Website and content plan', 'Campaign plan, lead tracking and performance reports'],
    measures: ['Visibility to the intended audience', 'Quality leads and cost per qualified lead', 'Contribution to conversion'],
    coordination: 'Technologies builds the website system and Sales Growth Mentoring converts the demand. No advertising runs before strategy, tracking and measurement are ready.',
    fit: 'Businesses whose product is sound but whose market does not see or trust it yet.',
    proof: 'Portfolio samples will appear once clients approve them.',
    faq: [['Who owns the brand files?', 'Ownership is stated in your agreement before work starts.'], ['Do you run adverts straight away?', 'No. Strategy, lead tracking and measurement come first.'], ['Is market leadership guaranteed?', 'No. The maturity ladder we use describes progress; it is not a promise.'], ['Can we start with one asset?', 'Often, yes. The assessment shows whether one asset will solve the problem.']],
    tool: { label: 'Check marketing readiness', href: '/insights#marketing' }, photo: 'hands',
  },
  {
    slug: 'recruit', id: 8, name: 'Recruit', icon: 'people',
    need: 'Hiring starts before the role is clear.', outcome: 'A defined role, a structured shortlist and a planned first month.',
    headline: 'Find the right people for the right roles, with clear expectations from day one.',
    problems: ['Roles are described loosely', 'Candidates look good but do not fit', 'Each interviewer judges differently', 'New hires leave or drift early'],
    consequence: 'Vacancies stay open, managers repeat the search and the team absorbs the gap.',
    rootCause: 'Without a written role, KPIs and an onboarding plan, selection rests on impressions.',
    capabilities: ['Role profile, job description and KPIs', 'Channel selection and candidate attraction', 'Structured screening and interview assessment', 'Verification, only with proper authorisation', 'Induction, role clarity and handover'],
    framework: { name: 'Prepare → Document → Source → Select → Onboard → Perform', steps: [s('Prepare', 'Understand the business and the role'), s('Document', 'Requisition, description and candidate profile for your approval'), s('Source', 'Choose suitable channels'), s('Select', 'Screen and interview consistently'), s('Onboard', 'Induction and reporting expectations'), s('Perform', 'Supported by mentoring and training where engaged')] },
    engagement: [s('Brief', 'Agree the role and timing'), s('Approve documents', 'You sign off the profile'), s('Shortlist and interview', 'Coordinated with your team'), s('Join and onboard', 'Checklist and progress reports')],
    deliverables: ['Agreed role profile and sourcing plan', 'Candidate pipeline, shortlist and screening notes', 'Interview coordination', 'Onboarding checklist and progress reports'],
    measures: ['Position status', 'Qualified shortlist, interviews, offers and joiners', 'Agreed quality and retention indicators'],
    coordination: 'Recruit owns hiring. Skill Build trains new joiners and Sales Growth Mentoring supports sales roles where you engage them.',
    fit: 'Employers hiring for defined roles who can make decisions on time. This service is for employers; there is no candidate portal.',
    proof: 'Role categories and examples will be listed once confirmed.',
    faq: [['Do you guarantee a hire?', 'No. Hires and replacement terms apply only where a signed agreement says so.'], ['Which roles do you fill?', 'Tell us the role; we confirm whether we can support it before starting.'], ['What do you need from us?', 'A decision maker, prompt feedback and an approved role profile.'], ['How is it priced?', 'Recruitment terms are proposed after the role is understood.']],
    tool: { label: 'Check owner dependency', href: '/insights#owner-dependency' }, photo: 'interview',
  },
  {
    slug: 'skill-build', id: 9, name: 'Skill Build', icon: 'cap',
    need: 'Training does not change daily work.', outcome: 'Skills practised on real tasks and checked on the job.',
    headline: 'Develop confident people who can apply the right skills in real business situations.',
    problems: ['Weak product knowledge and customer handling', 'Follow-up and closing are inconsistent', 'Managers avoid accountability conversations', 'New hires learn by guesswork'],
    consequence: 'Customers get a different experience from each person, and managers carry the difficult work themselves.',
    rootCause: 'One-off sessions teach concepts without practice, role-play or follow-up in the job.',
    capabilities: ['Sales, marketing and customer service', 'Leadership and communication', 'Personality development and entrepreneurship', 'Industry programmes such as real estate sales and referrals', 'Retail selling, cold calling and lead nurturing'],
    framework: { name: 'ADDIE', steps: [s('Analyse', 'Training needs and skill gaps'), s('Design', 'Objectives and roadmap'), s('Develop', 'Materials, exercises and scenarios'), s('Implement', 'Workshops, role-play and mentoring'), s('Evaluate', 'Feedback, assessment and use at work')] },
    engagement: [s('Foundation', 'The essentials for the role'), s('Advanced', 'Harder situations and judgement'), s('Mastery', 'Coaching others and consistent results')],
    deliverables: ['Training needs analysis and agenda', 'Materials and practical exercises', 'Pre and post assessments and feedback', 'Action plan; certification only where included'],
    measures: ['Participation and skill assessment', 'Role-play and behaviour at work', 'Follow-up and agreed business KPIs'],
    coordination: 'Works alongside Recruit for induction and Sales Growth Mentoring for sales practice.',
    fit: 'Frontline staff, field and inside sales, CRM staff, supervisors, managers and business owners.',
    proof: 'Sample agendas are available on request. Client results will be published only with permission.',
    faq: [['Is the programme tailored?', 'Yes. It starts from your roles and skill gaps.'], ['Onsite or online?', 'Either, or blended, in simple English and a local language where available.'], ['How long does it take?', 'A single workshop or a longer programme, depending on the gap.'], ['Will training raise revenue?', 'Training alone cannot guarantee it. We measure whether the skill is used.']],
    tool: { label: 'Take the growth assessment', href: '/assessment' }, photo: 'owner',
  },
  {
    slug: 'technologies', id: 10, name: 'Technologies', icon: 'chip',
    need: 'Leads, tasks and reports live in different places.', outcome: 'One view of enquiries, follow-ups and delivery.',
    headline: 'Complete Business Management Systems for clarity, control and confidence.',
    problems: ['Activity is manual and fragmented', 'Follow-ups are missed', 'The same data is typed twice', 'Reports arrive late'],
    consequence: 'Opportunities are lost without anyone noticing, and decisions rest on last month’s picture.',
    rootCause: 'Tools are bought before the people and the process are understood.',
    capabilities: ['Website: discovery and enquiries, or approved online sales', 'CMS: content, products and publishing permissions', 'CRM: enquiries, sales, support and fulfilment', 'People, process and business reports', 'Automation and assistants where appropriate, with human oversight'],
    framework: { name: 'People–Process–Technology', steps: [s('Understand people', 'Who does what today'), s('Understand process', 'Where work stalls'), s('Design and build', 'Only what the process needs'), s('Train', 'Each role on its own tasks'), s('Go live', 'With support'), s('Optimise', 'Review and correct')] },
    engagement: [s('Diagnose and strategise', 'Map the workflow'), s('Develop and test', 'With sample data'), s('Implement', 'Migrate and train'), s('Review', 'Fix and improve')],
    deliverables: ['Process maps and agreed scope', 'Website, CMS and CRM configuration', 'Dashboards with defined metrics', 'Training and handover'],
    measures: ['Follow-ups completed on time', 'Workflow delays and exceptions', 'Lead, pipeline and conversion reporting'],
    coordination: 'Supports what the other divisions set up: campaign leads, sales follow-up, hiring and training records.',
    fit: 'Businesses with repeatable work that currently runs on spreadsheets, chat messages and memory.',
    proof: 'Product screenshots are not yet approved for publication. A guided demonstration can be requested.',
    faq: [['Must we replace our CRM?', 'No. If it fits the process, keep it.'], ['Who owns the data?', 'Ownership, access, export and backup terms are agreed in writing before work starts.'], ['How much can be automated?', 'It is assessed for each workflow. No percentage is promised.'], ['Is there a live demo?', 'Request a guided demonstration; availability is confirmed for the system you need.']],
    tool: { label: 'Check automation readiness', href: '/insights#automation' }, photo: 'analytics',
  },
];

export const divisionBySlug = (slug: string) => divisions.find((d) => d.slug === slug);
