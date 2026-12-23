// Tool library (master p13–p14, p36) and assessment areas (p20). The rubric is proposed, so no score is published.
export const tools = [
  { id: 'cost', title: 'Cost of staying stuck', blurb: 'Compare flat profit with a scenario of yearly improvement.', type: 'Calculator', service: 'trade-minds-one' },
  { id: 'funnel', title: 'Sales funnel', blurb: 'See how enquiries become customers at your own rates.', type: 'Calculator', service: 'sales-growth-mentoring' },
  { id: 'marketing', title: 'Marketing readiness', blurb: 'Ten foundations to have before spending more.', type: 'Checklist', service: 'brand-build' },
  { id: 'automation', title: 'Automation readiness', blurb: 'Find the gaps before automating a workflow.', type: 'Checklist', service: 'technologies' },
  { id: 'owner-dependency', title: 'Owner dependency', blurb: 'How much of the day still runs through you?', type: 'Self-check', service: 'sales-growth-mentoring' },
] as const;
export type ToolId = (typeof tools)[number]['id'];

export const checklists: Record<'marketing' | 'automation' | 'owner-dependency', { question: string; items: [string, string][] }> = {
  marketing: { question: 'Tick what you already have and use.', items: [
    ['A written description of your ideal customer', 'Write one page on who buys, why and what stops them.'],
    ['A clear position against competitors', 'State why a buyer should choose you, in one sentence.'],
    ['A consistent identity', 'Agree logo, colour and tone rules everyone follows.'],
    ['A website that explains the offer', 'Make the offer and next step clear on each page.'],
    ['A way to capture enquiries', 'Give every channel one place for leads to land.'],
    ['Tracking of where leads come from', 'Record the source of every enquiry.'],
    ['A plan for useful content', 'Plan content around the questions buyers ask.'],
    ['Current sales material', 'Give sales a catalogue or deck they trust.'],
    ['Measurement of campaign results', 'Decide what a campaign must show before it runs.'],
    ['An agreed handover from marketing to sales', 'Define a qualified lead and who follows up.'],
  ] },
  automation: { question: 'Tick what is true today.', items: [
    ['Repetitive tasks are listed', 'List the tasks repeated every day or week.'],
    ['Marketing workflows are written down', 'Map how a lead is captured and nurtured.'],
    ['Sales workflows are written down', 'Map stages from enquiry to order.'],
    ['Support requests follow a known path', 'Decide who answers and when to escalate.'],
    ['Fulfilment steps are tracked', 'List handovers from order to delivery.'],
    ['Data is complete and not duplicated', 'Clean the records before automating them.'],
    ['Approvals have named people', 'Say who approves what, and the backup.'],
    ['Access is set by role', 'Limit who can see and change records.'],
    ['Current tools and reports are known', 'List each tool and what it reports.'],
    ['A person checks automated actions', 'Decide where a human must review.'],
  ] },
  'owner-dependency': { question: 'Tick what usually depends on you.', items: [
    ['Approving routine work', 'Set limits within which others can approve.'],
    ['Following up leads', 'Give each lead a named owner and date.'],
    ['Assigning daily tasks', 'Let team leads plan from agreed priorities.'],
    ['Collecting reports', 'Agree a short report that arrives without asking.'],
    ['Handling customer escalations', 'Write when and to whom issues escalate.'],
    ['Making routine decisions', 'Write the rule once so others can apply it.'],
  ] },
};

export const assessment = {
  version: 'draft-0.1',
  approved: false,
  areas: [
    ['Vision, goals and owner mindset', 'Written goals guide the decisions you make.'],
    ['Business model and value proposition', 'Customers can say why they choose you.'],
    ['Customer acquisition', 'New enquiries arrive from known, repeatable sources.'],
    ['Marketing effectiveness', 'You know which marketing produces good leads.'],
    ['Sales process and conversion', 'Sales follow written stages and follow-up dates.'],
    ['Pricing and profit structure', 'You know the margin on what you sell.'],
    ['Team structure and role clarity', 'Each person knows what they own.'],
    ['Hiring and performance management', 'Hiring and reviews follow a consistent method.'],
    ['Operations and processes', 'Key processes are written and followed.'],
    ['Automation and technology', 'Your systems reduce manual work.'],
    ['Customer delivery and support', 'Delivery and complaints are tracked to completion.'],
    ['Cash flow and financial discipline', 'Cash is forecast and reviewed regularly.'],
  ] as [string, string][],
  scale: ['Not true yet', 'Rarely', 'Partly', 'Mostly', 'Consistently'],
};
