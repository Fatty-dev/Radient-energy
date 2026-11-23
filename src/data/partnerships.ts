import type { EnquiryType } from './site';

export interface Pathway {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  bullets: string[];
  note?: string;
  cta: string;
  type: EnquiryType;
}

export const pathways: Pathway[] = [
  {
    id: 'investors', eyebrow: 'For investors and funding partners', heading: 'Back infrastructure at the development stage.',
    intro: 'We welcome discussions with investors, development finance institutions and funding partners interested in clean-energy and electric-mobility infrastructure, including in emerging markets.',
    bullets: ['Project-level funding for developments such as Radiant Park Odo-Egiri', 'Growth capital to progress the ChargeRezQ platform and related concepts', 'Grant and blended-finance collaboration'],
    note: 'Investor information is shared on request. [CONFIRM AVAILABLE INVESTOR MATERIALS]',
    cta: 'Enquire as an investor', type: 'investment',
  },
  {
    id: 'technology', eyebrow: 'For technology manufacturers and suppliers', heading: 'Put your technology into integrated systems.',
    intro: 'Our concepts depend on proven hardware and software from specialist manufacturers. We are interested in supply, co-development and integration relationships.',
    bullets: ['Solar PV modules, canopies and mounting systems', 'Battery energy storage systems and power electronics', 'EV chargers, including mobile and off-grid units', 'Energy management and control platforms'],
    cta: 'Enquire as a technology partner', type: 'technology',
  },
  {
    id: 'delivery', eyebrow: 'For engineering and infrastructure companies', heading: 'Deliver schemes alongside us.',
    intro: 'We are building relationships with engineering, procurement and construction firms and specialist contractors who can design, build and maintain integrated energy sites.',
    bullets: ['Detailed design and engineering support', 'Civil, electrical and installation delivery', 'Operations and maintenance capability, in the UK and Nigeria'],
    cta: 'Enquire as a delivery partner', type: 'delivery',
  },
  {
    id: 'public-sector', eyebrow: 'For government agencies and local authorities', heading: 'Infrastructure that serves public goals.',
    intro: 'We are keen to work with public bodies on charging provision, energy resilience and access, and to align our developments with local and national plans.',
    bullets: ['Site identification and public-private collaboration', 'Pilot and demonstration schemes', 'Policy and programme engagement'],
    cta: 'Enquire as a public-sector body', type: 'public-sector',
  },
  {
    id: 'customers', eyebrow: 'For commercial customers, fleets and site owners', heading: 'Shape a concept around your site.',
    intro: 'Organisations with a real requirement help us develop the right product. We are looking for site hosts and early adopters prepared to explore pilots as our concepts mature.',
    bullets: ['Sites suited to a charging park or carport installation', 'Fleets with mobile or emergency charging needs', 'Operations needing off-grid or hybrid power'],
    cta: 'Discuss a project opportunity', type: 'project',
  },
  {
    id: 'strategic', eyebrow: 'For international distributors and strategic partners', heading: 'Take these solutions to new markets.',
    intro: 'Our interests extend across the United Kingdom, Nigeria, China and wider international markets. We welcome approaches from organisations with local presence, market knowledge and complementary capabilities.',
    bullets: ['In-market representation and distribution', 'Joint ventures and co-development', 'Renewable developers seeking mobility applications'],
    cta: 'Enquire as a strategic partner', type: 'strategic',
  },
];

export const homePathways = [
  { title: 'Investors and funding partners', text: 'Project and growth capital for developing infrastructure.', href: '/partnerships#investors' },
  { title: 'Technology manufacturers', text: 'Solar, storage, charging and control technology suppliers.', href: '/partnerships#technology' },
  { title: 'Engineering and delivery', text: 'Engineering, construction and infrastructure companies.', href: '/partnerships#delivery' },
  { title: 'Government and public sector', text: 'Agencies and authorities planning energy and mobility.', href: '/partnerships#public-sector' },
];

export const engagementSteps = [
  { number: '01', title: 'Enquiry', text: 'Tell us who you are and where you see a fit, using the enquiry form.' },
  { number: '02', title: 'Introductory discussion', text: 'An initial conversation to share context, under a confidentiality agreement where appropriate.' },
  { number: '03', title: 'Defined collaboration', text: 'Agreeing a specific scope, whether a pilot, a supply relationship or project participation.' },
];
