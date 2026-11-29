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
    homeSummary: 'Radiant Energy Systems is built around the integration of four complementary technology areas, bringing them together into one multidisciplinary ecosystem that works seamlessly to deliver greater value and an enhanced experience for our customers. Each technology area can operate independently as a standalone solution, providing its own distinct value. However, the true potential lies in their integration—creating a smarter, more efficient and interconnected energy system where the whole is greater than the sum of its parts.',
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
