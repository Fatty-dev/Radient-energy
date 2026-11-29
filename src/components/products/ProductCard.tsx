'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCartStore } from '@/store/cart';
import { formatPrice, type Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const { addItem, openCart, getItemQuantity } = useCartStore();
  const quantityInCart = getItemQuantity(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product);
    setTimeout(() => {
      setIsAdding(false);
      openCart();
    }, 300);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-leaf hover:shadow-lg">
      {/* Image Container */}
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-mist">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
        {quantityInCart > 0 && (
          <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-leaf text-xs font-bold text-white">
            {quantityInCart}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category Badge */}
        {product.subcategory && (
          <span className="mb-2 inline-flex w-fit rounded-full bg-leaf/10 px-2.5 py-0.5 text-xs font-semibold text-leaf">
            {product.subcategory}
          </span>
        )}

        {/* Title */}
        <Link href={`/products/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-bold leading-tight text-navy transition-colors group-hover:text-leaf">
            {product.name}
          </h3>
        </Link>

        {/* Part Number */}
        <p className="mt-1 text-xs text-slate-400">Part No: {product.partNo}</p>

        {/* Price & Actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold text-navy">{formatPrice(product.price)}</p>
              <p className="text-xs text-slate-400">excl. VAT</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="flex-1 rounded-lg bg-leaf py-2.5 text-sm font-semibold text-white transition-all hover:bg-leaf/90 active:scale-[0.98] disabled:opacity-70"
            >
              {isAdding ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Adding...
                </span>
              ) : (
                'Add to Cart'
              )}
            </button>
            <Link
              href={`/products/${product.id}`}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
