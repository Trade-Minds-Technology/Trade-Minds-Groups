// Interactive process examples, derived from Architecture Master V2 pp. 22–26.
export type Pathway = { name: string; steps: [string,string][]; note: string; link: string; action: string };
export const paths: Record<string, Pathway> = {
  'sales-growth-mentoring': {
    name: 'Growth Diagnosis and Accountability Framework',
    steps: [
      ['Diagnose', 'Trace the journey from enquiry to first response, conversation, proposal, order and referral.'],
      ['Assess', 'Compare qualified opportunities, follow-up coverage and losses at every stage.'],
      ['Root cause', 'Review actual conversations and reasons for lost deals before changing the pitch.'],
      ['Strategy', 'Choose the customer segment, offer and channel to focus on first.'],
      ['Solution', 'Prepare the qualification questions, sales script, proposal and follow-up schedule.'],
      ['Implement', 'Assign each opportunity to one person. Adapt day 1, 3, 7, 15 and 30 follow-ups to the buyer.'],
      ['Review', 'Check actions weekly, resolve handovers every 15 days and review conversion and value every 30 days.'],
      ['Accelerate', 'Repeat what converts. Ask for referrals, thank the customer and track introductions.'],
    ],
    note: 'Check the numbers using your own enquiries, qualification rate and conversion rate.',
    link: '/insights#funnel', action: 'Model your funnel',
  },
  'brand-build': {
    name: 'Market Authority Ladder',
    steps: [
      ['Instability', 'Write down the customer problem and the single offer that addresses it.'],
      ['Invisibility', 'Check whether a suitable buyer can find the business and understand the offer.'],
      ['Marketability', 'Prepare the identity, website, catalogue, sales presentation and enquiry route.'],
      ['Credibility', 'Add permissioned evidence and answer the questions that stop a buyer choosing you.'],
      ['Visibility', 'Track each campaign through to a qualified enquiry and a named sales owner.'],
      ['Market leadership', 'Review recognition, repeat demand and lead quality before increasing spend.'],
    ],
    note: 'Use the ladder to choose a next step. It does not predict a market position.',
    link: '/insights#marketing', action: 'Check brand readiness',
  },
  recruit: {
    name: 'The hiring pipeline',
    steps: [
      ['Documentation', 'Define the role, reporting manager, responsibilities, competencies and first-month outcomes. Agree on selection criteria.'],
      ['Sourcing', 'Agree on channels and build a candidate pool against the approved role profile.'],
      ['Selection', 'Screen for evidence, structure interviews and compare the shortlist against the same criteria. Seek consent before verification.'],
      ['Onboarding', 'Confirm the offer and joining plan. Hand over to the manager for induction, expectations and a first review.'],
    ],
    note: 'Example role brief for a sales executive — qualify inbound enquiries, record the next action and review the pipeline with the sales manager each week.',
    link: '/contact?service=recruit', action: 'Prepare a hiring brief',
  },
  'skill-build': {
    name: 'Learning progression',
    steps: [
      ['Foundation', 'Practise the basic skill in a guided exercise. For sales discovery, ask a buyer about the problem, timing and decision.'],
      ['Advanced', 'Apply it in a role-play. Use the same checklist to assess listening, qualification and the agreed next step.'],
      ['Mastery', 'Demonstrate the behaviour at work. Compare a later observation with the baseline and agree the next coaching action.'],
    ],
    note: 'Programmes can focus on sales, marketing, leadership or service. Agree on the specific behaviour to assess before training begins.',
    link: '/contact?service=skill-build', action: 'Plan a programme',
  },
  technologies: {
    name: 'Four functions of a connected business',
    steps: [
      ['Marketing', 'A website receives an enquiry. Record the campaign source and pass the enquiry to the right team.'],
      ['Sales', 'Assign the lead, plan the next call and review proposal status before recording a decision.'],
      ['Support', 'Give the request a named owner and keep the customer informed through resolution.'],
      ['Fulfilment', 'Hand the order to operations. Check delivery steps and flag exceptions for human review.'],
    ],
    note: 'People reports show ownership and activity. Process reports show delays and exceptions. Business reports cover pipeline, conversion and revenue where the data supports them.',
    link: '/insights#automation', action: 'Check automation readiness',
  },
};
