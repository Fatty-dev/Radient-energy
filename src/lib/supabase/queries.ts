import { createClient } from '@supabase/supabase-js';
import type {
  DbProduct,
  DbProject,
  SiteSettings,
  DbIndustry,
  DbPartnership,
  DbInsight,
  DbPillar,
  DbSystemFlow,
  DbChallenge,
  Json
} from './types';
import type { Product, ProductSpecification, ProductCategory } from '@/data/products';
import type { Project, ProjectItem, ProjectStatus } from '@/data/projects';
import type { Industry } from '@/data/industries';
import type { Pathway } from '@/data/partnerships';
import type { Insight } from '@/data/insights';
import type { Pillar } from '@/data/solutions';

// Create a Supabase client for public queries (uses anon key)
// Note: We don't use the Database type parameter due to TypeScript inference issues
// Type safety is maintained via explicit return types on query functions
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key);
}

// Products
export async function getProducts(): Promise<DbProduct[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }
  return data || [];
}

export async function getProductsByCategory(category: string): Promise<DbProduct[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }
  return data || [];
}

export async function getProductById(id: string): Promise<DbProduct | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }
  return data;
}

// Projects
export async function getProjects(): Promise<DbProject[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
  return data || [];
}

export async function getProjectBySlug(slug: string): Promise<DbProject | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching project:', error);
    return null;
  }
  return data;
}

export async function getFeaturedProject(): Promise<DbProject | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('featured', true)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching featured project:', error);
    return null;
  }
  return data;
}

export async function getSecondaryProjects(): Promise<DbProject[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('featured', false)
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
  return data || [];
}

// Site Settings
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .single();

  if (error) {
    console.error('Error fetching site settings:', error);
    return null;
  }
  return data;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ADAPTERS - Convert database types to component types
// ═══════════════════════════════════════════════════════════════════════════════

// Convert DbProduct to Product (for existing components)
export function dbProductToProduct(db: DbProduct): Product {
  return {
    id: db.id,
    name: db.name,
    partNo: db.part_no,
    supplierPartNo: db.supplier_part_no || undefined,
    category: db.category as ProductCategory,
    subcategory: db.subcategory || undefined,
    price: db.price,
    image: db.image,
    description: db.description,
    features: db.features || undefined,
    specifications: (db.specifications as unknown as ProductSpecification[]) || undefined,
    warranty: db.warranty || undefined,
    notes: db.notes || undefined,
  };
}

// Convert DbProject to Project (for existing components)
export function dbProjectToProject(db: DbProject): Project {
  const concept = db.concept as unknown as { heading: string; paragraphs: string[] };
  const combines = db.combines as unknown as { eyebrow: string; heading: string; items: ProjectItem[] };
  const applications = db.applications as unknown as { heading: string; intro?: string; items: ProjectItem[]; note?: string };
  const statusPanel = db.status_panel as unknown as { statement: string; items: string[]; cta: string };

  return {
    slug: db.slug,
    name: db.name,
    shortName: db.short_name,
    family: db.family as 'parks' | 'chargerezq',
    status: db.status as ProjectStatus,
    statusLabel: db.status_label,
    featured: db.featured,
    tagline: db.tagline,
    summary: db.summary,
    homeSummary: db.home_summary,
    applicationsLine: db.applications_line,
    image: db.image || undefined,
    imageAlt: db.image_alt,
    imagePlaceholder: db.image_placeholder,
    concept,
    isConcept: db.is_concept,
    combines,
    applications,
    statusPanel,
    related: db.related,
  };
}

// Get products as Product[] (converted from database)
export async function getProductsForDisplay(): Promise<Product[]> {
  const dbProducts = await getProducts();
  return dbProducts.map(dbProductToProduct);
}

export async function getProductsByCategoryForDisplay(category: string): Promise<Product[]> {
  const dbProducts = await getProductsByCategory(category);
  return dbProducts.map(dbProductToProduct);
}

export async function getProductByIdForDisplay(id: string): Promise<Product | null> {
  const dbProduct = await getProductById(id);
  return dbProduct ? dbProductToProduct(dbProduct) : null;
}

// Get projects as Project[] (converted from database)
export async function getProjectsForDisplay(): Promise<Project[]> {
  const dbProjects = await getProjects();
  return dbProjects.map(dbProjectToProject);
}

export async function getProjectBySlugForDisplay(slug: string): Promise<Project | null> {
  const dbProject = await getProjectBySlug(slug);
  return dbProject ? dbProjectToProject(dbProject) : null;
}

export async function getFeaturedProjectForDisplay(): Promise<Project | null> {
  const dbProject = await getFeaturedProject();
  return dbProject ? dbProjectToProject(dbProject) : null;
}

