import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/products/ProductCard';
import { productCategories, type ProductCategory, type Product } from '@/data/products';
import { getProductsForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = {
  title: 'Products',
  description: 'EV chargers, battery storage systems, and accessories from leading manufacturers including Tesla, Fox ESS, myenergi, SolarEdge and Solis.',
};

// Disable caching to always fetch fresh data
export const revalidate = 0;

function CategorySection({ category, title, description, products }: { category: ProductCategory; title: string; description: string; products: Product[] }) {
  const categoryProducts = products.filter((p) => p.category === category);

  if (categoryProducts.length === 0) return null;

  return (
    <Section id={category}>
      <SectionHeading eyebrow={`${categoryProducts.length} products`} title={title} intro={description} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}

export default async function ProductsPage() {
  const products = await getProductsForDisplay();

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Quality energy solutions from trusted manufacturers."
        intro="We supply and install EV chargers, battery storage systems, and accessories from leading manufacturers including Tesla, Fox ESS, myenergi, SolarEdge and Solis."
      >
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {productCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="rounded-full border border-white/40 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              {cat.name}
            </a>
          ))}
          <a
            href="/Product-Catalog.pdf"
            download
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Catalog
          </a>
        </div>
      </PageHero>

      {/* Category Overview Cards */}
      <Section tone="mist">
        <div className="grid gap-6 md:grid-cols-3">
          {productCategories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-leaf hover:shadow-lg"
              >
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-leaf/10 to-lime/10 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
                    {cat.id === 'ev-chargers' && (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {cat.id === 'accessories' && (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    {cat.id === 'battery-storage' && (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7c-2 0-3 1-3 3z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 4V2M13.5 4V2M8 11h8M8 15h5" />
                      </svg>
                    )}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-navy">{cat.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{cat.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-leaf">{count} products</span>
                    <span className="text-sm font-medium text-navy group-hover:text-leaf">
                      Browse →
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </Section>

      {/* Product Sections */}
      {productCategories.map((cat) => (
        <CategorySection
          key={cat.id}
          category={cat.id}
          title={cat.name}
          description={cat.description}
          products={products}
        />
      ))}

      {/* CTA */}
      <Section tone="navy">
        <div className="text-center">
          <p className="eyebrow-light">Need help choosing?</p>
          <h2 className="mt-3 text-3xl font-bold text-white">Get expert advice on the right solution for your needs.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Our team can help you select the right products for your home, business or project. We provide full installation services and ongoing support.
          </p>
          <Button href="/contact" variant="accent" className="mt-8">
            Contact Us
          </Button>
        </div>
      </Section>
    </>
  );
}
