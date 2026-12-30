const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Product data (copied from products.ts)
const products = [
  {
    id: 'tesla-gen3-wall-connector',
    name: 'Tesla Gen 3 Wall Connector - 7kW/22kW Type 2 Tethered',
    category: 'EV Chargers',
    price: 456.00,
    image: '/images/tesla gn3.png',
    description: 'Wall Connector is our most convenient charging solution for Tesla and non-Tesla electric vehicles. The lightweight design allows for versatile, indoor or outdoor mounting that adapts to a range of electrical systems - designed for houses, apartments, hospitality properties and workplaces.',
  },
  {
    id: 'fox-7kw-l-series-ev-charger',
    name: 'Fox 7kW L Series EV Charger 1PH with 5m Type 2 Cable',
    category: 'EV Chargers',
    price: 381.64,
    image: '/images/fox.jpg',
    description: 'Fox L Series EV Charger with dynamic load balancing, solar linkage capability and multiple connectivity options.',
  },
  {
    id: 'zappi-single-phase-7kw-black',
    name: 'Zappi Single Phase EV Charge Point 7kW Type 2 Tethered Black',
    category: 'EV Chargers',
    price: 794.92,
    image: '/images/Zappi.png',
    description: 'Charge your EV with your PV! Zappi has three charging modes: ECO, ECO+ and Fast. ECO settings use solar or wind energy integrated with grid power. In Fast mode zappi operates like any other mains powered EV charger.',
  },
  {
    id: 'solaredge-one-ev-charger',
    name: 'SolarEdge ONE EV Charger, 7.4kW / 1ph, Socket, PEN fault detection',
    category: 'EV Chargers',
    price: 605.00,
    image: '/images/solarEdge.jpg',
    description: 'SolarEdge ONE EV Charger for UK, 7.4kW / 1ph, Socket, WiFi, Ethernet, RFID, ISO15118, G100 compliance, tamper protection and PEN fault detection.',
  },
  {
    id: 'dahua-d-volt-compact-socket',
    name: 'Dahua D-Volt Compact 7kW EV Charger – Type 2 Socket, PEN Protection',
    category: 'EV Chargers',
    price: 288.00,
    image: '/images/dahua-socket.png',
    description: 'D-Volt Compact is a sleek and compact home EV charger designed for seamless integration into residential spaces. With its minimalist aesthetic and compact form, it combines elegant design with effortless installation and intuitive operation.',
  },
  {
    id: 'dahua-d-volt-compact-tethered',
    name: 'Dahua D-Volt Compact 7kW EV Charger – 5m Type 2 Cable, PEN Protection',
    category: 'EV Chargers',
    price: 340.00,
    image: '/images/dahua-tethered.png',
    description: 'D-Volt Compact is a sleek and compact home EV charger designed for seamless integration into residential spaces. With its minimalist aesthetic and compact form, it combines elegant design with effortless installation and intuitive operation.',
  },
  {
    id: 'myenergi-harvi',
    name: 'myenergi harvi - energy harvesting wireless sensor',
    category: 'Accessories',
    price: 85.16,
    image: '/images/myenergi.png',
    description: 'The harvi is an essential part of the installation process, saving time and money. It has many great qualities including eliminating unsightly wiring around the home. This intelligent device enables myenergi\'s products to be installed remote from the current transformers.',
  },
  {
    id: 'solaredge-rfid-cards',
    name: 'RFID Cards for SolarEdge EV Charger',
    category: 'Accessories',
    price: 111.41,
    image: '/images/RFID.png',
    description: 'RFID access cards for SolarEdge EV Chargers. Pack of 10 cards.',
  },
  {
    id: 'solaredge-home-battery-9-7kwh',
    name: 'SolarEdge Home Battery - 1PH 400V 9.7kWh Battery v02',
    category: 'Battery Storage',
    price: 4639.83,
    image: '/images/Solaredgehome.png',
    description: 'SolarEdge Home Battery - 1PH 400V 10kWh Battery - Version 2. Compatible with all models of SolarEdge single phase HD wave inverters including both Home wave and Home hub.',
  },
  {
    id: 'solis-s6-three-phase-50kw',
    name: 'Solis S6 Three Phase 50kW High Voltage Hybrid Inverter',
    category: 'Battery Storage',
    price: 4352.65,
    image: '/images/Solis.png',
    description: 'Solis Three Phase High Voltage Energy Storage Inverter. High voltage, three-phase energy storage for commercial applications.',
  },
  {
    id: 'fox-ess-pq1-5kw-10kwh',
    name: 'Fox ESS PQ1 5kW with 10kWh (2x EQS 5000) Storage',
    category: 'Battery Storage',
    price: 3845.88,
    image: '/images/Fox Ess.jpg',
    description: 'Fox ESS Stackable AIO PQ Series (Single-Phase). The Fox ESS Stackable AIO PQ Series is a next-generation all-in-one residential energy storage solution, combining a single-phase hybrid inverter with scalable LFP battery storage in a compact, modular design.',
  },
  {
    id: 'fox-ess-cq16-battery',
    name: 'Fox ESS CQ16 (16.07kWh) High Voltage Storage Battery for H3 Plus Range',
    category: 'Battery Storage',
    price: 2501.29,
    image: '/images/Fox ess cq16.png',
    description: 'The CQ16 is a high-performance, high voltage battery storage system. The largest modular storage solution from Fox ESS, developed for the H3 Plus to provide maximum scalability.',
  },
  {
    id: 'fox-ess-cq16-base',
    name: 'Fox ESS Battery Base for CQ16',
    category: 'Battery Storage',
    price: 406.16,
    image: '/images/Fox ess bmx.png',
    description: 'Battery base for the Fox ESS CQ16 storage system. Required for floor mounting of CQ16 battery modules.',
  },
  {
    id: 'fox-ess-cq16-bms-box',
    name: 'Fox ESS BMS Box for CQ16',
    category: 'Battery Storage',
    price: 1613.88,
    image: '/images/Fox ESs CQ.jpg',
    description: 'BMS (Battery Management System) Box for the Fox ESS CQ16 storage system. Required for managing CQ16 battery stacks.',
  },
];

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(price);
};

