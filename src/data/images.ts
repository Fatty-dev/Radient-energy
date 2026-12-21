const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // ── Local images ──────────────────────────────
  homeHero: '/images/img5.png',
  radiantParks: '/images/img6.png',
  charge: '/images/charge.jpg',
  charge12: '/images/charge12.jpg',
  chargeRezQ: '/images/chargerq.png',
  chargeRezQCarport: '/images/img1.png',
  chargeRezQEnergyHub: u('photo-1508514177221-188b1cf16e9d'),  // using previous carport image

  // ── Supporting imagery (stock is fine long-term) ─────────────────────
  aboutCompany: u('photo-1581091226825-a6a2a5aee158'),
  partnerships: u('photo-1552664730-d307ca884978'),
  pillars: {
    'renewable-energy': u('photo-1509391366360-2e959784a276', 900),
    'storage-and-distributed-power': u('photo-1473341304170-971dccb5ac1e', 900),
    'ev-infrastructure': u('photo-1593941707882-a5bba14938c7', 900),
    'integrated-infrastructure': u('photo-1581091226825-a6a2a5aee158', 900),
  } as Record<string, string>,
  insights: [
    u('photo-1509391366360-2e959784a276', 900),
    u('photo-1620714223084-8fcacc6dfd8d', 900),
    u('photo-1473341304170-971dccb5ac1e', 900),
    u('photo-1508514177221-188b1cf16e9d', 900),
    u('photo-1466611653911-95081537e5b7', 900),
    u('photo-1593941707882-a5bba14938c7', 900),
  ],
};
