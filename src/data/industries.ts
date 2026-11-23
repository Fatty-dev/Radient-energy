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
