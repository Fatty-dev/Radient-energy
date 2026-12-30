'use client';

import Image from 'next/image';
import { products, productCategories, formatPrice } from '@/data/products';

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Print-friendly styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 1cm;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .product-card {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          .category-section {
            break-before: page;
          }
          .category-section:first-of-type {
            break-before: auto;
          }
        }
      `}</style>

      {/* Download Button - Hidden on Print */}
      <div className="no-print sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Product Catalog</h1>
            <p className="text-sm text-slate-600">Print or save as PDF</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/products"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Back to Products
            </a>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Content */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900">Product Catalog</h1>
          <p className="mt-2 text-lg text-slate-600">
            EV Chargers, Battery Storage & Accessories
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {products.length} products • Prices in GBP (ex. VAT)
          </p>
        </div>

        {/* Categories */}
        {productCategories.map((category) => {
          const categoryProducts = products.filter((p) => p.category === category.id);
          if (categoryProducts.length === 0) return null;

          return (
            <div key={category.id} className="category-section mb-12">
              {/* Category Header */}
              <div className="mb-6 border-b-2 border-green-600 pb-3">
                <h2 className="text-2xl font-bold text-slate-900">{category.name}</h2>
                <p className="text-sm text-slate-600">{category.description}</p>
              </div>

              {/* Products Grid */}
              <div className="grid gap-6 sm:grid-cols-2">
                {categoryProducts.map((product) => (
                  <div
                    key={product.id}
                    className="product-card flex gap-4 rounded-lg border border-slate-200 bg-white p-4"
                  >
                    {/* Product Image */}
                    <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-2"
                        sizes="128px"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold leading-tight text-slate-900">
                          {product.name}
                        </h3>
                        <span className="whitespace-nowrap text-lg font-bold text-green-600">
                          {formatPrice(product.price)}
                        </span>
                      </div>

                      <div className="mt-1 space-y-0.5 text-xs text-slate-600">
                        <p><span className="font-medium">Part No:</span> {product.partNo}</p>
                        {product.supplierPartNo && (
                          <p><span className="font-medium">Supplier:</span> {product.supplierPartNo}</p>
                        )}
                        {product.subcategory && (
                          <p><span className="font-medium">Type:</span> {product.subcategory}</p>
                        )}
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs text-slate-700">
                        {product.description}
                      </p>

                      {/* Specifications */}
                      {product.specifications && product.specifications.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                          {product.specifications.slice(0, 4).map((spec, idx) => (
                            <span key={idx} className="text-xs text-slate-600">
                              <span className="font-medium">{spec.label}:</span> {spec.value}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Warranty */}
                      {product.warranty && (
                        <p className="mt-2 text-xs text-green-700">
                          <span className="font-medium">Warranty:</span> {product.warranty}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Footer */}
        <div className="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          <p>All prices are in GBP and exclude VAT.</p>
          <p className="mt-1">Contact us for installation quotes and bulk orders.</p>
        </div>
      </div>
    </div>
  );
}
