// Contact services and the fields each one reveals (master p37, p22–p26).
export interface Field { name: string; label: string; type?: 'text' | 'textarea' | 'number' | 'select' | 'url'; options?: string[] }
export interface Service { slug: string; name: string; cta: string; queue: string; fields: Field[] }

const t = (name: string, label: string, type: Field['type'] = 'text', options?: string[]): Field => ({ name, label, type, options });

export const services: Service[] = [
  { slug: 'trade-minds-one', name: 'Complete business transformation (Trade Minds ONE)', cta: 'Start the conversation about ONE', queue: 'one',
    fields: [t('stage', 'Growth stage', 'select', ['Steady but stalled', 'Growing without structure', 'Declining', 'Early traction']), t('constraints', 'Main constraints', 'textarea'), t('readiness', 'Ready for a diagnosis?', 'select', ['Yes, within a month', 'Yes, later', 'Not sure yet'])] },
  { slug: 'sales-growth-mentoring', name: 'Sales Growth Mentoring', cta: 'Book a Sales Growth Strategy Session', queue: 'mentoring',
    fields: [t('salesTeam', 'Sales team size', 'number'), t('salesChallenge', 'Main sales challenge', 'textarea')] },
  { slug: 'brand-build', name: 'Brand Build', cta: 'Request a Brand & Marketing Assessment', queue: 'brand',
    fields: [t('website', 'Website', 'url'), t('audience', 'Target audience'), t('campaigns', 'Current marketing channels', 'textarea'), t('assets', 'Existing brand assets and campaign goals')] },
  { slug: 'recruit', name: 'Recruit', cta: 'Submit Your Hiring Requirements', queue: 'recruit',
    fields: [t('role', 'Role title'), t('positions', 'Number of hires', 'number'), t('hireLocation', 'Hiring location'), t('seniority', 'Seniority and reporting line'), t('experience', 'Required skills and experience', 'textarea'), t('urgency', 'Urgency', 'select', ['Within 30 days', '1–3 months', 'Planning ahead'])] },
  { slug: 'skill-build', name: 'Skill Build', cta: 'Request a Customised Training Programme', queue: 'skills',
    fields: [t('participants', 'Number of participants', 'number'), t('topic', 'Training topic'), t('audienceRole', 'Participant roles and skill gaps'), t('format', 'Preferred format and dates')] },
  { slug: 'technologies', name: 'Technologies', cta: 'Book a Business Management System Demo', queue: 'technology',
    fields: [t('product', 'System of interest', 'select', ['Real Estate Management System', 'Trading & Distribution Management System', 'Not sure yet']), t('existing', 'Existing system'), t('users', 'Number of users', 'number'), t('integrations', 'Integrations needed')] },
];

export const productSlugs: Record<string, string> = { 'real-estate': 'Real Estate Management System', 'trading-distribution': 'Trading & Distribution Management System' };
