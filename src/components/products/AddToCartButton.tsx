'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/data/products';

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addItem, openCart, getItemQuantity } = useCartStore();
  const quantityInCart = getItemQuantity(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, quantity);
    setTimeout(() => {
      setIsAdding(false);
      openCart();
      setQuantity(1);
    }, 300);
  };

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div>
        <label className="mb-2 block text-sm font-medium text-navy">Quantity</label>
        <div className="flex items-center rounded-lg border border-slate-200">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-3 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-16 border-x border-slate-200 text-center text-lg font-semibold text-navy focus:outline-none"
          />
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-4 py-3 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={isAdding}
        className="w-full rounded-lg bg-leaf py-3.5 text-lg font-semibold text-white transition-all hover:bg-leaf/90 active:scale-[0.98] disabled:opacity-70"
      >
        {isAdding ? (
          <span className="inline-flex items-center justify-center gap-2">
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Adding to Cart...
          </span>
        ) : (
          <span className="inline-flex items-center justify-center gap-2">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Add to Cart
          </span>
        )}
      </button>

      {/* Cart Status */}
      {quantityInCart > 0 && (
        <p className="text-center text-sm text-leaf">
          <span className="font-semibold">{quantityInCart}</span> already in your cart
        </p>
      )}
    </div>
  );
}
