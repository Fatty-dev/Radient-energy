'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/data/products';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeCart]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-black/50 transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-bold text-navy">Your Cart ({items.length})</h2>
          <button
            onClick={closeCart}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close cart"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 rounded-full bg-mist p-6">
                <svg className="h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-navy">Your cart is empty</h3>
              <p className="mt-2 text-sm text-slate-500">Browse our products and add items to your cart.</p>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-6 rounded-lg bg-leaf px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 px-6">
              {items.map((item) => (
                <li key={item.product.id} className="py-5">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <Link
                      href={`/products/${item.product.id}`}
                      onClick={closeCart}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-mist"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-contain p-2"
                      />
                    </Link>

                    {/* Product Info */}
                    <div className="flex flex-1 flex-col">
                      <Link
                        href={`/products/${item.product.id}`}
                        onClick={closeCart}
                        className="line-clamp-2 text-sm font-semibold text-navy hover:text-leaf"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm font-bold text-leaf">
                        {formatPrice(item.product.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center rounded-lg border border-slate-200">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-3 py-1.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="min-w-[2rem] text-center text-sm font-semibold text-navy">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-3 py-1.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-xs text-red-500 hover:text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Line Total */}
                    <p className="text-sm font-bold text-navy">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 px-6 py-5">
            {/* Subtotal */}
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-600">Subtotal</span>
              <span className="text-lg font-bold text-navy">{formatPrice(getTotalPrice())}</span>
            </div>
            <p className="mb-4 text-xs text-slate-500">VAT and shipping calculated at checkout</p>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block rounded-lg bg-navy py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-700"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="block rounded-lg border border-slate-200 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                View Full Cart
              </Link>
              <button
                onClick={clearCart}
                className="text-xs text-slate-500 hover:text-red-500 hover:underline"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