// Create PDF
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 50, bottom: 50, left: 50, right: 50 }
});

const outputPath = path.join(__dirname, '..', 'Product-Catalog.pdf');
doc.pipe(fs.createWriteStream(outputPath));

// Title page
doc.fontSize(32).font('Helvetica-Bold').text('Product Catalog', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(16).font('Helvetica').fillColor('#666666').text('EV Chargers, Battery Storage & Accessories', { align: 'center' });
doc.moveDown(0.3);
doc.fontSize(12).text(`${products.length} Products`, { align: 'center' });
doc.moveDown(2);

// Group products by category
const categories = ['EV Chargers', 'Accessories', 'Battery Storage'];

categories.forEach((category, catIndex) => {
  const categoryProducts = products.filter(p => p.category === category);
  if (categoryProducts.length === 0) return;

  // Add page break before each category (except first)
  if (catIndex > 0) {
    doc.addPage();
  }

  // Category header
  doc.fontSize(24).font('Helvetica-Bold').fillColor('#1a365d').text(category);
  doc.moveDown(0.3);
  doc.strokeColor('#22c55e').lineWidth(2).moveTo(50, doc.y).lineTo(200, doc.y).stroke();
  doc.moveDown(1);

  categoryProducts.forEach((product, index) => {
    // Check if we need a new page
    if (doc.y > 650) {
      doc.addPage();
    }

    const startY = doc.y;
    const imageSize = 80;
    const textX = 150;
    const textWidth = 395;

    // Try to add product image
    const imagePath = path.join(__dirname, '..', 'public', product.image);
    try {
      if (fs.existsSync(imagePath)) {
        doc.image(imagePath, 50, startY, {
          width: imageSize,
          height: imageSize,
          fit: [imageSize, imageSize]
        });
      } else {
        // Placeholder box if image not found
        doc.rect(50, startY, imageSize, imageSize).stroke();
        doc.fontSize(8).fillColor('#999').text('No image', 60, startY + 35);
      }
    } catch (err) {
      // Placeholder box on error
      doc.rect(50, startY, imageSize, imageSize).stroke();
    }

    // Product name
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#1a365d');
    doc.text(product.name, textX, startY, { width: textWidth });

    // Price
    doc.fontSize(12).font('Helvetica-Bold').fillColor('#22c55e');
    doc.text(formatPrice(product.price), textX, doc.y + 3, { width: textWidth });

    // Description
    doc.fontSize(9).font('Helvetica').fillColor('#4a5568');
    doc.text(product.description, textX, doc.y + 5, { width: textWidth });

    // Ensure minimum height for the product block
    const endY = Math.max(doc.y, startY + imageSize);
    doc.y = endY + 20;

    // Separator line
    if (index < categoryProducts.length - 1) {
      doc.strokeColor('#e2e8f0').lineWidth(0.5).moveTo(50, doc.y - 10).lineTo(545, doc.y - 10).stroke();
    }
  });
});

// Footer on last page
doc.moveDown(2);
doc.fontSize(10).font('Helvetica').fillColor('#666666');
doc.text('All prices are in GBP and exclude VAT.', { align: 'center' });
doc.text('Contact us for installation quotes and bulk orders.', { align: 'center' });

doc.end();

console.log(`PDF generated successfully: ${outputPath}`);