export async function getSecondaryProjectsForDisplay(): Promise<Project[]> {
  const dbProjects = await getSecondaryProjects();
  return dbProjects.map(dbProjectToProject);
}

// ═══════════════════════════════════════════════════════════════════════════════
// INDUSTRIES
// ═══════════════════════════════════════════════════════════════════════════════

export async function getIndustries(): Promise<DbIndustry[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('industries')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching industries:', error);
    return [];
  }
  return data || [];
}

export async function getHomeIndustries(): Promise<string[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('industries')
    .select('*')
    .eq('is_active', true)
    .eq('show_on_home', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching home industries:', error);
    return [];
  }
  return data?.map(d => d.title) || [];
}

export function dbIndustryToIndustry(db: DbIndustry): Industry {
  return {
    title: db.title,
    text: db.text,
    relevant: db.relevant as { label: string; href: string }[],
  };
}

export async function getIndustriesForDisplay(): Promise<Industry[]> {
  const dbIndustries = await getIndustries();
  return dbIndustries.map(dbIndustryToIndustry);
}

// ═══════════════════════════════════════════════════════════════════════════════
// PARTNERSHIPS
// ═══════════════════════════════════════════════════════════════════════════════

export async function getPartnerships(): Promise<DbPartnership[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('partnerships')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching partnerships:', error);
    return [];
  }
  return data || [];
}

export async function getHomePartnerships(): Promise<{ title: string; text: string; href: string }[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('partnerships')
    .select('*')
    .eq('is_active', true)
    .eq('show_on_home', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching home partnerships:', error);
    return [];
  }
  return data?.map(d => ({
    title: d.home_title || '',
    text: d.home_text || '',
    href: `/partnerships#${d.id}`,
  })) || [];
}

export function dbPartnershipToPathway(db: DbPartnership): Pathway {
  return {
    id: db.id,
    eyebrow: db.eyebrow,
    heading: db.heading,
    intro: db.intro,
    bullets: db.bullets || [],
    note: db.note || undefined,
    cta: db.cta,
    type: db.enquiry_type as Pathway['type'],
  };
}

export async function getPartnershipsForDisplay(): Promise<Pathway[]> {
  const dbPartnerships = await getPartnerships();
  return dbPartnerships.map(dbPartnershipToPathway);
}

// ═══════════════════════════════════════════════════════════════════════════════
// INSIGHTS
// ═══════════════════════════════════════════════════════════════════════════════

export async function getInsights(): Promise<DbInsight[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('insights')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching insights:', error);
    return [];
  }
  return data || [];
}

export async function getInsightBySlug(slug: string): Promise<DbInsight | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('insights')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching insight:', error);
    return null;
  }
  return data;
}

export function dbInsightToInsight(db: DbInsight): Insight {
  return {
    category: db.category,
    title: db.title,
    summary: db.summary,
    status: 'In preparation',
  };
}

export async function getInsightsForDisplay(): Promise<Insight[]> {
  const dbInsights = await getInsights();
  return dbInsights.map(dbInsightToInsight);
}

// ═══════════════════════════════════════════════════════════════════════════════
// SOLUTIONS
// ═══════════════════════════════════════════════════════════════════════════════

export async function getPillars(): Promise<DbPillar[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('solutions_pillars')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching pillars:', error);
    return [];
  }
  return data || [];
}

export async function getSystemFlow(): Promise<DbSystemFlow[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('solutions_system_flow')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching system flow:', error);
    return [];
  }
  return data || [];
}

export async function getChallenges(): Promise<DbChallenge[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('solutions_challenges')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching challenges:', error);
    return [];
  }
  return data || [];
}

export function dbPillarToPillar(db: DbPillar): Pillar {
  return {
    number: db.number,
    slug: db.slug,
    title: db.title,
    shortTitle: db.short_title,
    icon: db.icon as Pillar['icon'],
    tone: db.tone as 'technology' | 'capability',
    toneLabel: db.tone_label,
    homeSummary: db.home_summary,
    description: db.description,
    tags: db.tags || [],
    connects: db.connects,
    seenIn: db.seen_in || [],
  };
}

export async function getPillarsForDisplay(): Promise<Pillar[]> {
  const dbPillars = await getPillars();
  return dbPillars.map(dbPillarToPillar);
}

export async function getSystemFlowForDisplay(): Promise<{ step: string; title: string; text: string }[]> {
  const dbFlow = await getSystemFlow();
  return dbFlow.map(f => ({
    step: f.step,
    title: f.title,
    text: f.text,
  }));
}

export async function getChallengesForDisplay(): Promise<{ title: string; text: string }[]> {
  const dbChallenges = await getChallenges();
  return dbChallenges.map(c => ({
    title: c.title,
    text: c.text,
  }));
}
