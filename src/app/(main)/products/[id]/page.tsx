import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { formatPrice, productCategories } from '@/data/products';
import { getProductDocumentsFolder } from '@/data/productDocuments';
import { getProductByIdForDisplay, getProductsByCategoryForDisplay } from '@/lib/supabase/queries';

// Disable caching to always fetch fresh data
export const revalidate = 0;

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductByIdForDisplay(id);
  return product
    ? { title: product.name, description: product.description }
    : {};
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = await getProductByIdForDisplay(id);
  if (!product) notFound();

  const categoryInfo = productCategories.find((c) => c.id === product.category);
  const categoryProducts = await getProductsByCategoryForDisplay(product.category);
  const relatedProducts = categoryProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const documentsFolder = getProductDocumentsFolder(id);

  return (
    <>
      <PageHero
        top={
          <Link href="/products" className="hover:text-white">
            ← Products
          </Link>
        }
        title={product.name}
        intro={product.description}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-8"
              priority
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {product.subcategory && (
                <span className="rounded-md bg-leaf/10 px-3 py-1 text-sm font-semibold text-leaf">
                  {product.subcategory}
                </span>
              )}
              <span className="rounded-md bg-mist px-3 py-1 text-sm font-medium text-slate-600">
                {categoryInfo?.name}
              </span>
            </div>

            <div className="mt-6">
              <p className="text-sm text-slate-500">Part No: {product.partNo}</p>
              {product.supplierPartNo && (
                <p className="text-sm text-slate-500">
                  Supplier Part No: {product.supplierPartNo}
                </p>
              )}
            </div>

            <p className="mt-6 text-4xl font-bold text-navy">{formatPrice(product.price)}</p>
            <p className="mt-1 text-sm text-slate-500">Price excludes VAT and installation</p>

            <div className="mt-8">
              <AddToCartButton product={product} />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={`/contact?type=project&product=${product.id}`} variant="outlineDark" className="flex-1">
                Ask a Question
              </Button>
              <Button href="tel:+447955175210" variant="outlineDark" className="flex-1">
                Call Us
              </Button>
              {documentsFolder && (
                <a
                  href={documentsFolder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:border-leaf hover:text-leaf"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Guide
                </a>
              )}
            </div>

            {product.warranty && (
              <div className="mt-8 rounded-md bg-mist p-4">
                <p className="text-sm font-semibold text-navy">Warranty</p>
                <p className="mt-1 text-sm text-slate-600">{product.warranty}</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {product.features && product.features.length > 0 && (
        <Section tone="mist">
          <h2 className="text-2xl font-bold">Features</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf text-xs font-bold text-white">
                  ✓
                </span>
                <span className="text-slate-600">{feature}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {product.specifications && product.specifications.length > 0 && (
        <Section>
          <h2 className="text-2xl font-bold">Specifications</h2>
          <div className="mt-6 overflow-hidden rounded-md border border-slate-200">
            <table className="w-full">
              <tbody>
                {product.specifications.map((spec, idx) => (
                  <tr
                    key={spec.label}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-mist'}
                  >
                    <td className="px-4 py-3 text-sm font-semibold text-navy">
                      {spec.label}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {product.notes && product.notes.length > 0 && (
        <Section>
          <h2 className="text-2xl font-bold">Important Notes</h2>
          <ul className="mt-6 space-y-3">
            {product.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  !
                </span>
                <span className="text-slate-600">{note}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {relatedProducts.length > 0 && (
        <Section>
          <h2 className="text-2xl font-bold">Related Products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <Link
                key={related.id}
                href={`/products/${related.id}`}
                className="card transition hover:border-leaf hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
                  <Image
                    src={related.image}
                    alt={related.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-4"
                  />
                </div>
                <h3 className="mt-4 text-sm font-bold leading-tight text-navy">
                  {related.name}
                </h3>
                <p className="mt-2 text-lg font-bold text-leaf">
                  {formatPrice(related.price)}
                </p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section tone="navy">
        <div className="text-center">
          <p className="eyebrow-light">Need installation?</p>
          <h2 className="mt-3 text-3xl font-bold text-white">
            Professional installation services available
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Our certified installers can handle the complete installation of your
            EV charger or battery storage system. Contact us for a quote.
          </p>
          <Button href="/contact" variant="accent" className="mt-8">
            Get a Quote
          </Button>
        </div>
      </Section>
    </>
  );
}
