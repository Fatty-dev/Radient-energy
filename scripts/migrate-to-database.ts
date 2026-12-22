/**
 * Data Migration Script
 *
 * Migrates products, projects, and site settings from static TypeScript files to Supabase.
 *
 * Prerequisites:
 *   1. Run the new SQL schema in Supabase SQL Editor (from supabase-schema.sql)
 *   2. Set SUPABASE_SERVICE_ROLE_KEY in .env
 *
 * Usage:
 *   npx tsx scripts/migrate-to-database.ts
 */

import { config } from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Load environment variables from .env file
config();

// Import static data
import { products } from '../src/data/products';
import { projects } from '../src/data/projects';
import { siteConfig } from '../src/data/site';
import { industries, homeIndustries } from '../src/data/industries';
import { pathways, homePathways } from '../src/data/partnerships';
import { insights } from '../src/data/insights';
import { pillars, systemFlow, challenges } from '../src/data/solutions';

// Initialize Supabase client with service role
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing environment variables. Please set:');
  console.error('  - NEXT_PUBLIC_SUPABASE_URL');
  console.error('  - SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function migrateProducts() {
  console.log('Migrating products...');

  for (const product of products) {
    const { error } = await supabase.from('products').upsert({
      id: product.id,
      name: product.name,
      part_no: product.partNo,
      supplier_part_no: product.supplierPartNo || null,
      category: product.category,
      subcategory: product.subcategory || null,
      price: product.price,
      image: product.image,
      description: product.description,
      features: product.features || [],
      specifications: product.specifications || [],
      warranty: product.warranty || null,
      notes: product.notes || [],
      is_active: true,
    });

    if (error) {
      console.error(`  Error migrating product ${product.id}:`, error.message);
    } else {
      console.log(`  Migrated: ${product.name}`);
    }
  }

  console.log(`Products migration complete: ${products.length} products\n`);
}

async function migrateProjects() {
  console.log('Migrating projects...');

  for (const project of projects) {
    const { error } = await supabase.from('projects').upsert(
      {
        slug: project.slug,
        name: project.name,
        short_name: project.shortName,
        family: project.family,
        status: project.status,
        status_label: project.statusLabel,
        featured: project.featured || false,
        tagline: project.tagline,
        summary: project.summary,
        home_summary: project.homeSummary,
        applications_line: project.applicationsLine,
        image: project.image || null,
        image_alt: project.imageAlt,
        image_placeholder: project.imagePlaceholder,
        concept: project.concept,
        is_concept: project.isConcept || false,
        combines: project.combines,
        applications: project.applications,
        status_panel: project.statusPanel,
        related: project.related,
        is_active: true,
      },
      { onConflict: 'slug' }
    );

    if (error) {
      console.error(`  Error migrating project ${project.slug}:`, error.message);
    } else {
      console.log(`  Migrated: ${project.name}`);
    }
  }

  console.log(`Projects migration complete: ${projects.length} projects\n`);
}

async function migrateSiteSettings() {
  console.log('Migrating site settings...');

  const { error } = await supabase.from('site_settings').upsert({
    id: 1,
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    tagline: siteConfig.tagline,
    address: siteConfig.address,
    email: siteConfig.email,
    phone: siteConfig.phone,
    linkedin: siteConfig.linkedin || null,
    jurisdiction: siteConfig.jurisdiction,
    company_number: siteConfig.companyNumber,
    year: siteConfig.year,
    disclaimer: siteConfig.disclaimer || null,
  });

  if (error) {
    console.error('  Error migrating site settings:', error.message);
  } else {
    console.log('  Site settings migrated successfully');
  }

  console.log('Site settings migration complete\n');
}

async function migrateIndustries() {
  console.log('Migrating industries...');

  for (let i = 0; i < industries.length; i++) {
    const industry = industries[i];
    const showOnHome = homeIndustries.includes(industry.title);

    const { error } = await supabase.from('industries').insert({
      title: industry.title,
      text: industry.text,
      relevant: industry.relevant,
      show_on_home: showOnHome,
      sort_order: i,
      is_active: true,
    });

    if (error) {
      console.error(`  Error migrating industry "${industry.title}":`, error.message);
    } else {
      console.log(`  Migrated: ${industry.title}`);
    }
  }

  console.log(`Industries migration complete: ${industries.length} industries\n`);
}

