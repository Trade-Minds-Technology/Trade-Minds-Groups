// Two named systems (master p29–p30). Every module is subject to verification; nothing here claims current readiness.
export interface System {
  slug: 'real-estate' | 'trading-distribution'; id: number; name: string; industry: string; photo: 'realestate' | 'trading';
  outcome: string; audience: string; pains: string[];
  journey: { stage: string; who: string; detail: string }[];
  parts: { name: string; items: string[] }[];
  functions: [string, string][]; reports: [string, string][]; intake: string; check: string;
}

export const systems: System[] = [
  {
    slug: 'real-estate', id: 12, name: 'Real Estate Management System', industry: 'Property development and sales', photo: 'realestate',
    outcome: 'Take a property enquiry to a site visit without losing it on the way.',
    audience: 'Promoters, developers, property teams and sales managers.',
    pains: ['Property lists that disagree', 'Inventory mismatch', 'Missed leads', 'Weak follow-up after site visits', 'Poor booking visibility'],
    journey: [
      { stage: 'Enquiry', who: 'Buyer', detail: 'Finds a project on the website and asks about a unit. The enquiry keeps its source.' },
      { stage: 'Assignment', who: 'Sales manager', detail: 'Gives the lead one named owner and a time to respond.' },
      { stage: 'Qualification', who: 'Sales executive', detail: 'Records budget range, timing and preference, and agrees the next action.' },
      { stage: 'Site visit', who: 'Sales executive', detail: 'Books a slot, records who attended and sets the follow-up.' },
      { stage: 'Booking handover', who: 'Operations', detail: 'Receives the booking details, documents and tasks where these are implemented.' },
    ],
    parts: [
      { name: 'Website', items: ['Project listings, details and location', 'Availability and EMI calculator', 'Site visit requests, and reservation or payment where implemented'] },
      { name: 'CMS', items: ['Approved property information and images', 'Price and availability updates', 'Publishing permissions'] },
      { name: 'CRM', items: ['Lead capture, assignment and follow-up', 'Appointments, site visits and bookings', 'Nurture and referral tracking where supported'] },
    ],
    functions: [['Marketing', 'Lead capture and source tracking'], ['Sales', 'Qualification, follow-up, visits and booking'], ['Support', 'Customer communication and service tracking where available'], ['Fulfilment', 'Booking documents, tasks and milestones where implemented']],
    reports: [['People', 'Activity and accountability by owner'], ['Process', 'Pipeline, site visits and follow-up status'], ['Business', 'Bookings, inventory status and revenue, only as supported']],
    intake: 'Project type, number of projects and units, lead volume, sales staff, current system, integrations, geography and timeline.',
    check: 'Payment gateway and real-time inventory are confirmed before they are offered.',
  },
  {
    slug: 'trading-distribution', id: 13, name: 'Trading & Distribution Management System', industry: 'Trading and multi-product distribution', photo: 'trading',
    outcome: 'Take a dealer enquiry to a quotation and a clean order handover.',
    audience: 'Traders, distributors and multi-product businesses working with dealers.',
    pains: ['Enquiries spread across phones and chat', 'Catalogues out of date', 'Quotations hard to follow', 'Stock unclear to sales', 'Dealer follow-up uneven'],
    journey: [
      { stage: 'Dealer enquiry', who: 'Dealer', detail: 'Asks about products from the catalogue or through your sales team.' },
      { stage: 'Assignment', who: 'Sales manager', detail: 'Routes it to the owner for that dealer or territory.' },
      { stage: 'Quotation', who: 'Sales executive', detail: 'Prepares and sends the quotation, with a follow-up date.' },
      { stage: 'Order', who: 'Dealer and sales', detail: 'Records the accepted quantities and terms.' },
      { stage: 'Order handover', who: 'Fulfilment', detail: 'Receives the order for stock and delivery coordination where supported.' },
    ],
    parts: [
      { name: 'Website', items: ['Product discovery and categories', 'Enquiries, and orders only if supported'] },
      { name: 'CMS', items: ['Product data, images and pricing', 'Publication control', 'Inventory connection if verified'] },
      { name: 'CRM', items: ['Assignment and qualification', 'Dealer follow-up and quotations', 'Service requests and order handover as supported'] },
    ],
    functions: [['Marketing', 'Lead capture and product campaigns'], ['Sales', 'Enquiry, quotation, follow-up and conversion'], ['Support', 'Complaints and requests where implemented'], ['Fulfilment', 'Order, stock and delivery coordination where supported']],
    reports: [['People', 'Sales activity and follow-up accountability'], ['Process', 'Quotation and order status, pending tasks and delays'], ['Business', 'Pipeline, dealer performance and stock visibility as verified']],
    intake: 'Product categories, locations, dealer network, users, current stock and accounts tools, order workflow and integrations.',
    check: 'This is not offered as a full ERP or accounting system. Barcode, GST, inventory and credit functions are each confirmed separately.',
  },
];

export const systemBySlug = (slug: string) => systems.find((x) => x.slug === slug);

/** Shared by both systems (master p28, sections 9–13). */
export const delivery: [string, string][] = [
  ['Setup and support', 'Requirements, customisation, deployment, role training, go-live and support are scoped in writing.'],
  ['Automation', 'Each automation names its trigger, action, human approval and exception handling, and is offered only where supported.'],
  ['Commercial terms', 'A proposal states implementation, hosting, subscription, tax and third-party charges separately.'],
  ['Demonstrations', 'Guided demonstrations use separate sample data, never a client’s live system.'],
];
export const systemFaq: [string, string][] = [
  ['Who can see what?', 'Users and permissions are set by role and agreed during requirements.'],
  ['Can we export our data?', 'Data ownership, exports and backups are agreed before work starts.'],
  ['Can you migrate existing records?', 'Migration is assessed from a sample of your data.'],
  ['Does it integrate with our tools?', 'Each integration is confirmed individually; none is assumed.'],
];
