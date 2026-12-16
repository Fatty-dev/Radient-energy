import { images } from './images';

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
    image: images.radiantParks,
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
    statusLabel: 'Ready',
    tagline: 'A developing mobile and off-grid EV charging platform, intended to bring charge to the vehicle when the vehicle cannot get to a charger.',
    summary: 'A developing mobile and off-grid EV charging platform intended to provide emergency charging and flexible charging infrastructure.',
    homeSummary: 'A mobile and off-grid EV charging platform intended for emergency and flexible charging.',
    applicationsLine: 'roadside assistance, fleets, remote locations, temporary sites',
    image: images.charge,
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
    image: images.chargeRezQ,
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
    image: images.chargeRezQCarport,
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
    image: images.chargeRezQEnergyHub,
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