async function migratePartnerships() {
  console.log('Migrating partnerships...');

  for (let i = 0; i < pathways.length; i++) {
    const pathway = pathways[i];
    const homeData = homePathways.find(h => h.href.includes(pathway.id));

    const { error } = await supabase.from('partnerships').upsert({
      id: pathway.id,
      eyebrow: pathway.eyebrow,
      heading: pathway.heading,
      intro: pathway.intro,
      bullets: pathway.bullets,
      note: pathway.note || null,
      cta: pathway.cta,
      enquiry_type: pathway.type,
      show_on_home: !!homeData,
      home_title: homeData?.title || null,
      home_text: homeData?.text || null,
      sort_order: i,
      is_active: true,
    }, { onConflict: 'id' });

    if (error) {
      console.error(`  Error migrating partnership "${pathway.id}":`, error.message);
    } else {
      console.log(`  Migrated: ${pathway.heading}`);
    }
  }

  console.log(`Partnerships migration complete: ${pathways.length} partnerships\n`);
}

async function migrateInsights() {
  console.log('Migrating insights...');

  for (let i = 0; i < insights.length; i++) {
    const insight = insights[i];
    const slug = insight.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const { error } = await supabase.from('insights').insert({
      slug,
      category: insight.category,
      title: insight.title,
      summary: insight.summary,
      content: null,
      image: null,
      status: 'in_preparation',
      sort_order: i,
      is_active: true,
    });

    if (error) {
      console.error(`  Error migrating insight "${insight.title}":`, error.message);
    } else {
      console.log(`  Migrated: ${insight.title}`);
    }
  }

  console.log(`Insights migration complete: ${insights.length} insights\n`);
}

async function migrateSolutions() {
  console.log('Migrating solutions pillars...');

  for (let i = 0; i < pillars.length; i++) {
    const pillar = pillars[i];

    const { error } = await supabase.from('solutions_pillars').upsert({
      number: pillar.number,
      slug: pillar.slug,
      title: pillar.title,
      short_title: pillar.shortTitle,
      icon: pillar.icon,
      tone: pillar.tone,
      tone_label: pillar.toneLabel,
      home_summary: pillar.homeSummary,
      description: pillar.description,
      tags: pillar.tags,
      connects: pillar.connects,
      seen_in: pillar.seenIn,
      sort_order: i,
      is_active: true,
    }, { onConflict: 'slug' });

    if (error) {
      console.error(`  Error migrating pillar "${pillar.title}":`, error.message);
    } else {
      console.log(`  Migrated pillar: ${pillar.title}`);
    }
  }

  console.log('Migrating system flow...');

  for (let i = 0; i < systemFlow.length; i++) {
    const flow = systemFlow[i];

    const { error } = await supabase.from('solutions_system_flow').insert({
      step: flow.step,
      title: flow.title,
      text: flow.text,
      sort_order: i,
      is_active: true,
    });

    if (error) {
      console.error(`  Error migrating flow "${flow.step}":`, error.message);
    } else {
      console.log(`  Migrated flow: ${flow.step}`);
    }
  }

  console.log('Migrating challenges...');

  for (let i = 0; i < challenges.length; i++) {
    const challenge = challenges[i];

    const { error } = await supabase.from('solutions_challenges').insert({
      title: challenge.title,
      text: challenge.text,
      sort_order: i,
      is_active: true,
    });

    if (error) {
      console.error(`  Error migrating challenge "${challenge.title}":`, error.message);
    } else {
      console.log(`  Migrated challenge: ${challenge.title}`);
    }
  }

  console.log('Solutions migration complete\n');
}

async function main() {
  console.log('\n=== Starting Data Migration ===\n');

  await migrateProducts();
  await migrateProjects();
  await migrateSiteSettings();
  await migrateIndustries();
  await migratePartnerships();
  await migrateInsights();
  await migrateSolutions();

  console.log('=== Migration Complete ===\n');
  console.log('Next steps:');
  console.log('1. Verify data in Supabase Dashboard');
  console.log('2. Test the admin panel');
  console.log('3. All frontend pages will now fetch from database\n');
}

main().catch(console.error);
