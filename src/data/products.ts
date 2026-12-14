export type ProductCategory = 'ev-chargers' | 'accessories' | 'battery-storage';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  partNo: string;
  supplierPartNo?: string;
  category: ProductCategory;
  subcategory?: string;
  price: number;
  image: string;
  description: string;
  features?: string[];
  specifications?: ProductSpecification[];
  warranty?: string;
  notes?: string[];
}

export const productCategories = [
  { id: 'ev-chargers', name: 'EV Chargers', description: 'Electric vehicle charging solutions for home, workplace and commercial use.' },
  { id: 'accessories', name: 'Accessories', description: 'Complementary products for monitoring, control and access.' },
  { id: 'battery-storage', name: 'Battery Storage', description: 'Energy storage systems, batteries and hybrid inverters.' },
] as const;

export const products: Product[] = [
  // ── EV Chargers ─────────────────────────────
  {
    id: 'tesla-gen3-wall-connector',
    name: 'Tesla Gen 3 Wall Connector - 7kW/22kW Type 2 Tethered',
    partNo: 'TES-WALLCONNECTOR-G3',
    category: 'ev-chargers',
    price: 441.00,
    image: '/images/tesla gn3.png',
    description: 'Wall Connector is our most convenient charging solution for Tesla and non-Tesla electric vehicles. The lightweight design allows for versatile, indoor or outdoor mounting that adapts to a range of electrical systems - designed for houses, apartments, hospitality properties and workplaces.',
    features: [
      'Compatible with any Type 2 charge port',
      'Schedule, manage and track charging from the Tesla app',
      'Wi-Fi connectivity for over-the-air firmware updates',
      'Up to 71 km of range per hour',
      'Up to 22 kW with three-phase charging grids',
      'Power sharing to support multiple Wall Connectors',
      'Installation with single or three-phase grids',
      'Tesla charge port opening from connector',
      '7.3 m cable length',
    ],
    warranty: 'Residential personal use - 48 months. Commercial use - 12 months.',
    notes: [
      'To comply with regulations this product requires to be installed with a Pen Fault Detection device, isolating transformer or a TT earthing system.',
      'From 1 January 2027, Wall Connector Gen 3 (including Gen 3 MID) can no longer be newly installed in the EU/EEA, so any installation there must be completed before that date.',
    ],
  },
  {
    id: 'fox-7kw-l-series-ev-charger',
    name: 'Fox 7kW L Series EV Charger 1PH with 5m Type 2 Cable',
    partNo: 'FE-EVL07PMC',
    supplierPartNo: 'L07PMC',
    category: 'ev-chargers',
    price: 366.64,
    image: '/images/fox.jpg',
    description: 'Fox L Series EV Charger with dynamic load balancing, solar linkage capability and multiple connectivity options.',
    features: [
      'IP55 and IK08 protection',
      'Dynamic Load Balance - Dynamic adjustment of charging',
      'LAN/RFID Functionality',
      'Solar Linkage - PV power can be used directly',
      'Scheduled Time Charging - Set the charging time as you wish',
      'Multiple Connectivity Options - Bluetooth, WiFi',
    ],
    specifications: [
      { label: 'Weight', value: '3.9 kg' },
      { label: 'Rated Power', value: '7.3 kW' },
      { label: 'Charging Current', value: '32A' },
      { label: 'Connector Type', value: '2' },
    ],
    notes: [
      'Fox L Series EV Chargers includes integrated PEN fault protection and do not require an earth rod or an additional PEN fault device.',
    ],
  },
  {
    id: 'zappi-single-phase-7kw-black',
    name: 'Zappi Single Phase EV Charge Point 7kW Type 2 Tethered Black',
    partNo: 'MYENZAPPI-2H07TB-G',
    supplierPartNo: 'ZAPPI-2H07TB-G',
    category: 'ev-chargers',
    price: 779.92,
    image: '/images/Zappi.png',
    description: 'Charge your EV with your PV! Zappi has three charging modes: ECO, ECO+ and Fast. ECO settings use solar or wind energy integrated with grid power. In Fast mode zappi operates like any other mains powered EV charger.',
    features: [
      'Front Lid Tamper Detection',
      'Compliant with UK Electric Vehicle (Smart Charge Points) Regulations',
      'Automatic Firmware Checking',
      'Optimises microgeneration self-consumption',
      'Works with solar PV or wind turbine systems',
      'Economy tariff sense input',
      'Dynamic load balancing',
      'Charge and event logging',
      'PIN code lock function',
      'OLEV (home/work) scheme approved',
      'Built-in RCD protection and earth fault detection - no earth rod required',
      'Works alongside battery storage',
      '3 year warranty',
      'Built in WiFi and ethernet socket for connection to the internet (no Hub required)',
    ],
    specifications: [
      { label: 'Weight', value: '6.5 kg' },
      { label: 'Rated Power', value: '7 kW' },
      { label: 'Charging Current', value: '6 A' },
      { label: 'Connector Type', value: '2' },
    ],
  },
  {
    id: 'solaredge-one-ev-charger',
    name: 'SolarEdge ONE EV Charger, 7.4kW / 1ph, Socket, PEN fault detection',
    partNo: 'SEEVN74SU0-01',
    category: 'ev-chargers',
    price: 590.00,
    image: '/images/solarEdge.jpg',
    description: 'SolarEdge ONE EV Charger for UK, 7.4kW / 1ph, Socket, WiFi, Ethernet, RFID, ISO15118, G100 compliance, tamper protection and PEN fault detection.',
    features: [
      'WiFi and Ethernet connectivity',
      'RFID access control',
      'ISO15118 compliance',
      'G100 compliance',
      'Tamper protection',
      'PEN fault detection',
    ],
    specifications: [
      { label: 'Weight', value: '1.8 kg' },
    ],
  },
  {
    id: 'dahua-d-volt-compact-socket',
    name: 'Dahua D-Volt Compact DHI-ICS-A070E-H2J-Z-PEN 7kW EV Charger – Type 2 Socket, PEN Protection',
    partNo: 'DHI-ICS-A070E-H2J-Z-PEN',
    category: 'ev-chargers',
    price: 273.00,
    image: '/images/dahua-socket.png',
    description: 'D-Volt Compact is a sleek and compact home EV charger designed for seamless integration into residential spaces. With its minimalist aesthetic and compact form, it combines elegant design with effortless installation and intuitive operation. Built with multiple layers of electrical protection, it delivers a safe, reliable, and user-friendly charging experience.',
    features: [
      'Charging via App, RFID or Plug and Play',
      'Supports OCPP 1.6J protocol',
      'Adjustable current from 6A to 32A',
      'Scheduled charging with customizable energy levels',
      'Supports dynamic load balancing and solar charging',
      'Integrated 30mA Type A and DC 6mA RCD protection',
      'PEN fault protection included',
      'IP66 and IK10 rated for indoor/outdoor use',
      '3.5-inch LCD screen with friendly interface',
      '3 year warranty',
    ],
    specifications: [
      { label: 'Rated Power', value: '7 kW' },
      { label: 'Input Voltage', value: '230 VAC ± 15%' },
      { label: 'Rated Frequency', value: '50/60 Hz' },
      { label: 'Max Output Current', value: '32 A' },
      { label: 'Connector Type', value: 'Type 2 Socket' },
      { label: 'Protection Rating', value: 'IP66, IK10' },
      { label: 'Operating Temperature', value: '–30°C to +50°C' },
      { label: 'Storage Temperature', value: '–40°C to +70°C' },
      { label: 'Power System Type', value: 'TN-S, TT, TN-C-S' },
      { label: 'Standby Power', value: '≤5 W' },
    ],
    warranty: '3 years',
  },
  {
    id: 'dahua-d-volt-compact-tethered',
    name: 'Dahua D-Volt Compact DHI-ICS-A070E-H2J-PEN 7kW EV Charger – 5m Type 2 Cable, PEN Protection',
    partNo: 'DHI-ICS-A070E-H2J-PEN',
    category: 'ev-chargers',
    price: 325.00,
    image: '/images/dahua-tethered.png',
    description: 'D-Volt Compact is a sleek and compact home EV charger designed for seamless integration into residential spaces. With its minimalist aesthetic and compact form, it combines elegant design with effortless installation and intuitive operation. Built with multiple layers of electrical protection, it delivers a safe, reliable, and user-friendly charging experience.',
    features: [
      '5m Type 2 tethered cable included',
      'Charging via App, RFID or Plug and Play',
      'Supports OCPP 1.6J protocol',
      'Adjustable current from 6A to 32A',
      'Scheduled charging with customizable energy levels',
      'Supports dynamic load balancing and solar charging',
      'Integrated 30mA Type A and DC 6mA RCD protection',
      'PEN fault protection included',
      'IP66 and IK10 rated for indoor/outdoor use',
      '3.5-inch LCD screen with friendly interface',
      '3 year warranty',
    ],
    specifications: [
      { label: 'Rated Power', value: '7 kW' },
      { label: 'Input Voltage', value: '230 VAC ± 15%' },
      { label: 'Rated Frequency', value: '50/60 Hz' },
      { label: 'Max Output Current', value: '32 A' },
      { label: 'Connector Type', value: 'Type 2 Cable' },
      { label: 'Cable Length', value: '5 m' },
      { label: 'Protection Rating', value: 'IP66, IK10' },
      { label: 'Operating Temperature', value: '–30°C to +50°C' },
      { label: 'Storage Temperature', value: '–40°C to +70°C' },
      { label: 'Power System Type', value: 'TN-S, TT, TN-C-S' },
      { label: 'Net Weight', value: '4.0 ± 0.5 kg' },
      { label: 'Standby Power', value: '≤5 W' },
    ],
    warranty: '3 years',
  },

  // ── Test Product ─────────────────────────────
  {
    id: 'test-product',
    name: 'Test Product - £1',
    partNo: 'TEST-001',
    category: 'accessories',
    price: 1.00,
    image: '/images/placeholder.png',
    description: 'Test product for payment testing. This product costs £1.',
  },

  // ── Accessories ─────────────────────────────
  {
    id: 'myenergi-harvi',
    name: 'myenergi harvi - energy harvesting wireless sensor',
    partNo: 'MYEN-HARVI-65A3P',
    supplierPartNo: 'HARVI-65A3P',
    category: 'accessories',
    subcategory: 'EV Monitoring and Control',
    price: 70.16,
    image: '/images/myenergi.png',
    description: 'The harvi is an essential part of the installation process, saving time and money. It has many great qualities including eliminating unsightly wiring around the home. This intelligent device enables myenergi\'s products to be installed remote from the current transformers.',
    features: [
      'Communicates wirelessly with eddi and zappi',
      'Prevents the need to lift up floors and disrupt home decor',
      'Patented technology harvests its own power from the CT clamps',
      'No batteries or external power supply required',
    ],
    specifications: [
      { label: 'Weight', value: '0.14 kg' },
    ],
  },
  {
    id: 'solaredge-rfid-cards',
    name: 'RFID Cards for SolarEdge EV Charger',
    partNo: 'SE-EVRFID',
    supplierPartNo: 'SE-ACCRF10-01',
    category: 'accessories',
    subcategory: 'Access Control',
    price: 96.41,
    image: '/images/RFID.png',
    description: 'RFID access cards for SolarEdge EV Chargers. Pack of 10 cards.',
    specifications: [
      { label: 'Items in pack', value: '10' },
      { label: 'Weight', value: '0.01 kg' },
    ],
  },

  // ── Battery Storage ─────────────────────────────
  {
    id: 'solaredge-home-battery-9-7kwh',
    name: 'SolarEdge Home Battery - 1PH 400V 9.7kWh Battery v02',
    partNo: 'SEBATTERY02-10KWH',
    supplierPartNo: 'BAT-10K1PS0B-02',
    category: 'battery-storage',
    subcategory: 'Li-ion Battery Pack',
    price: 4539.83,
    image: '/images/Solaredgehome.png',
    description: 'SolarEdge Home Battery - 1PH 400V 10kWh Battery - Version 2. Compatible with all models of SolarEdge single phase HD wave inverters including both Home wave and Home hub. Integrates with the complete SolarEdge residential offering, providing a single point of contact for warranty, support, training, and simplified logistics & operations.',
    features: [
      'NMC 9.7kWh / 5kW Li-ion technology',
      'DC coupling',
      'Support up to 3 batteries per inverter for more power and capacity',
      '100% depth of discharge',
      'Superior system efficiency (PV > Battery > Grid)',
      'Simple installation with plug & play',
      'Floor mounting or wall mounting',
      'Automatic configuration with pre-defined settings',
      'All SolarEdge solutions managed by a single APP',
      'UL9540A and IEC62619 EU certified for fire safety',
    ],
    specifications: [
      { label: 'Weight', value: '120 kg' },
      { label: 'Battery Type', value: 'Lithium Ion' },
      { label: 'Nominal Energy', value: '9700 Wh' },
      { label: 'Depth of Discharge', value: '100%' },
      { label: 'Voltage', value: '400 V' },
      { label: 'Continuous Discharge Rate', value: '5000 W' },
      { label: 'Maximum Discharge Rate (5 Minutes)', value: '5000 W' },
      { label: 'Surge Discharge Rate (15 Seconds)', value: '7500 W' },
      { label: 'Maximum Charge Rate (5 Minutes)', value: '5000 W' },
    ],
    notes: [
      'Installers must be trained and certified in order to install this battery.',
      'Installer certification course is available in the SolarEdge Academy.',
    ],
  },
  {
    id: 'solis-s6-three-phase-50kw',
    name: 'Solis S6 Three Phase 50kW High Voltage Hybrid Inverter',
    partNo: 'SOL-S6-EH3P50K-H',
    supplierPartNo: 'S6-EH3P50K-H (Display)',
    category: 'battery-storage',
    subcategory: 'Hybrid Inverter',
    price: 4252.65,
    image: '/images/Solis.png',
    description: 'Solis Three Phase High Voltage Energy Storage Inverter. High voltage, three-phase energy storage for commercial applications.',
    features: [
      'Allowable PV of up to 100kW on the 180-1000V MPPT',
      '4-MPPTs, rated at 40A each, with 2-string inputs each allowing for 8 strings of high power/current PV modules',
      'Supports Grid and Generator AC inputs',
      'Parallel up to 6 inverters for up to 300kW of back-up load',
      'Battery Charge and Discharge current of up to 140A',
      'UPS transfer time of less than 10ms',
      '160% surge power for 2s to accommodate inductive loads',
      'Integrated AFCI (DC arc-fault circuit protection)',
      'LCD display and remote firmware upgrades',
      'S4 Wi-Fi/LAN Stick and Solis Cloud support/monitoring included',
      '5-year warranty (extendable to 10/15/20-years)',
      'Current transformer ESCT-T50-300A/5A included',
      'NRS-097 certified and CoCT approved (SA)',
      'Dyness stack 100 compatibility up to 13 batteries',
    ],
    specifications: [
      { label: 'Weight', value: '85 kg' },
      { label: 'Rated Power', value: '50,000 W' },
      { label: 'Min MPPT Voltage', value: '180 V' },
      { label: 'Max MPPT Voltage', value: '850 V' },
      { label: 'DC Startup Voltage', value: '180 V' },
      { label: 'DC Shutdown Voltage', value: '150 V' },
      { label: 'Max Input Voltage', value: '1,000 V' },
      { label: 'Max DC Power', value: '100,000 W' },
      { label: 'Max AC Power (5 Minutes)', value: '50,000 W' },
      { label: 'Surge AC Power (1 Second)', value: '80,000 W' },
      { label: 'Max DC Current', value: '160 A' },
      { label: 'Max DC Inputs', value: '8' },
      { label: 'Connector', value: 'MC4' },
      { label: 'Euro Efficiency', value: '97.4%' },
      { label: 'MPPT Quantity', value: '4' },
      { label: 'Integrated DC Switch', value: 'Yes' },
      { label: 'Warranty', value: '5 years' },
    ],
    notes: [
      'The inverter supports a maximum battery charge and discharge of 140A. If you require 140A from a single battery/battery stack, you are required to connect your battery cables to a common bus bar.',
    ],
  },
  {
    id: 'fox-ess-pq1-5kw-10kwh',
    name: 'Fox ESS PQ1 5kW with 10kWh (2x EQS 5000) Storage',
    partNo: 'FE-PQ1-5.0-EQ-10',
    category: 'battery-storage',
    subcategory: 'Storage Package',
    price: 3745.88,
    image: '/images/Fox Ess.jpg',
    description: 'Fox ESS Stackable AIO PQ Series (Single-Phase). The Fox ESS Stackable AIO PQ Series is a next-generation all-in-one residential energy storage solution, combining a single-phase hybrid inverter with scalable LFP battery storage in a compact, modular design.',
    features: [
      'All-in-one stackable energy storage system',
      'Single-phase hybrid inverter options from 3.7kW to 12kW',
      'Scalable LFP battery storage',
      'Up to 24kW PV input capacity',
      'Up to 4 MPPTs for enhanced design flexibility',
      '200% PV oversizing capability',
      'Integrated 63A bypass for full-house backup',
      '<4ms automatic backup switchover',
      'Parallel operation of up to three systems',
      'IP66-rated for indoor or outdoor installation',
      'Remote monitoring via FoxCloud app and web portal',
      'Ready for AI energy management and VPP applications',
      'Compatible with 2-6 FE-HV-EQS-5000 batteries',
    ],
    specifications: [
      { label: 'Weight', value: '142.2 kg' },
    ],
    notes: [
      'This part is made up of: 2x FE-HV-EQS-5000 Fox EQ5000 4.92kWh HV Battery (Slave) and 1x FE-PQ1-5.0 Fox ESS PQ Series 5.0 kW Stackable All-In-One with Heating Function.',
    ],
  },
  {
    id: 'fox-ess-cq16-battery',
    name: 'Fox ESS CQ16 (16.07kWh) High Voltage Storage Battery for H3 Plus Range',
    partNo: 'FE-CQ16',
    supplierPartNo: 'CQ16 (16.07kWh)',
    category: 'battery-storage',
    subcategory: 'Li-ion Battery Pack',
    price: 2401.29,
    image: '/images/Fox ess cq16.png',
    description: 'The CQ16 is a high-performance, high voltage battery storage system. The largest modular storage solution from Fox ESS, developed for the H3 Plus to provide maximum scalability. The CQ16 is an indoor battery and uses intelligent air cooling control.',
    features: [
      '90% Depth of Discharge',
      'IP20 Protection Level',
      'Floor Mounted',
      'Intelligent air cooling control',
      'Smallest system: 4 x CQ16, 1 x BMS Box (64.28 kWh)',
      'Largest system: 45 x CQ16, 3 x BMS Box (723.15 kWh)',
      'MAX 15 modules in series per stack',
    ],
    specifications: [
      { label: 'Weight', value: '128 kg' },
      { label: 'Battery Type', value: 'Lithium Ion' },
      { label: 'Nominal Energy', value: '11520 Wh' },
      { label: 'Depth of Discharge', value: '90%' },
      { label: 'Voltage', value: '384 V' },
      { label: 'Continuous Discharge Rate', value: '5760 W' },
      { label: 'Maximum Discharge Rate (5 Minutes)', value: '11520 W' },
      { label: 'Surge Discharge Rate (15 Seconds)', value: '24960 W' },
      { label: 'Maximum Charge Rate (5 Minutes)', value: '11520 W' },
    ],
    notes: [
      'ONLY compatible with H3 Plus Series.',
    ],
  },
  {
    id: 'fox-ess-cq16-base',
    name: 'Fox ESS Battery Base for CQ16',
    partNo: 'FE-CQ16-BASE',
    supplierPartNo: 'Battery Based for CQ16',
    category: 'battery-storage',
    subcategory: 'Battery Base',
    price: 306.16,
    image: '/images/Fox ess bmx.png',
    description: 'Battery base for the Fox ESS CQ16 storage system. Required for floor mounting of CQ16 battery modules.',
    specifications: [
      { label: 'Weight', value: '4 kg' },
    ],
  },
  {
    id: 'fox-ess-cq16-bms-box',
    name: 'Fox ESS BMS Box for CQ16',
    partNo: 'FE-CQ16-BMS-BOX',
    supplierPartNo: 'CQ16 BMS BOX',
    category: 'battery-storage',
    subcategory: 'Battery Base',
    price: 1513.88,
    image: '/images/Fox ESs CQ.jpg',
    description: 'BMS (Battery Management System) Box for the Fox ESS CQ16 storage system. Required for managing CQ16 battery stacks.',
    specifications: [
      { label: 'Weight', value: '25 kg' },
    ],
    notes: [
      'Required 1 BMS Box per stack of up to 15 CQ16 modules.',
      'ONLY compatible with H3 Plus Series.',
    ],
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(price);
}
