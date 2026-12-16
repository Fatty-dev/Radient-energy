export const siteConfig = {
  name: 'Radiant Energy Systems Ltd',
  shortName: 'Radiant',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description:
    'UK-based clean-energy technology and infrastructure development company developing integrated energy solutions, smarter infrastructure and sustainable mobility systems.',
  tagline: 'Clean-energy technology and infrastructure development. Based in the United Kingdom.',
  // ── Company Details ─────────────────────────────
  address: '8 Arable Road, Stockton-on-Tees, TS19 8GN, United Kingdom',
  email: 'info@radiantenergysystems.co.uk',
  phone: '+44 (0)7955175210',
  linkedin: 'https://www.linkedin.com/company/146888869/admin/dashboard/',
  jurisdiction: 'England and Wales',
  companyNumber: '14405449',
  year: 2026,
  disclaimer:
    'Projects and concepts described on this website are under development. Descriptions reflect current intentions and may change as feasibility, design, partnership and funding work progresses. Nothing on this site is an offer of securities or investment advice.',
};

export const mainNav = [
  { href: '/about', label: 'About Us' },
  { href: '/solutions', label: 'Our Solutions' },
  { href: '/products', label: 'Products' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/industries', label: 'Industries' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/insights', label: 'Insights' },
];

export const enquiryTypes = [
  { value: 'investment', label: 'Investment and funding', audience: 'Investors, lenders and grant bodies' },
  { value: 'technology', label: 'Technology partnership', audience: 'Manufacturers and suppliers' },
  { value: 'delivery', label: 'Engineering and delivery', audience: 'Engineering and infrastructure companies' },
  { value: 'project', label: 'Project opportunity', audience: 'Site owners, fleets and commercial customers' },
  { value: 'public-sector', label: 'Government and public sector', audience: 'Agencies and local authorities' },
  { value: 'strategic', label: 'Distribution and strategic partnership', audience: 'International distributors and developers' },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]['value'];
