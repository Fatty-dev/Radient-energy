## `setup-radiant.sh`

```bash
#!/usr/bin/env bash
set -e
ROOT="radiant-energy-systems"
echo "Creating $ROOT ..."
mkdir -p "$ROOT"
cd "$ROOT"

mkdir -p public/images \
  src/lib src/data \
  src/components/ui src/components/layout src/components/sections src/components/projects src/components/forms \
  src/app/about src/app/solutions src/app/projects/\[slug\] src/app/industries src/app/partnerships \
  src/app/insights src/app/contact src/app/privacy src/app/cookies src/app/terms src/app/api/enquiry

# ─────────────────────────────────────────── root config
cat > package.json <<'RADIANT_EOF'
{
  "name": "radiant-energy-systems",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "next": "14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/node": "^20.14.10",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.5",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3"
  }
}
RADIANT_EOF

cat > next.config.mjs <<'RADIANT_EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
RADIANT_EOF

cat > postcss.config.mjs <<'RADIANT_EOF'
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
RADIANT_EOF

cat > .eslintrc.json <<'RADIANT_EOF'
{ "extends": "next/core-web-vitals" }
RADIANT_EOF

cat > .gitignore <<'RADIANT_EOF'
node_modules
.next
out
.env*.local
.DS_Store
*.tsbuildinfo
next-env.d.ts
RADIANT_EOF

cat > tailwind.config.ts <<'RADIANT_EOF'
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1F3B', 900: '#071631', 800: '#0B1F3B', 700: '#12305A', 600: '#1C3F72' },
        lime: { DEFAULT: '#9BE23A', 400: '#B4EA64', 100: '#EAF6DC' },
        leaf: { DEFAULT: '#2F9E3F', 100: '#E3F3E4' },
        link: '#1B5FC1',
        mist: { DEFAULT: '#F2F6F9', 200: '#E6ECF2' },
        sky: { 100: '#DCE8F7' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
RADIANT_EOF

cat > tsconfig.json <<'RADIANT_EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
RADIANT_EOF

cat > .env.example <<'RADIANT_EOF'
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Optional – if set, enquiries are emailed via Resend; otherwise they are logged to the server console.
RESEND_API_KEY=
ENQUIRY_TO_EMAIL=enquiries@example.com
ENQUIRY_FROM_EMAIL=website@example.com
RADIANT_EOF

cat > README.md <<'RADIANT_EOF'
# Radiant Energy Systems Ltd — Website

Next.js 14 (App Router) · TypeScript · Tailwind CSS 3.4

## Getting started
    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000

## Images
Placeholder SVGs are generated in `public/images/`. Replace them with the real
visuals from the brief (same filenames, or update the paths in
`src/data/projects.ts` and `src/app/page.tsx`):
- home-hero.svg            — homepage banner
- radiant-parks.svg        — Radiant Parks concept
- chargerezq.svg           — ChargeRezQ container concept
- chargerezq-carport.svg   — Carport concept
EnergyHub, Odo-Egiri and the leadership portrait render dashed placeholders.

## Placeholders to replace before launch
Search the repo for `[` – all items are kept verbatim from the brief:
- src/data/site.ts           → address, email, telephone, LinkedIn, jurisdiction, company number
- src/data/projects.ts       → Odo-Egiri stage / capacity / programme; TBC ratings
- src/data/partnerships.ts   → investor materials note
- src/data/insights.ts       → Odo-Egiri article content
- src/app/about/page.tsx     → China scope of activity, portrait
- src/app/_legal.tsx         → privacy, cookies and terms copy

## Enquiry form
POST /api/enquiry validates input, drops honeypot submissions, and either
emails via Resend (if RESEND_API_KEY + ENQUIRY_TO_EMAIL are set) or logs to
the server console. Partnership CTAs deep-link with `?type=` to pre-select
the enquiry type.
RADIANT_EOF

# ─────────────────────────────────────────── placeholder images
cat > public/images/home-hero.svg <<'RADIANT_EOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 500"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#12305A"/><stop offset="1" stop-color="#2F9E3F"/></linearGradient></defs><rect width="1600" height="500" fill="url(#g)"/><text x="800" y="260" font-family="sans-serif" font-size="28" fill="#ffffff" text-anchor="middle" opacity=".8">[HERO IMAGE TO BE SUPPLIED: solar array, battery storage and EV charger]</text></svg>
RADIANT_EOF
for n in "radiant-parks:Radiant Parks concept" "chargerezq:ChargeRezQ concept" "chargerezq-carport:ChargeRezQ Carport concept"; do
  f="${n%%:*}"; t="${n#*:}"
  cat > "public/images/$f.svg" <<RADIANT_EOF
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#0B1F3B"/><rect x="40" y="40" width="720" height="520" fill="none" stroke="#9BE23A" stroke-width="3" stroke-dasharray="12 10"/><text x="400" y="310" font-family="sans-serif" font-size="26" fill="#ffffff" text-anchor="middle">[VISUALISATION TO BE SUPPLIED: $t]</text></svg>
RADIANT_EOF
done

# ─────────────────────────────────────────── lib
cat > src/lib/cn.ts <<'RADIANT_EOF'
import { clsx, type ClassValue } from 'clsx';
export const cn = (...inputs: ClassValue[]) => clsx(inputs);
RADIANT_EOF

# ─────────────────────────────────────────── data
cat > src/data/site.ts <<'RADIANT_EOF'
export const siteConfig = {
  name: 'Radiant Energy Systems Ltd',
  shortName: 'Radiant',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description:
    'UK-based clean-energy technology and infrastructure development company developing integrated energy solutions, smarter infrastructure and sustainable mobility systems.',
  tagline: 'Clean-energy technology and infrastructure development. Based in the United Kingdom.',
  // ── Placeholders to replace ─────────────────────────────
  address: '[REGISTERED OFFICE ADDRESS]',
  email: '[ENQUIRIES EMAIL]',
  phone: '[TELEPHONE]',
  linkedin: '[LINKEDIN PROFILE]',
  jurisdiction: '[JURISDICTION]',
  companyNumber: '[COMPANY NUMBER]',
  year: 2026,
  disclaimer:
    'Projects and concepts described on this website are under development. Descriptions reflect current intentions and may change as feasibility, design, partnership and funding work progresses. Nothing on this site is an offer of securities or investment advice.',
};

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/solutions', label: 'Our Solutions' },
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
RADIANT_EOF

cat > src/data/solutions.ts <<'RADIANT_EOF'
import type { IconName } from '@/components/icons';

export type LabelTone = 'capability' | 'technology' | 'project' | 'concept';

export const labelDefinitions: { tone: LabelTone; label: string; text: string }[] = [
  { tone: 'capability', label: 'Capability', text: 'What Radiant does itself: engineering, integration design, project development and partnership building.' },
  { tone: 'technology', label: 'Technology focus', text: 'Technologies Radiant works with or is exploring, typically supplied through manufacturing partners.' },
  { tone: 'project', label: 'Project in development', text: 'A named scheme or platform being actively developed, not yet operational.' },
  { tone: 'concept', label: 'Concept in development', text: 'An idea at feasibility or design stage, with technical and commercial detail still being defined.' },
];

export interface Pillar {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  icon: IconName;
  tone: 'technology' | 'capability';
  toneLabel: string;
  homeSummary: string;
  description: string;
  tags: string[];
  connects: string;
  seenIn: string[];
}

export const pillars: Pillar[] = [
  {
    number: '01', slug: 'renewable-energy', title: 'Renewable Energy', shortTitle: 'Renewable Energy', icon: 'sun',
    tone: 'technology', toneLabel: 'Technology focus',
    homeSummary: 'Solar photovoltaic and renewable generation as the starting point for cleaner on-site power.',
    description: 'Clean generation is the foundation of every Radiant concept. Our focus is solar photovoltaic systems, sized and sited to supply the loads around them: buildings, charging equipment and storage.',
    tags: ['Solar photovoltaic systems', 'Solar canopies and carports', 'Renewable energy generation'],
    connects: 'Solar output rarely matches demand hour by hour. Paired with storage and energy management, it becomes a dependable supply for charging and site power.',
    seenIn: ['radiant-parks', 'chargerezq-carport'],
  },
  {
    number: '02', slug: 'storage-and-distributed-power', title: 'Energy Storage and Distributed Power', shortTitle: 'Storage and Distributed Power', icon: 'battery',
    tone: 'technology', toneLabel: 'Technology focus',
    homeSummary: 'Battery energy storage and distributed generation that keep power available when and where it is needed.',
    description: 'Battery energy storage systems hold energy until it is needed, and distributed generation places power close to where it is used. Together they reduce dependence on a single grid connection.',
    tags: ['Battery energy storage systems (BESS)', 'Distributed power generation', 'Mobile and off-grid power'],
    connects: 'Storage lets a site charge vehicles at a higher rate than its generation or grid connection could supply directly, and keeps essential loads running through interruptions.',
    seenIn: ['chargerezq-energyhub', 'chargerezq'],
  },
  {
    number: '03', slug: 'ev-infrastructure', title: 'Electric Vehicle Infrastructure', shortTitle: 'EV Infrastructure', icon: 'charger',
    tone: 'technology', toneLabel: 'Technology focus',
    homeSummary: 'Fixed, mobile and off-grid charging concepts for drivers, fleets and sites the grid does not yet serve well.',
    description: 'Electric mobility depends on charging that is available, reliable and close to where vehicles operate. Radiant is developing concepts for fixed charging sites as well as mobile and off-grid charging for places fixed infrastructure does not reach.',
    tags: ['EV charging infrastructure', 'Mobile and emergency charging', 'Sustainable mobility infrastructure'],
    connects: 'Charging is a large, variable load. Supplied from on-site solar and storage, it can be deployed where grid capacity is limited and run on cleaner energy.',
    seenIn: ['radiant-parks', 'chargerezq', 'chargerezq-carport'],
  },
  {
    number: '04', slug: 'integrated-infrastructure', title: 'Integrated Energy Infrastructure', shortTitle: 'Integrated Infrastructure', icon: 'network',
    tone: 'capability', toneLabel: 'Capability',
    homeSummary: 'Hybrid systems and intelligent energy management that bring generation, storage and demand together.',
    description: "This is where Radiant's own contribution is concentrated: designing how generation, storage, charging and site loads operate as a single hybrid system under intelligent energy management.",
    tags: ['Hybrid energy systems', 'Intelligent energy management', 'System integration and project development'],
    connects: 'Energy management decides, moment by moment, whether power flows from solar, battery or grid, and to which load. It is the layer that turns separate assets into infrastructure.',
    seenIn: ['radiant-parks', 'chargerezq-energyhub'],
  },
];

export const systemFlow = [
  { step: '01 · Generate', title: 'Solar PV and renewables', text: 'Clean power produced on site.' },
  { step: '02 · Store', title: 'Battery energy storage', text: 'Energy held for when demand arrives.' },
  { step: '03 · Manage', title: 'Intelligent energy management', text: 'Sources and loads balanced as one system.' },
  { step: '04 · Deliver', title: 'EV charging and site power', text: 'Electricity for vehicles, buildings and operations.' },
];

export const challenges = [
  { title: 'Power that is constrained or unreliable', text: 'Many sites cannot rely on the grid alone, whether through weak supply, limited connection capacity or the cost of upgrades.' },
  { title: 'EV charging where the grid is not ready', text: 'Electric mobility needs charging in places that conventional grid-tied infrastructure struggles to serve quickly or economically.' },
  { title: 'Technologies deployed in isolation', text: 'Generation, storage and charging are often specified separately. Designed as one system, they can do considerably more.' },
];
RADIANT_EOF

cat > src/data/projects.ts <<'RADIANT_EOF'
export type ProjectStatus = 'project' | 'platform' | 'concept';

export interface ProjectItem {
  title: string;
  text: string;
  accent?: 'leaf' | 'navy';
}

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  family: 'parks' | 'chargerezq';
  status: ProjectStatus;
  statusLabel: string;
  featured?: boolean;
  tagline: string;
  summary: string;
  homeSummary: string;
  applicationsLine: string;
  image?: string;
  imageAlt: string;
  imagePlaceholder: string;
  concept: { heading: string; paragraphs: string[] };
  combines: { eyebrow: string; heading: string; items: ProjectItem[] };
  applications: { heading: string; intro?: string; items: ProjectItem[]; note?: string };
  statusPanel: { statement: string; items: string[]; cta: string };
  related: string[];
}

export const projects: Project[] = [
  {
    slug: 'radiant-parks',
    name: 'Radiant Parks',
    shortName: 'Radiant Parks',
    family: 'parks',
    status: 'project',
    statusLabel: 'Project in development',
    featured: true,
    tagline: 'An integrated EV charging park concept, powered by renewable energy. Solar PV, battery storage, intelligent energy management and charging infrastructure on one site.',
    summary: 'A renewable-energy-powered EV charging park concept combining solar PV, battery storage, intelligent energy management and charging infrastructure. Includes the Radiant Park Odo-Egiri development concept in Epe, Lagos, Nigeria.',
    homeSummary: 'An integrated, renewable-energy-powered EV charging park concept combining solar PV, battery storage, intelligent energy management and charging infrastructure. The first featured development concept is Radiant Park Odo-Egiri in Epe, Lagos, Nigeria.',
    applicationsLine: 'roadside, retail, commercial property, fleet charging, remote infrastructure',
    image: '/images/radiant-parks.svg',
    imageAlt: 'Concept visualisation of a Radiant Park solar-canopied EV charging park',
    imagePlaceholder: 'Radiant Parks concept',
    concept: {
      heading: 'A charging destination that generates its own power.',
      paragraphs: [
        'Public charging is usually limited by the grid connection available at a site. A Radiant Park is designed to ease that constraint by generating solar energy on site, storing it in batteries and managing how it is delivered to vehicles.',
        'The aim is a repeatable model: a park that can be sized to its location and deployed where conventional grid-tied charging is slow, costly or impractical to provide.',
      ],
    },
    combines: {
      eyebrow: 'What it combines',
      heading: 'Four systems, one site.',
      items: [
        { title: 'Solar PV', text: 'Canopy and ground-mounted generation supplying the park with clean energy.' },
        { title: 'Battery storage', text: 'Energy stored for evenings, peak demand and periods of low generation.' },
        { title: 'Intelligent energy management', text: 'Control of how energy moves between solar, storage, grid and chargers.' },
        { title: 'EV charging', text: 'Charging bays for private, commercial and fleet vehicles.' },
      ],
    },
    applications: {
      heading: 'Where a Radiant Park could fit.',
      items: [
        { title: 'Roadside locations.', text: 'Charging on key routes and corridors.' },
        { title: 'Retail.', text: 'Charging that complements shopping and leisure visits.' },
        { title: 'Commercial property.', text: 'Business parks and mixed-use developments.' },
        { title: 'Fleet charging.', text: 'Dedicated or shared hubs for commercial vehicles.' },
        { title: 'Remote infrastructure.', text: 'Sites far from adequate grid capacity.' },
      ],
    },
    statusPanel: {
      statement: 'Radiant Parks is a concept under development, not an operational charging network.',
      items: ['Site-specific system sizing and charger configuration', 'Technology suppliers and delivery partners', 'Funding structure and commercial model', 'Permitting and programme'],
      cta: 'Enquire about Radiant Parks',
    },
    related: ['chargerezq', 'chargerezq-carport', 'chargerezq-energyhub'],
  },
  {
    slug: 'chargerezq',
    name: 'ChargeRezQ',
    shortName: 'ChargeRezQ',
    family: 'chargerezq',
    status: 'platform',
    statusLabel: 'Platform in development',
    tagline: 'A developing mobile and off-grid EV charging platform, intended to bring charge to the vehicle when the vehicle cannot get to a charger.',
    summary: 'A developing mobile and off-grid EV charging platform intended to provide emergency charging and flexible charging infrastructure.',
    homeSummary: 'A mobile and off-grid EV charging platform intended for emergency and flexible charging.',
    applicationsLine: 'roadside assistance, fleets, remote locations, temporary sites',
    image: '/images/chargerezq.svg',
    imageAlt: 'Concept visualisation of a ChargeRezQ containerised mobile charging unit',
    imagePlaceholder: 'ChargeRezQ concept',
    concept: {
      heading: 'Charging that goes where it is needed.',
      paragraphs: [
        'Fixed chargers serve drivers who can reach them. ChargeRezQ is being developed for the situations in between: a vehicle out of range at the roadside, a fleet working away from its depot, a site with no charging at all.',
        'The platform is intended to provide both emergency charging and flexible charging infrastructure that can be deployed, moved and redeployed without a permanent grid connection.',
      ],
    },
    combines: {
      eyebrow: 'What it is intended to do',
      heading: 'Three roles for one platform.',
      items: [
        { title: 'Emergency charging', text: 'Enough charge delivered at the roadside for a stranded vehicle to continue its journey.' },
        { title: 'Flexible infrastructure', text: 'Charging capacity that can be positioned where demand is, then moved as demand changes.' },
        { title: 'Off-grid operation', text: 'Intended to charge vehicles without depending on a grid connection at the point of use.' },
      ],
    },
    applications: {
      heading: 'Who it is being developed for.',
      items: [
        { title: 'Roadside assistance.', text: 'Recovery and breakdown services supporting electric vehicles.' },
        { title: 'Fleets.', text: 'Top-up charging for vehicles operating away from base.' },
        { title: 'Remote locations.', text: 'Charging where no fixed infrastructure exists.' },
        { title: 'Temporary sites.', text: 'Events, construction and short-term operations.' },
      ],
    },
    statusPanel: {
      statement: 'ChargeRezQ is a platform in development and is not yet a commercially available product.',
      items: ['Charging power and energy capacity: [TO BE CONFIRMED]', 'Unit format and vehicle integration: [TO BE CONFIRMED]', 'Technology and manufacturing partners', 'Service and commercial model'],
      cta: 'Enquire about ChargeRezQ',
    },
    related: ['chargerezq-carport', 'chargerezq-energyhub', 'radiant-parks'],
  },
  {
    slug: 'chargerezq-carport',
    name: 'ChargeRezQ Carport',
    shortName: 'Carport',
    family: 'chargerezq',
    status: 'concept',
    statusLabel: 'Concept in development',
    tagline: 'A developing concept that integrates a solar canopy, battery storage and EV charging into a single structure for residential and commercial sites.',
    summary: 'A developing concept integrating solar canopies, battery storage and EV charging in a single structure.',
    homeSummary: 'Solar canopy, battery storage and EV charging integrated for homes and commercial sites.',
    applicationsLine: 'residential, commercial',
    image: '/images/chargerezq-carport.svg',
    imageAlt: 'Concept visualisation of a ChargeRezQ solar carport with two charging bays',
    imagePlaceholder: 'ChargeRezQ Carport concept',
    concept: {
      heading: 'A parking space that powers the car beneath it.',
      paragraphs: [
        'Most parking areas are unused roof space. The ChargeRezQ Carport concept turns a covered bay into a small integrated energy system: solar panels overhead, storage and power electronics in the structure, and chargers at the bay.',
        'Because generation, storage and charging are designed together, the intention is a unit that is simpler to specify and install than three separately procured systems.',
      ],
    },
    combines: {
      eyebrow: 'What it combines',
      heading: 'Three elements in one structure.',
      items: [
        { title: 'Solar canopy', text: 'Photovoltaic panels forming the roof, generating energy while sheltering vehicles.' },
        { title: 'Battery storage', text: 'Integrated storage and inverter, holding solar energy for use when vehicles are charging.' },
        { title: 'EV charging', text: 'Charge points at each bay, supplied from the canopy, the battery or the grid.' },
      ],
    },
    applications: {
      heading: 'From a driveway to a car park.',
      items: [
        { title: 'Residential.', text: 'Homes and residential developments with off-street parking.' },
        { title: 'Workplaces.', text: 'Staff and visitor parking at offices and business parks.' },
        { title: 'Retail and hospitality.', text: 'Customer parking where charging adds to the visit.' },
        { title: 'Fleet depots.', text: 'Covered charging bays for commercial vehicles.' },
      ],
    },
    statusPanel: {
      statement: 'The ChargeRezQ Carport is a concept in development and is not yet available to order.',
      items: ['Bay configurations and structural design', 'Solar, storage and charger ratings: [TO BE CONFIRMED]', 'Component suppliers and manufacturing route', 'Certification and installation approach'],
      cta: 'Enquire about the Carport',
    },
    related: ['chargerezq', 'chargerezq-energyhub', 'radiant-parks'],
  },
  {
    slug: 'chargerezq-energyhub',
    name: 'ChargeRezQ EnergyHub',
    shortName: 'EnergyHub',
    family: 'chargerezq',
    status: 'concept',
    statusLabel: 'Concept in development',
    tagline: 'A developing concept that extends distributed energy generation and storage into integrated electricity and mobility applications.',
    summary: 'A developing concept extending distributed energy generation and storage into integrated electricity and mobility applications.',
    homeSummary: 'Distributed generation and storage extended into combined electricity and mobility applications.',
    applicationsLine: 'integrated electricity and mobility',
    imageAlt: 'ChargeRezQ EnergyHub concept',
    imagePlaceholder: '[CONCEPT VISUALISATION TO BE SUPPLIED: ChargeRezQ EnergyHub]',
    concept: {
      heading: 'One hub for electricity and mobility.',
      paragraphs: [
        'Where power is unreliable or absent, a site often needs electricity for its own operations as much as it needs vehicle charging. The EnergyHub concept addresses both from a single distributed energy system.',
        'It builds on the same foundations as the rest of the ChargeRezQ family, generation and storage under intelligent management, and applies them to a wider set of loads.',
      ],
    },
    combines: {
      eyebrow: 'What it brings together',
      heading: 'Generation and storage, serving two kinds of demand.',
      items: [
        { title: 'Distributed generation', text: 'Power produced at or near the point of use.', accent: 'leaf' },
        { title: 'Energy storage', text: 'Batteries that smooth supply and hold energy in reserve.', accent: 'leaf' },
        { title: 'Electricity supply', text: 'Power for buildings, equipment and local operations.', accent: 'navy' },
        { title: 'Mobility', text: 'Charging for electric vehicles from the same system.', accent: 'navy' },
      ],
    },
    applications: {
      heading: 'Where an EnergyHub could be used.',
      intro: 'Applications are being assessed as the concept develops. Areas of interest include:',
      items: [
        { title: 'Commercial and industrial sites.', text: 'On-site power with charging for vehicles.' },
        { title: 'Communities and public facilities.', text: 'Local energy where grid supply is limited.' },
        { title: 'Remote operations.', text: 'Combined power and mobility away from the grid.' },
      ],
      note: '[CONFIRM PRIORITY APPLICATIONS]',
    },
    statusPanel: {
      statement: 'The EnergyHub is a concept in development and is not a commercially available product.',
      items: ['System architecture and scale', 'Target applications and markets', 'Technology partners', 'Commercial model'],
      cta: 'Enquire about the EnergyHub',
    },
    related: ['chargerezq', 'chargerezq-carport', 'radiant-parks'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProject = projects.find((p) => p.featured)!;
export const secondaryProjects = projects.filter((p) => !p.featured);

export const odoEgiri = {
  badge: 'Featured · Development concept',
  name: 'Radiant Park Odo-Egiri',
  location: 'Epe, Lagos, Nigeria',
  paragraphs: [
    'Radiant Park Odo-Egiri is our featured development concept: a proposed renewable-energy-powered charging park in Epe, Lagos State. It is intended to show how integrated solar, storage and charging can support electric mobility in a market where grid supply is constrained.',
    'The project is in development. Its specification, programme and delivery partners will be confirmed as feasibility and design work progresses.',
  ],
  visualPlaceholder: '[SITE VISUALISATION OR LOCATION MAP TO BE SUPPLIED: Odo-Egiri, Epe]',
  facts: [
    { label: 'Location', value: 'Odo-Egiri, Epe, Lagos' },
    { label: 'Stage', value: '[CURRENT STAGE, e.g. feasibility]' },
    { label: 'Planned capacity', value: '[SOLAR, STORAGE AND CHARGING CAPACITY]' },
    { label: 'Target programme', value: '[TO BE CONFIRMED]' },
  ],
};
RADIANT_EOF

cat > src/data/industries.ts <<'RADIANT_EOF'
export interface Industry {
  title: string;
  text: string;
  relevant: { label: string; href: string }[];
}

const P = {
  parks: { label: 'Radiant Parks', href: '/projects/radiant-parks' },
  rezq: { label: 'ChargeRezQ', href: '/projects/chargerezq' },
  carport: { label: 'Carport', href: '/projects/chargerezq-carport' },
  hub: { label: 'EnergyHub', href: '/projects/chargerezq-energyhub' },
  partnerships: { label: 'Partnerships', href: '/partnerships' },
};

export const industries: Industry[] = [
  { title: 'Commercial and industrial', text: 'Businesses seeking lower-carbon, more dependable power for their sites, and charging for staff, visitors and vehicles.', relevant: [P.carport, P.hub] },
  { title: 'Fleet and mobility operators', text: 'Operators electrifying vehicles who need depot charging, charging on the move and a fallback when a vehicle runs out of range.', relevant: [P.rezq, P.parks] },
  { title: 'Retail and roadside', text: 'Destinations and roadside locations where charging can serve drivers and draw visitors, including sites with limited grid capacity.', relevant: [P.parks, P.carport] },
  { title: 'Commercial property', text: 'Owners and developers adding generation, storage and charging to car parks, business parks and mixed-use schemes.', relevant: [P.carport, P.parks] },
  { title: 'Government and local authorities', text: 'Public bodies planning charging networks, resilient local energy and infrastructure for communities the grid serves poorly.', relevant: [P.parks, P.hub] },
  { title: 'Roadside assistance and recovery', text: 'Services that need to bring charge to a stranded electric vehicle in place of towing it to a charger.', relevant: [P.rezq] },
  { title: 'Remote and temporary sites', text: 'Construction, events and remote operations that need power and charging without a permanent grid connection.', relevant: [P.rezq, P.hub] },
  { title: 'Renewable energy developers', text: 'Developers looking to add storage and mobility applications to generation assets, or to co-develop integrated schemes.', relevant: [P.parks, P.partnerships] },
  { title: 'Residential', text: 'Homes and residential developments combining solar generation, storage and vehicle charging.', relevant: [P.carport] },
];

export const homeIndustries = [
  'Commercial and industrial',
  'Fleet and mobility operators',
  'Retail and roadside',
  'Commercial property',
  'Government and local authorities',
  'Remote and off-grid sites',
];
RADIANT_EOF

cat > src/data/partnerships.ts <<'RADIANT_EOF'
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
RADIANT_EOF

cat > src/data/insights.ts <<'RADIANT_EOF'
export interface Insight {
  category: string;
  title: string;
  summary: string;
  status: 'In preparation';
}

export const insights: Insight[] = [
  { category: 'Integrated infrastructure', title: 'Why solar, storage and charging belong in one design', summary: 'How treating generation, storage and charging as a single system changes what a site can deliver.', status: 'In preparation' },
  { category: 'Electric mobility', title: 'Charging beyond the grid: the case for mobile and off-grid power', summary: 'Where fixed chargers fall short, and what flexible charging needs to do to fill the gap.', status: 'In preparation' },
  { category: 'Emerging markets', title: 'Building EV infrastructure where grid supply is constrained', summary: 'Design considerations for charging in markets where dependable grid power cannot be assumed.', status: 'In preparation' },
  { category: 'Energy storage', title: 'What battery storage actually does for a charging site', summary: 'A plain-language guide to peak shaving, resilience and making the most of on-site solar.', status: 'In preparation' },
  { category: 'Project update', title: 'Radiant Park Odo-Egiri: the concept and the next steps', summary: 'An introduction to our featured development concept in Epe, Lagos. [CONTENT TO BE CONFIRMED]', status: 'In preparation' },
  { category: 'Fleets', title: 'Planning charging for an electrifying fleet', summary: 'Depot, destination and emergency charging, and how they fit into one operating plan.', status: 'In preparation' },
];
RADIANT_EOF

# ─────────────────────────────────────────── components
cat > src/components/icons.tsx <<'RADIANT_EOF'
import type { SVGProps } from 'react';

export type IconName = 'sun' | 'battery' | 'charger' | 'network';

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="7" y="4" width="10" height="17" rx="2" />
          <path d="M10 2h4M13 9l-2.5 4H13l-1.5 4" />
        </svg>
      );
    case 'charger':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="4" y="3" width="11" height="18" rx="2" />
          <rect x="7" y="6" width="5" height="4" rx="0.8" />
          <path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0v-5" />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><circle cx="12" cy="12" r="2.5" />
          <path d="M6.5 6.5l3.7 3.7M17.5 6.5l-3.7 3.7M6.5 17.5l3.7-3.7M17.5 17.5l-3.7-3.7" />
        </svg>
      );
  }
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <svg viewBox="0 0 40 40" width={36} height={36} aria-hidden="true">
        <path d="M20 4a16 16 0 1 0 16 16" fill="none" stroke="#2F9E3F" strokeWidth="3" strokeLinecap="round" />
        <path d="M30 7c-7 1-11 6-11 13 4-1 8-5 11-13z" fill="#2F9E3F" />
        <path d="M22 13l-6 11h5l-2 7 7-12h-5z" fill="#9BE23A" />
      </svg>
      <span className="font-display text-[11px] font-bold leading-[1.1] text-navy">
        Radiant<br />Energy<br />Systems
      </span>
    </span>
  );
}
RADIANT_EOF

cat > src/components/ui/Container.tsx <<'RADIANT_EOF'
import { cn } from '@/lib/cn';
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>;
}
RADIANT_EOF

cat > src/components/ui/Section.tsx <<'RADIANT_EOF'
import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'white' | 'mist' | 'navy' | 'lime';
const tones: Record<Tone, string> = {
  white: 'bg-white',
  mist: 'bg-mist',
  navy: 'bg-navy text-slate-200',
  lime: 'bg-lime-100',
};

export function Section({ tone = 'white', id, className, children }: { tone?: Tone; id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn(tones[tone], 'py-16 md:py-20', className)}>
      <Container>{children}</Container>
    </section>
  );
}
RADIANT_EOF

cat > src/components/ui/SectionHeading.tsx <<'RADIANT_EOF'
import { cn } from '@/lib/cn';
import { ArrowLink } from './ArrowLink';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  action?: { label: string; href: string };
  light?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, action, light, className }: Props) {
  return (
    <div className={cn('mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
        <h2 className={cn('mt-3 text-3xl font-bold leading-tight sm:text-4xl', light && 'text-white')}>{title}</h2>
        {intro && <p className={cn('mt-4 text-base', light ? 'text-slate-300' : 'text-slate-600')}>{intro}</p>}
      </div>
      {action && <ArrowLink href={action.href} light={light} className="shrink-0">{action.label}</ArrowLink>}
    </div>
  );
}
RADIANT_EOF

cat > src/components/ui/Button.tsx <<'RADIANT_EOF'
import Link from 'next/link';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'accent' | 'outlineLight' | 'outlineDark';
const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-700',
  accent: 'bg-lime text-navy hover:bg-lime-400',
  outlineLight: 'border border-white/40 text-white hover:bg-white/10',
  outlineDark: 'border border-navy/30 text-navy hover:bg-navy/5',
};

type Props = { href?: string; variant?: Variant; className?: string; children: React.ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ href, variant = 'primary', className, children, ...rest }: Props) {
  const cls = cn('inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-60', variants[variant], className);
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
RADIANT_EOF

cat > src/components/ui/Badge.tsx <<'RADIANT_EOF'
import { cn } from '@/lib/cn';

export type BadgeTone = 'capability' | 'technology' | 'project' | 'platform' | 'concept' | 'neutral';
const tones: Record<BadgeTone, string> = {
  capability: 'bg-navy text-white',
  technology: 'bg-leaf-100 text-leaf',
  project: 'bg-lime text-navy',
  platform: 'bg-sky-100 text-navy',
  concept: 'bg-sky-100 text-navy',
  neutral: 'bg-slate-100 text-slate-700',
};

export function Badge({ tone = 'neutral', className, children }: { tone?: BadgeTone; className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', tones[tone], className)}>{children}</span>;
}
RADIANT_EOF

cat > src/components/ui/ArrowLink.tsx <<'RADIANT_EOF'
import Link from 'next/link';
import { cn } from '@/lib/cn';

export function ArrowLink({ href, children, light, className }: { href: string; children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <Link href={href} className={cn('inline-flex items-center gap-1 text-sm font-semibold hover:underline', light ? 'text-lime' : 'text-link', className)}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}
RADIANT_EOF

cat > src/components/ui/Placeholder.tsx <<'RADIANT_EOF'
import { cn } from '@/lib/cn';

export function Placeholder({ label, className, light }: { label: string; className?: string; light?: boolean }) {
  return (
    <div className={cn('flex items-center justify-center rounded-md border border-dashed p-6 text-center text-sm', light ? 'border-white/30 text-slate-300' : 'border-slate-300 bg-mist text-slate-500', className)}>
      {label}
    </div>
  );
}
RADIANT_EOF

cat > src/components/ui/Figure.tsx <<'RADIANT_EOF'
import Image from 'next/image';
import { cn } from '@/lib/cn';
import { Placeholder } from './Placeholder';

interface Props {
  src?: string;
  alt: string;
  placeholder: string;
  caption?: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
}

export function Figure({ src, alt, placeholder, caption, className, aspect = 'aspect-[4/3]', priority }: Props) {
  return (
    <figure className={className}>
      {src ? (
        <div className={cn('relative overflow-hidden rounded-md', aspect)}>
          <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      ) : (
        <Placeholder label={placeholder} className={cn(aspect)} />
      )}
      {caption && <figcaption className="mt-2 text-xs text-slate-500">{caption}</figcaption>}
    </figure>
  );
}
RADIANT_EOF

cat > src/components/layout/Header.tsx <<'RADIANT_EOF'
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { mainNav } from '@/data/site';
import { Logo } from '@/components/icons';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Radiant Energy Systems home"><Logo /></Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative py-1 text-sm font-medium text-slate-700 transition-colors hover:text-navy',
                isActive(item.href) && 'text-navy after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-leaf',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact" className="px-4 py-2">Contact</Button>
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col py-3">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className={cn('py-3 text-base font-medium text-slate-700', isActive(item.href) && 'text-leaf')}>
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2">Contact</Button>
          </Container>
        </div>
      )}
    </header>
  );
}
RADIANT_EOF

cat > src/components/layout/Footer.tsx <<'RADIANT_EOF'
import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';
import { Container } from '@/components/ui/Container';

const company = [
  { href: '/about', label: 'About Us' },
  { href: '/solutions', label: 'Our Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/insights', label: 'Insights' },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">{siteConfig.name}</p>
            <p className="mt-3 text-sm leading-relaxed">{siteConfig.tagline}</p>
          </div>
          <FooterCol title="Company" links={company} />
          <FooterCol title="Projects in development" links={projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.name }))} />
          <div>
            <p className="eyebrow-light">Contact</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{siteConfig.address}</li>
              <li>{siteConfig.email}</li>
              <li>{siteConfig.phone}</li>
            </ul>
            <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-white hover:underline">Enquiry form →</Link>
          </div>
        </div>

        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-slate-400">{siteConfig.disclaimer}</p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.year} {siteConfig.name}. Registered in {siteConfig.jurisdiction}, company number {siteConfig.companyNumber}.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="underline hover:text-white">Privacy policy</Link>
            <Link href="/cookies" className="underline hover:text-white">Cookies</Link>
            <Link href="/terms" className="underline hover:text-white">Terms of use</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow-light">{title}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
RADIANT_EOF

cat > src/components/sections/PageHero.tsx <<'RADIANT_EOF'
import { Container } from '@/components/ui/Container';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  top?: React.ReactNode;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, intro, top, badge, children }: Props) {
  return (
    <section className="bg-navy text-white">
      <Container className="py-16 md:py-20">
        {top && <div className="mb-6 text-sm text-slate-300">{top}</div>}
        {badge && <div className="mb-4">{badge}</div>}
        {eyebrow && <p className="eyebrow-light">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-slate-200">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
RADIANT_EOF

cat > src/components/sections/CtaBand.tsx <<'RADIANT_EOF'
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CtaBand() {
  return (
    <section className="bg-lime-100">
      <Container className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Talk to Radiant about investment, technology or projects.</h2>
          <p className="mt-3 text-slate-600">Tell us who you are and what you have in mind. Enquiries are routed to the right conversation from the first message.</p>
        </div>
        <Button href="/contact" className="shrink-0">Start a conversation</Button>
      </Container>
    </section>
  );
}
RADIANT_EOF

cat > src/components/sections/RelatedConcepts.tsx <<'RADIANT_EOF'
import { Container } from '@/components/ui/Container';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { getProject } from '@/data/projects';

export function RelatedConcepts({ slugs }: { slugs: string[] }) {
  return (
    <section className="border-t border-slate-200 bg-white">
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-8">
        <span className="eyebrow !text-slate-500">Related concepts</span>
        {slugs.map((s) => {
          const p = getProject(s);
          return p ? <ArrowLink key={s} href={`/projects/${s}`}>{p.name}</ArrowLink> : null;
        })}
      </Container>
    </section>
  );
}
RADIANT_EOF

cat > src/components/sections/StatusPanel.tsx <<'RADIANT_EOF'
import { Button } from '@/components/ui/Button';

export function StatusPanel({ statement, items, cta, href }: { statement: string; items: string[]; cta: string; href: string }) {
  return (
    <aside className="rounded-md border border-slate-200 bg-mist p-7">
      <h3 className="text-xl font-bold">Status and what is still being defined</h3>
      <p className="mt-3 text-sm text-slate-600">{statement}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <Button href={href} className="mt-6">{cta}</Button>
    </aside>
  );
}
RADIANT_EOF

cat > src/components/sections/ApplicationsList.tsx <<'RADIANT_EOF'
import type { ProjectItem } from '@/data/projects';

export function ApplicationsList({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((a) => (
        <li key={a.title} className="py-4 text-sm text-slate-700">
          <span className="font-semibold text-navy">{a.title}</span> {a.text}
        </li>
      ))}
    </ul>
  );
}
RADIANT_EOF

cat > src/components/projects/ProjectsGrid.tsx <<'RADIANT_EOF'
'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { Project } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Figure } from '@/components/ui/Figure';

type Filter = 'all' | 'parks' | 'chargerezq';
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'parks', label: 'Radiant Parks' },
  { value: 'chargerezq', label: 'ChargeRezQ family' },
];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = projects.filter((p) => filter === 'all' || p.family === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn('rounded-full border px-4 py-2 text-sm font-semibold transition-colors', filter === f.value ? 'border-navy bg-navy text-white' : 'border-slate-300 text-navy hover:bg-mist')}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visible.map((p) => (
          <article key={p.slug} className="grid overflow-hidden rounded-md border border-slate-200 bg-white lg:grid-cols-2">
            <Figure src={p.image} alt={p.imageAlt} placeholder={`[VISUALISATION TO BE SUPPLIED: ${p.imagePlaceholder}]`} aspect="aspect-[4/3] lg:aspect-auto lg:h-full" className="lg:h-full [&>div]:rounded-none [&>div]:lg:h-full" />
            <div className="flex flex-col justify-center p-8">
              <Badge tone={p.status} className="w-fit">{p.featured ? 'Featured · ' : ''}{p.statusLabel}</Badge>
              <h2 className="mt-4 text-2xl font-bold">{p.name}</h2>
              <p className="mt-3 text-sm text-slate-600">{p.summary}</p>
              <p className="mt-3 text-xs text-slate-500">Applications: {p.applicationsLine}</p>
              <Button href={`/projects/${p.slug}`} className="mt-6 w-fit">View {p.name}</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
RADIANT_EOF

cat > src/components/forms/EnquiryForm.tsx <<'RADIANT_EOF'
'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { enquiryTypes } from '@/data/site';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const input = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy';
const label = 'block text-sm font-semibold text-navy';

export function EnquiryForm() {
  const params = useSearchParams();
  const preset = params.get('type') ?? '';
  const project = params.get('project') ?? '';
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-md border border-leaf/30 bg-leaf-100 p-6">
        <h3 className="text-lg font-bold">Thank you — your enquiry has been received.</h3>
        <p className="mt-2 text-sm text-slate-700">We will route it to the right conversation and come back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" name="project" value={project} />

      <div>
        <label htmlFor="type" className={label}>Enquiry type</label>
        <select id="type" name="type" required defaultValue={preset} className={input}>
          <option value="" disabled>Select an enquiry type</option>
          {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className={label}>Full name</label><input id="name" name="name" required autoComplete="name" className={input} /></div>
        <div><label htmlFor="organisation" className={label}>Organisation</label><input id="organisation" name="organisation" required autoComplete="organization" className={input} /></div>
        <div><label htmlFor="email" className={label}>Work email</label><input id="email" name="email" type="email" required autoComplete="email" className={input} /></div>
        <div><label htmlFor="country" className={label}>Country (optional)</label><input id="country" name="country" autoComplete="country-name" className={input} /></div>
      </div>

      <div>
        <label htmlFor="message" className={label}>How can we help?</label>
        <textarea id="message" name="message" required rows={6} className={input} />
      </div>

      {/* Honeypot – hidden from users, filled by bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 rounded border-slate-300 text-navy focus:ring-navy" />
        <span>I agree to Radiant Energy Systems Ltd using these details to respond to my enquiry, as described in the <Link href="/privacy" className="underline">privacy policy</Link>.</span>
      </label>

      {status === 'error' && <p className="text-sm text-red-600">Something went wrong sending your enquiry. Please try again or email us directly.</p>}

      <Button type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : 'Send enquiry'}</Button>
    </form>
  );
}
RADIANT_EOF

# ─────────────────────────────────────────── app
cat > src/app/globals.css <<'RADIANT_EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply bg-white text-slate-700 antialiased; }
  h1, h2, h3, h4 { @apply font-display font-bold tracking-tight text-navy; }
}

@layer components {
  .eyebrow { @apply text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf; }
  .eyebrow-light { @apply text-[11px] font-semibold uppercase tracking-[0.18em] text-lime; }
  .card { @apply rounded-md border border-slate-200 bg-white p-6; }
  .pillar-card { @apply rounded-b-md border-t-[3px] border-leaf bg-mist p-6; }
  .tag { @apply inline-block rounded-md bg-mist px-3 py-1.5 text-xs font-medium text-navy; }
}
RADIANT_EOF

cat > src/app/layout.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CtaBand } from '@/components/sections/CtaBand';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — Powering a More Sustainable Future`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { type: 'website', siteName: siteConfig.name, title: siteConfig.name, description: siteConfig.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <CtaBand />
        <Footer />
      </body>
    </html>
  );
}
RADIANT_EOF

