// Case records stay private until evidence and permission are recorded (master p35).
export interface CaseRecord { id: string; status: 'pending-evidence' | 'approved'; permission: boolean; industry: string; before: string[]; work: string[]; after: string[]; period: string }

export const cases: CaseRecord[] = [
  { id: 'catalogue-35', status: 'pending-evidence', permission: false, industry: 'Anonymised business, 35 employees', period: 'Six months, as reported in the catalogue',
    before: ['Manual reports', 'No structured marketing', 'Weak and inconsistent lead flow', 'Unclear employee reporting', 'Low visibility of leads and follow-up'],
    work: ['Diagnosis of marketing, sales, people and process gaps', 'Marketing foundation and lead structure', 'Sales funnel, responsibility and follow-up', 'CRM, dashboards and automation', 'Training and regular reviews'],
    after: ['Core marketing and sales processes automated', 'Leads and follow-ups visible in one system', 'Structured team reporting', 'Better owner visibility', 'A more repeatable system'] },
];
export const publishable = (c: CaseRecord) => c.status === 'approved' && c.permission;
