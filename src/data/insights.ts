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