cat > src/app/page.tsx <<'RADIANT_EOF'
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Figure } from '@/components/ui/Figure';
import { Icon } from '@/components/icons';
import { pillars, systemFlow, challenges } from '@/data/solutions';
import { featuredProject, secondaryProjects } from '@/data/projects';
import { homeIndustries } from '@/data/industries';
import { homePathways } from '@/data/partnerships';
import { insights } from '@/data/insights';

const facts = [
  { label: 'Based in', value: 'United Kingdom' },
  { label: 'Market interests', value: 'UK, Nigeria, China and wider international markets' },
  { label: 'Focus', value: 'Energy, storage and mobility, integrated' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white">
        <Container className="py-20 md:py-28">
          <p className="eyebrow-light">Clean-energy technology and infrastructure development</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:text-6xl">Powering a More Sustainable Future.</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-200">Developing integrated energy solutions, smarter infrastructure and sustainable mobility systems for a changing world.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects" variant="accent">Explore our projects</Button>
            <Button href="/partnerships" variant="outlineLight">Partner with Radiant</Button>
          </div>
        </Container>
        <div className="relative h-56 w-full overflow-hidden bg-navy-700 sm:h-72 md:h-96">
          <Image src="/images/home-hero.svg" alt="Solar array, battery storage container and EV charger at sunset" fill priority sizes="100vw" className="object-cover" />
          <svg className="absolute inset-x-0 top-0 h-20 w-full md:h-32" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="wave" x1="0" x2="1"><stop offset="0" stopColor="#9BE23A" /><stop offset="1" stopColor="#2F9E3F" /></linearGradient></defs>
            <path d="M0 0h1440v20c-260 70-520 90-800 60S260 40 0 110z" fill="url(#wave)" opacity=".9" />
          </svg>
          <svg className="absolute inset-x-0 bottom-0 h-16 w-full md:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100V60c300-60 600-40 900 0s400 30 540 0v40z" fill="#2F9E3F" opacity=".85" />
          </svg>
        </div>
      </section>

      {/* Facts */}
      <section className="border-b border-slate-200 bg-mist">
        <Container className="grid gap-6 py-8 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label}>
              <p className="eyebrow !text-slate-500">{f.label}</p>
              <p className="mt-1 font-semibold text-navy">{f.value}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Who we are */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">An integrated approach to energy and mobility infrastructure.</h2>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Radiant Energy Systems Ltd is a UK-based clean-energy technology and infrastructure development company. We identify energy and mobility challenges and develop practical, scalable solutions through engineering, technology partnerships, project development and commercial collaboration.</p>
            <p>Our work spans renewable generation, battery energy storage, electric vehicle charging and intelligent energy management, with a particular interest in how these technologies perform when they are designed to work together.</p>
            <ArrowLink href="/about">About Radiant</ArrowLink>
          </div>
        </div>
      </Section>

      {/* Challenges */}
      <Section tone="mist">
        <SectionHeading eyebrow="The challenges we work on" title="Clean technology exists. Joining it up is the hard part." />
        <div className="grid gap-5 md:grid-cols-3">
          {challenges.map((c) => (
            <div key={c.title} className="card">
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pillars */}
      <Section>
        <SectionHeading eyebrow="What we do" title="Four pillars, one integrated system." action={{ label: 'All solutions', href: '/solutions' }} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <Link key={p.slug} href={`/solutions#${p.slug}`} className="pillar-card transition-colors hover:bg-mist-200">
              <Icon name={p.icon} className="text-leaf" />
              <h3 className="mt-4 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.homeSummary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* How it fits */}
      <Section tone="navy">
        <SectionHeading light eyebrow="How it fits together" title="Generate, store, manage, deliver." intro="The same building blocks underpin each of our developing projects. What changes is the scale and the application." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {systemFlow.map((s) => (
            <div key={s.step} className="rounded-md border border-white/15 p-6">
              <p className="text-xs font-semibold text-lime">{s.step}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section>
        <SectionHeading eyebrow="Projects and concepts in development" title="Where the thinking becomes infrastructure." intro="Each of the following is under development. None is presented as a commercially operational product, and every page states what is still being defined." />
        <div className="grid overflow-hidden rounded-md bg-navy text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <Badge tone="project" className="w-fit">Featured · {featuredProject.statusLabel}</Badge>
            <h3 className="mt-4 text-3xl font-bold text-white">{featuredProject.name}</h3>
            <p className="mt-3 text-slate-200">{featuredProject.homeSummary}</p>
            <ArrowLink href={`/projects/${featuredProject.slug}`} light className="mt-5">View {featuredProject.name}</ArrowLink>
          </div>
          <Figure src={featuredProject.image} alt={featuredProject.imageAlt} placeholder={featuredProject.imagePlaceholder} className="p-4 lg:p-6" aspect="aspect-[4/3]" />
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {secondaryProjects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-md border border-slate-200 bg-white transition-shadow hover:shadow-md">
              <Figure src={p.image} alt={p.imageAlt} placeholder={`[VISUALISATION TO BE SUPPLIED: ${p.imagePlaceholder}]`} aspect="aspect-[16/10]" className="[&>div]:rounded-none [&>div]:rounded-t-md" />
              <div className="p-6">
                <Badge tone={p.status}>{p.statusLabel}</Badge>
                <h3 className="mt-3 text-lg font-bold group-hover:text-link">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.homeSummary}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Built for the organisations that power, move and host.</h2>
            <p className="mt-4 text-slate-600">Our concepts are being shaped around the needs of the sectors most affected by the shift to cleaner energy and electric mobility.</p>
            <ArrowLink href="/industries" className="mt-5">See industries</ArrowLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {homeIndustries.map((i) => (
              <Link key={i} href="/industries" className="card py-5 text-sm font-semibold text-navy hover:border-navy/40">{i}</Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Partnerships */}
      <Section>
        <SectionHeading eyebrow="Partnerships" title="Infrastructure is built in partnership." intro="Radiant is seeking organisations that can help take its projects from concept to delivery. Choose the pathway that fits you." />
        <div className="grid gap-8 border-y border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {homePathways.map((p) => (
            <Link key={p.href} href={p.href} className="group">
              <h3 className="text-base font-bold group-hover:text-link">{p.title} <span aria-hidden="true">→</span></h3>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section tone="navy">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow-light">Our vision</p>
          <p className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">To help accelerate the transition towards a cleaner, more resilient and accessible energy future through innovative technology and integrated infrastructure.</p>
        </div>
      </Section>

      {/* Insights */}
      <Section>
        <SectionHeading eyebrow="Insights" title="Perspectives on energy and mobility." action={{ label: 'All insights', href: '/insights' }} />
        <div className="grid gap-5 md:grid-cols-3">
          {insights.slice(0, 3).map((i) => (
            <Link key={i.title} href="/insights" className="card hover:border-navy/40">
              <p className="text-xs text-slate-500">{i.category} · {i.status}</p>
              <h3 className="mt-3 text-lg font-bold leading-snug">{i.title}</h3>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/about/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = { title: 'About Us', description: 'Radiant Energy Systems Ltd develops technology and infrastructure concepts that bring renewable generation, energy storage and electric mobility together.' };

const visionPillars = [
  { title: 'Cleaner', text: 'Renewable generation at the centre of every concept, reducing reliance on fossil-fuelled power.' },
  { title: 'More resilient', text: 'Storage and intelligent management so that supply holds up when the grid is constrained or absent.' },
  { title: 'More accessible', text: 'Solutions designed to scale into markets and locations that conventional infrastructure underserves.' },
];

const howWeWork = [
  { n: '01', title: 'Engineering', text: 'We define the system: what generates, what stores, what controls and what the site actually needs.' },
  { n: '02', title: 'Technology partnerships', text: 'We work with manufacturers and suppliers to select and integrate the right technologies for each application.' },
  { n: '03', title: 'Project development', text: 'We take concepts through feasibility and design towards sites, permissions and a deliverable scheme.' },
  { n: '04', title: 'Commercial collaboration', text: 'We bring together investors, delivery partners and customers around a shared commercial case.' },
];

const markets = [
  { title: 'United Kingdom', text: "Radiant's home base and the centre of its engineering and commercial activity." },
  { title: 'Nigeria', text: 'Location of the Radiant Park Odo-Egiri development concept in Epe, Lagos.' },
  { title: 'China', text: 'A market of interest for technology and commercial relationships. [CONFIRM SCOPE OF ACTIVITY]' },
  { title: 'Wider international', text: 'Open to distributors and strategic partners in other markets where the same challenges apply.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A clean-energy company built around integration." intro="Radiant Energy Systems Ltd develops technology and infrastructure concepts that bring renewable generation, energy storage and electric mobility together." />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">The company</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Practical answers to energy and mobility problems.</h2>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Radiant is a UK-based clean-energy technology and infrastructure development company. We focus on integrated solutions across renewable generation, solar photovoltaics, battery energy storage, electric vehicle charging, distributed power, hybrid energy systems, intelligent energy management and sustainable mobility infrastructure.</p>
            <p>We start with a problem: a site without dependable power, a fleet without charging, a community the grid reaches poorly. We then develop a practical, scalable response through engineering, technology partnerships, project development and commercial collaboration.</p>
            <p>Our geographical interests include the United Kingdom, Nigeria, China and wider international markets.</p>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <p className="eyebrow">Our vision</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl">To help accelerate the transition towards a cleaner, more resilient and accessible energy future through innovative technology and integrated infrastructure.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visionPillars.map((v) => (
            <div key={v.title} className="card">
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="From challenge to deliverable concept." />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howWeWork.map((s) => (
            <div key={s.n} className="border-t-[3px] border-leaf pt-5">
              <p className="text-xs font-semibold text-slate-500">{s.n}</p>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-md bg-mist p-7">
          <h3 className="text-lg font-bold">Where we are today</h3>
          <p className="mt-2 text-sm text-slate-600">Radiant&apos;s projects are at concept, feasibility and development stages. We are building the technology, delivery and funding relationships needed to take them forward, and we describe each project&apos;s status plainly on its own page.</p>
        </div>
      </Section>

      <Section tone="mist">
        <p className="eyebrow">Leadership</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16">
          <Placeholder label="[PORTRAIT TO BE SUPPLIED: Emmanuel Jack]" className="aspect-[4/5]" />
          <div>
            <h2 className="text-3xl font-bold">Emmanuel Jack</h2>
            <p className="mt-1 text-sm font-semibold text-leaf">Founder and Chief Executive Officer</p>
            <div className="mt-5 space-y-4 text-slate-600">
              <p>Emmanuel brings together engineering expertise, commercial strategy and clean-energy innovation leadership. His background spans conventional power systems, renewable energy technologies, hydrogen and electrification.</p>
              <p>He has led complex engineering and product development initiatives with global organisations including Bosch UK and Cummins, managing cross-functional teams, stakeholder partnerships and the introduction of next-generation energy solutions. His experience covers diesel and gas power generation, EV charging infrastructure, battery storage, hydrogen systems and low-carbon mobility.</p>
              <p>At Radiant, Emmanuel is leading the development of scalable energy solutions designed to widen access to reliable, affordable and sustainable power infrastructure, particularly in underserved markets.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Markets" title="UK-based, internationally focused." />
        <div className="grid gap-8 border-y border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((m) => (
            <div key={m.title}>
              <h3 className="text-lg font-bold">{m.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/solutions/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labelDefinitions, pillars } from '@/data/solutions';
import { getProject } from '@/data/projects';

export const metadata: Metadata = { title: 'Our Solutions', description: 'Four technology areas, designed to work as one: renewable energy, storage and distributed power, EV infrastructure and integrated energy infrastructure.' };

const sources = [
  { label: 'Source', title: 'Solar PV generation' },
  { label: 'Source and sink', title: 'Battery energy storage' },
  { label: 'Where available', title: 'Grid or distributed generation', dashed: true },
];
const loads = [
  { label: 'Load', title: 'EV charging' },
  { label: 'Load', title: 'Buildings and site operations' },
  { label: 'Load', title: 'Mobile and remote power' },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Our solutions" title="Four technology areas, designed to work as one." intro="Radiant organises its work around four pillars. Each is valuable alone. The greater value comes from combining them into integrated energy and mobility infrastructure.">
        <div className="mt-8 flex flex-wrap gap-2">
          {pillars.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/40 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">{p.shortTitle}</a>
          ))}
        </div>
      </PageHero>

      <Section tone="mist">
        <h2 className="text-2xl font-bold">How we describe our work</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">Radiant is a developing business. So that partners and investors can judge maturity accurately, every item on this site carries one of four labels.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {labelDefinitions.map((l) => (
            <div key={l.tone} className="card">
              <Badge tone={l.tone}>{l.label}</Badge>
              <p className="mt-3 text-sm text-slate-600">{l.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">Radiant does not currently present any item on this site as a commercially operational offering.</p>
      </Section>

      {pillars.map((p, i) => (
        <Section key={p.slug} id={p.slug} tone={i % 2 === 0 ? 'white' : 'mist'} className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-leaf">Pillar {p.number}</p>
              <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{p.title}</h2>
              <Badge tone={p.tone} className="mt-4">{p.toneLabel}</Badge>
            </div>
            <div>
              <p className="text-slate-600">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className={cn('tag', i % 2 !== 0 && 'bg-white')}>{t}</span>)}
              </div>
              <div className="mt-6 border-l-[3px] border-leaf pl-4 text-sm text-slate-600">
                <span className="font-semibold text-navy">How it connects.</span> {p.connects}
              </div>
              <p className="mt-5 text-sm text-slate-600">
                Seen in:{' '}
                {p.seenIn.map((slug, idx) => {
                  const proj = getProject(slug);
                  return proj ? (
                    <span key={slug}>
                      {idx > 0 && ' · '}
                      <Link href={`/projects/${slug}`} className="font-medium text-link underline">{proj.name}</Link>
                    </span>
                  ) : null;
                })}
              </p>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="navy">
        <SectionHeading light eyebrow="The integrated system" title="One architecture, many applications." intro="A simplified view of how the pillars combine. Individual projects vary in scale and configuration." />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4">
            {sources.map((s) => (
              <div key={s.title} className={cn('rounded-md border p-5', s.dashed ? 'border-dashed border-white/40' : 'border-white/15')}>
                <p className="eyebrow-light">{s.label}</p>
                <p className="mt-1 font-semibold text-white">{s.title}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center rounded-md bg-lime p-7 text-navy">
            <p className="eyebrow !text-navy/70">Control layer</p>
            <p className="mt-2 font-display text-2xl font-bold">Intelligent energy management</p>
            <p className="mt-3 text-sm">Balances every source against every load, prioritising clean energy and availability.</p>
          </div>
          <div className="grid gap-4">
            {loads.map((l) => (
              <div key={l.title} className="rounded-md border border-white/15 p-5">
                <p className="eyebrow-light">{l.label}</p>
                <p className="mt-1 font-semibold text-white">{l.title}</p>
              </div>
            ))}
          </div>
        </div>
        <Button href="/projects" variant="outlineLight" className="mt-8">See how this applies in our projects</Button>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/projects/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { ProjectsGrid } from '@/components/projects/ProjectsGrid';
import { projects } from '@/data/projects';

export const metadata: Metadata = { title: 'Our Projects', description: 'Projects and concepts in development: Radiant Parks and the ChargeRezQ family.' };

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Our projects" title="Projects and concepts in development." intro="Radiant's portfolio applies one integrated architecture at different scales, from a single carport to a full charging park. Everything shown here is under development and none is yet commercially operational." />
      <Section>
        <ProjectsGrid projects={projects} />
        <div className="mt-8 flex flex-col gap-4 rounded-md bg-mist p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold">Have a site or application in mind?</h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">We welcome conversations with site owners, fleet operators and public bodies about where these concepts could apply.</p>
          </div>
          <ArrowLink href="/contact?type=project" className="shrink-0">Discuss a project opportunity</ArrowLink>
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > "src/app/projects/[slug]/page.tsx" <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/cn';
import { projects, getProject, odoEgiri } from '@/data/projects';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Figure } from '@/components/ui/Figure';
import { Placeholder } from '@/components/ui/Placeholder';
import { StatusPanel } from '@/components/sections/StatusPanel';
import { ApplicationsList } from '@/components/sections/ApplicationsList';
import { RelatedConcepts } from '@/components/sections/RelatedConcepts';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = getProject(params.slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default function ProjectPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const isParks = project.slug === 'radiant-parks';
  const isRezQ = project.slug === 'chargerezq';
  const imageFirst = project.slug === 'chargerezq-carport';
  const cols = project.combines.items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <PageHero
        top={<Link href="/projects" className="hover:text-white">← Our Projects</Link>}
        badge={<Badge tone={project.status}>{project.statusLabel}</Badge>}
        title={project.name}
        intro={project.tagline}
      />

      {/* Concept */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={cn(imageFirst && 'lg:order-2')}>
            {isRezQ && (
              <span className="mb-5 inline-block rounded bg-red-600 px-3 py-1 font-display text-lg font-extrabold text-white">
                ChargeRezQ<span className="ml-0.5 text-yellow-300">⚡</span>
              </span>
            )}
            <p className="eyebrow">The concept</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{project.concept.heading}</h2>
            <div className="mt-5 space-y-4 text-slate-600">
              {project.concept.paragraphs.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <Figure
            src={project.image}
            alt={project.imageAlt}
            placeholder={project.imagePlaceholder}
            caption={project.image ? 'Concept visualisation. Final design may differ.' : undefined}
            className={cn(imageFirst && 'lg:order-1')}
          />
        </div>
      </Section>

      {/* Combines */}
      <Section tone="mist">
        <SectionHeading eyebrow={project.combines.eyebrow} title={project.combines.heading} />
        <div className={cn('grid gap-5', cols)}>
          {project.combines.items.map((item) => (
            <div key={item.title} className={cn('rounded-b-md border-t-[3px] bg-white p-6', item.accent === 'navy' ? 'border-navy' : 'border-leaf')}>
              <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Radiant Park Odo-Egiri */}
      {isParks && (
        <Section tone="navy" className="!bg-navy-700">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Badge tone="project">{odoEgiri.badge}</Badge>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{odoEgiri.name}</h2>
              <p className="mt-2 text-sm font-semibold text-lime">{odoEgiri.location}</p>
              <div className="mt-5 space-y-4 text-slate-200">
                {odoEgiri.paragraphs.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
            <Placeholder light label={odoEgiri.visualPlaceholder} className="min-h-[280px]" />
          </div>
          <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {odoEgiri.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow !text-slate-300">{f.label}</dt>
                <dd className="mt-1 font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* Applications + status */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-16">
          <div>
            <p className="eyebrow">Potential applications</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{project.applications.heading}</h2>
            {project.applications.intro && <p className="mt-4 text-sm text-slate-600">{project.applications.intro}</p>}
            <div className="mt-6"><ApplicationsList items={project.applications.items} /></div>
            {project.applications.note && <p className="mt-4 text-sm text-slate-500">{project.applications.note}</p>}
          </div>
          <StatusPanel {...project.statusPanel} href={`/contact?type=project&project=${project.slug}`} />
        </div>
      </Section>

      {/* ChargeRezQ family */}
      {isRezQ && (
        <Section tone="navy">
          <SectionHeading light eyebrow="The ChargeRezQ family" title="One name, extending from mobile to fixed." intro="Two further concepts carry the ChargeRezQ approach into permanent installations." />
          <div className="grid gap-5 md:grid-cols-2">
            {['chargerezq-carport', 'chargerezq-energyhub'].map((s) => {
              const p = getProject(s)!;
              return (
                <Link key={s} href={`/projects/${s}`} className="rounded-md border border-white/15 p-6 transition-colors hover:bg-white/5">
                  <h3 className="text-lg font-bold text-white">{p.name} <span aria-hidden="true">→</span></h3>
                  <p className="mt-2 text-sm text-slate-300">{p.homeSummary}</p>
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      <RelatedConcepts slugs={project.related} />
    </>
  );
}
RADIANT_EOF

cat > src/app/industries/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { industries } from '@/data/industries';

export const metadata: Metadata = { title: 'Industries', description: 'Energy and mobility infrastructure for the sectors that need it most.' };

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Energy and mobility infrastructure for the sectors that need it most." intro="Radiant's concepts are being developed with specific operating environments in mind. Find your sector to see which are most relevant." />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i.title} className="card flex flex-col">
              <h2 className="text-xl font-bold leading-snug">{i.title}</h2>
              <p className="mt-3 flex-1 text-sm text-slate-600">{i.text}</p>
              <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Most relevant:{' '}
                {i.relevant.map((r, idx) => (
                  <span key={r.href}>
                    {idx > 0 && ' · '}
                    <Link href={r.href} className="font-medium text-link underline">{r.label}</Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Working with us at this stage</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Early engagement shapes better infrastructure.</h2>
          </div>
          <div>
            <p className="text-slate-600">Because our projects are in development, organisations that engage now can influence how they are specified. We are particularly interested in hearing from potential site hosts, pilot partners and operators with a defined charging or power requirement.</p>
            <ArrowLink href="/contact?type=project" className="mt-5">Tell us about your requirement</ArrowLink>
          </div>
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/partnerships/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { pathways, engagementSteps } from '@/data/partnerships';

export const metadata: Metadata = { title: 'Partnerships', description: 'Build the next generation of energy infrastructure with us. Funding, technology, delivery and market partners.' };

export default function PartnershipsPage() {
  return (
    <>
      <PageHero eyebrow="Partnerships" title="Build the next generation of energy infrastructure with us." intro="Radiant develops projects through collaboration. We are seeking funding, technology, delivery and market partners to take our concepts from development to deployment." />

      <section className="bg-white">
        <Container className="divide-y divide-slate-200">
          {pathways.map((p) => (
            <div key={p.id} id={p.id} className="grid scroll-mt-20 gap-8 py-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-leaf">{p.eyebrow}</p>
                <h2 className="mt-2 text-3xl font-bold leading-tight">{p.heading}</h2>
              </div>
              <div>
                <p className="text-slate-600">{p.intro}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                  {p.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {p.note && <p className="mt-4 text-xs text-slate-500">{p.note}</p>}
                <ArrowLink href={`/contact?type=${p.type}`} className="mt-5">{p.cta}</ArrowLink>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <Section tone="mist">
        <SectionHeading eyebrow="How engagement works" title="A clear route from first contact." />
        <div className="grid gap-5 md:grid-cols-3">
          {engagementSteps.map((s) => (
            <div key={s.number} className="card">
              <p className="text-xs font-semibold text-leaf">{s.number}</p>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/insights/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { insights } from '@/data/insights';

export const metadata: Metadata = { title: 'Insights', description: 'Analysis and project updates from the Radiant team on the technologies and markets we work in.' };

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives on energy, infrastructure and mobility." intro="Analysis and project updates from the Radiant team on the technologies and markets we work in." />

      <Section>
        <p className="rounded-md bg-mist px-6 py-4 text-sm text-slate-600">Our first articles are in preparation. The topics below show what we plan to cover. Each will link to a full article on publication.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((i) => (
            <article key={i.title} className="card flex flex-col">
              <p className="eyebrow">{i.category}</p>
              <h2 className="mt-3 text-lg font-bold leading-snug">{i.title}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">{i.summary}</p>
              <Badge tone="concept" className="mt-5 w-fit">{i.status}</Badge>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold">Media and speaking enquiries</h2>
            <p className="mt-1 text-sm text-slate-600">For comment, interviews or event invitations, contact the Radiant team.</p>
          </div>
          <ArrowLink href="/contact">Get in touch</ArrowLink>
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/contact/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { enquiryTypes, siteConfig } from '@/data/site';

export const metadata: Metadata = { title: 'Contact', description: 'Start a conversation with Radiant about investment, technology or projects.' };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start a conversation with Radiant." intro="Whether you are an investor, a technology supplier, a delivery partner or an organisation with a project in mind, tell us a little and we will direct your enquiry to the right person." />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold">Enquiry pathways</h2>
            <p className="mt-2 text-sm text-slate-600">Choosing an enquiry type on the form routes your message. Each pathway is described on our Partnerships page.</p>
            <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {enquiryTypes.map((t) => (
                <li key={t.value} className="py-4">
                  <p className="font-semibold text-navy">{t.label}</p>
                  <p className="text-sm text-slate-500">{t.audience}</p>
                </li>
              ))}
            </ul>
            <address className="mt-8 rounded-md bg-mist p-6 not-italic">
              <p className="font-bold text-navy">{siteConfig.name}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                <li>{siteConfig.address}</li>
                <li>{siteConfig.email}</li>
                <li>{siteConfig.phone}</li>
                <li>{siteConfig.linkedin}</li>
              </ul>
            </address>
          </div>

          <div className="card p-8">
            <h2 className="mb-6 text-2xl font-bold">Enquiry form</h2>
            <Suspense fallback={<p className="text-sm text-slate-500">Loading form…</p>}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/api/enquiry/route.ts <<'RADIANT_EOF'
import { NextResponse } from 'next/server';
import { enquiryTypes } from '@/data/site';

const validTypes = new Set<string>(enquiryTypes.map((t) => t.value));
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // Honeypot – silently accept bot submissions
  if (body.website) return NextResponse.json({ ok: true });

  const { type, name, organisation, email, country = '', message, consent, project = '' } = body;
  if (!validTypes.has(type) || !name?.trim() || !organisation?.trim() || !emailRe.test(email ?? '') || !message?.trim() || !consent) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 422 });
  }

  const typeLabel = enquiryTypes.find((t) => t.value === type)?.label ?? type;
  const text = [
    `Enquiry type: ${typeLabel}`,
    project && `Project: ${project}`,
    `Name: ${name}`,
    `Organisation: ${organisation}`,
    `Email: ${email}`,
    country && `Country: ${country}`,
    '',
    message,
  ].filter(Boolean).join('\n');

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL ?? 'website@example.com',
        to: process.env.ENQUIRY_TO_EMAIL,
        reply_to: email,
        subject: `[Website enquiry] ${typeLabel} — ${organisation}`,
        text,
      }),
    });
    if (!res.ok) return NextResponse.json({ error: 'Delivery failed' }, { status: 502 });
  } else {
    console.info('[enquiry]\n' + text); // Replace with CRM / email integration
  }

  return NextResponse.json({ ok: true });
}
RADIANT_EOF

cat > src/app/_legal.tsx <<'RADIANT_EOF'
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { siteConfig } from '@/data/site';

export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <Section>
        <div className="max-w-3xl space-y-4 text-slate-600">
          <p>[{title.toUpperCase()} CONTENT TO BE SUPPLIED]</p>
          <p>This page should be reviewed and completed by {siteConfig.name} before launch. Contact: {siteConfig.email}.</p>
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/privacy/page.tsx <<'RADIANT_EOF'
import { LegalPage } from '../_legal';
export const metadata = { title: 'Privacy policy' };
export default function Page() {
  return <LegalPage title="Privacy policy" />;
}
RADIANT_EOF

cat > src/app/cookies/page.tsx <<'RADIANT_EOF'
import { LegalPage } from '../_legal';
export const metadata = { title: 'Cookies' };
export default function Page() {
  return <LegalPage title="Cookies" />;
}
RADIANT_EOF

cat > src/app/terms/page.tsx <<'RADIANT_EOF'
import { LegalPage } from '../_legal';
export const metadata = { title: 'Terms of use' };
export default function Page() {
  return <LegalPage title="Terms of use" />;
}
RADIANT_EOF

cat > src/app/not-found.tsx <<'RADIANT_EOF'
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This page could not be found." intro="The page you are looking for may have moved or does not exist." />
      <Section><Button href="/">Return to the homepage</Button></Section>
    </>
  );
}
RADIANT_EOF

cat > src/app/sitemap.ts <<'RADIANT_EOF'
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/solutions', '/projects', '/industries', '/partnerships', '/insights', '/contact', '/privacy', '/cookies', '/terms'];
  return [
    ...routes.map((r) => ({ url: `${siteConfig.url}${r}`, lastModified: new Date() })),
    ...projects.map((p) => ({ url: `${siteConfig.url}/projects/${p.slug}`, lastModified: new Date() })),
  ];
}
RADIANT_EOF

cat > src/app/robots.ts <<'RADIANT_EOF'
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${siteConfig.url}/sitemap.xml` };
}
RADIANT_EOF

echo ""
echo "✔ Project created in ./$ROOT"
echo ""
echo "Next steps:"
echo "  cd $ROOT"
echo "  npm install"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000"
```

---

## What you get after running it

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/solutions` | Our Solutions (4 pillars + system diagram) |
| `/projects` | Our Projects (filterable) |
| `/projects/radiant-parks` · `/chargerezq` · `/chargerezq-carport` · `/chargerezq-energyhub` | Project detail pages |
| `/industries` | Industries |
| `/partnerships` | Partnerships (6 pathways, deep-linked) |
| `/insights` | Insights |
| `/contact` | Contact + working enquiry form (`/api/enquiry`) |
| `/privacy` · `/cookies` · `/terms` | Legal placeholders |

**Notes**
- Placeholder SVGs are auto-generated in `public/images/` so the site runs with no broken images — swap them for the real visuals from the PDF.
- All `[BRACKETED]` placeholders from the brief are kept verbatim; search the repo for `[` to find them.
- To deploy: push to GitHub and import into Vercel (zero config), or run `npm run build && npm start` on any Node host.