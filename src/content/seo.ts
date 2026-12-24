import { office } from './company';
import type { PhotoName } from './photos';

export interface PageInfo {
  title: string;
  description: string;
  image: PhotoName;
  label: string;
  parent?: string;
  service?: string;
  type?: 'AboutPage' | 'ContactPage' | 'CollectionPage';
  draft?: boolean;
}

// Keys are application paths, independent of the hosting domain and project prefix.
export const seoPages: Record<string, PageInfo> = {
  '/': {
    title: 'Business Growth Consulting in Coimbatore', label: 'Home', image: 'hero',
    description: 'Trade Minds Groups helps SMEs grow sales, build their brand, hire and train teams, and connect daily work through CRM and business automation.',
  },
  '/about': {
    title: 'About Our Business Growth Team', label: 'About', type: 'AboutPage', image: 'group',
    description: 'Meet the five Trade Minds Groups divisions and see how our Coimbatore team coordinates sales, marketing, hiring, training and technology for SMEs.',
  },
  '/founder-story': {
    title: 'Our Founder and Company Story', label: 'Founder and our story', parent: '/about', image: 'strategy',
    description: 'Learn how Sam founded Trade Minds Groups and how sales mentoring grew into five specialist teams helping business owners put growth plans into practice.',
  },
  '/solutions/trade-minds-one': {
    title: 'Trade Minds ONE Profit Acceleration System', label: 'Trade Minds ONE', image: 'one',
    service: 'Trade Minds ONE Profit Acceleration System',
    description: 'Explore the Trade Minds ONE Profit Acceleration System for Indian SMEs, from the first 90 days to a 12-month plan for sales, marketing, teams and CRM.',
  },
  '/assessment': {
    title: 'Free Business Growth Assessment', label: 'Growth assessment', image: 'reviewing',
    description: 'Answer 12 questions about your business in about three minutes. Identify priorities for sales, marketing, people and systems without sharing contact details.',
  },
  '/divisions/sales-growth-mentoring': {
    title: 'Sales Growth Mentoring for SMEs', label: 'Sales Growth Mentoring', image: 'reviewing',
    service: 'Sales growth mentoring',
    description: 'Review your sales funnel with a mentor, define who follows up on each lead and build a weekly sales process your team can run independently.',
  },
  '/divisions/brand-build': {
    title: 'Brand Strategy and Lead Generation', label: 'Brand Build', image: 'hands',
    service: 'Brand strategy and lead generation',
    description: 'Work with Brand Build to define your target buyer, sharpen your message and connect your website, sales materials and campaigns to measurable enquiries.',
  },
  '/divisions/recruit': {
    title: 'Recruitment and Employee Onboarding', label: 'Recruit', image: 'interview',
    service: 'Recruitment and onboarding',
    description: 'Define the role before hiring. Trade Minds Recruit helps SMEs prepare job profiles, assess candidates and plan the first month for new employees.',
  },
  '/divisions/skill-build': {
    title: 'Sales and Team Skills Training', label: 'Skill Build', image: 'owner',
    service: 'Sales and team skills training',
    description: 'Explore Skill Build training for sales and customer-facing teams. Practise real conversations, coach staff and check how skills transfer to daily work.',
  },
  '/divisions/technologies': {
    title: 'CRM and Business Process Automation', label: 'Technologies', image: 'analytics',
    service: 'CRM implementation and business process automation',
    description: 'Map your business processes, connect website enquiries to CRM and automate follow-ups, approvals and reporting with Trade Minds Technologies.',
  },
  '/solutions/business-management-systems': {
    title: 'Business Management Systems for SMEs', label: 'Business Management Systems', image: 'operations', type: 'CollectionPage',
    description: 'Compare website, CMS and CRM workflows for real estate, trading and distribution. See which processes to connect before choosing business software.',
  },
  '/systems/real-estate': {
    title: 'Real Estate CRM and Lead Management', label: 'Real Estate Management System', image: 'realestate',
    parent: '/solutions/business-management-systems', service: 'Real estate management system implementation',
    description: 'Follow a property enquiry from listing to site visit. See how real estate teams can assign leads, coordinate approvals and track buyer follow-ups in CRM.',
  },
  '/systems/trading-distribution': {
    title: 'Trading and Distribution CRM', label: 'Trading and Distribution Management System', image: 'trading',
    parent: '/solutions/business-management-systems', service: 'Trading and distribution management system implementation',
    description: 'See how a trading or distribution team can turn a dealer enquiry into a quotation, manage approvals and hand over confirmed orders to operations.',
  },
  '/case-studies': {
    title: 'How We Measure Business Results', label: 'How we measure results', image: 'evidence',
    description: 'See how Trade Minds Groups compares performance before and after a project, checks supporting records and obtains permission to publish client results.',
  },
  '/insights': {
    title: 'Free Business Growth Tools and Checklists', label: 'Insights and tools', type: 'CollectionPage', image: 'resources',
    description: 'Calculate the cost of delayed growth, check your sales funnel and assess automation readiness with free tools and worksheets for business owners.',
  },
  '/contact': {
    title: 'Contact Our Coimbatore Office', label: 'Contact', type: 'ContactPage', image: 'contact',
    description: `Call Trade Minds Groups in Coimbatore on ${office.phone}, get directions or prepare a brief for a conversation about sales, hiring, training or CRM.`,
  },
  '/careers': {
    title: 'Careers in Coimbatore', label: 'Careers', image: 'desk',
    description: 'Explore work in sales mentoring, marketing, recruitment, training and technology at Trade Minds Groups. Find out how to contact our Coimbatore team.',
  },
  '/privacy': {
    title: 'Privacy Notice (Draft)', label: 'Privacy', image: 'desk', draft: true,
    description: 'Read how the Trade Minds Groups website handles self-assessment answers, calculator inputs, enquiry details and marketing preferences.',
  },
  '/terms': {
    title: 'Terms of Use (Draft)', label: 'Terms', image: 'desk', draft: true,
    description: 'Read the terms of use for the Trade Minds Groups website, including the scope of service information and the assumptions behind business calculators.',
  },
};
