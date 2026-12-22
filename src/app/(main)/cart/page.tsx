'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/data/products';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart, hasHydrated } = useCartStore();

  // Wait for hydration to prevent mismatch between server and client
  if (!hasHydrated) {
    return (
      <>
        <div className="bg-navy py-16">
          <Container>
            <p className="eyebrow-light">Shopping Cart</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Your Cart</h1>
          </Container>
        </div>
        <Section>
          <div className="mx-auto max-w-md py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-leaf border-t-transparent" />
            <p className="mt-4 text-slate-600">Loading cart...</p>
          </div>
        </Section>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <div className="bg-navy py-16">
          <Container>
            <p className="eyebrow-light">Shopping Cart</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Your Cart</h1>
          </Container>
        </div>
        <Section>
          <div className="mx-auto max-w-md py-16 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-mist">
              <svg className="h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-navy">Your cart is empty</h2>
            <p className="mt-3 text-slate-600">Looks like you haven&apos;t added any products yet.</p>
            <Link
              href="/products"
              className="mt-8 inline-block rounded-lg bg-leaf px-8 py-3 font-semibold text-white transition-colors hover:bg-leaf/90"
            >
              Browse Products
            </Link>
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <div className="bg-navy py-16">
        <Container>
          <p className="eyebrow-light">Shopping Cart</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Your Cart</h1>
          <p className="mt-4 text-white/80">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </Container>
      </div>

      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="font-semibold text-navy">Cart Items</h2>
              </div>
              <ul className="divide-y divide-slate-100">
                {items.map((item) => (
                  <li key={item.product.id} className="p-6">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <Link
                        href={`/products/${item.product.id}`}
                        className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-mist"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-contain p-3"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex flex-1 flex-col">
                        <Link
                          href={`/products/${item.product.id}`}
                          className="font-semibold text-navy hover:text-leaf"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-sm text-slate-500">Part No: {item.product.partNo}</p>
                        <p className="mt-2 text-lg font-bold text-leaf">
                          {formatPrice(item.product.price)}
                        </p>

                        {/* Actions */}
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <div className="flex items-center rounded-lg border border-slate-200">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-4 py-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="min-w-[3rem] text-center font-semibold text-navy">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-4 py-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-sm text-red-500 hover:text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Line Total */}
                      <div className="text-right">
                        <p className="text-lg font-bold text-navy">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <p className="text-xs text-slate-500">excl. VAT</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-slate-100 px-6 py-4">
                <button
                  onClick={clearCart}
                  className="text-sm text-slate-500 hover:text-red-500 hover:underline"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy">Order Summary</h2>

              <dl className="mt-6 space-y-4">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Subtotal</dt>
                  <dd className="font-semibold text-navy">{formatPrice(getTotalPrice())}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">VAT (20%)</dt>
                  <dd className="font-semibold text-navy">{formatPrice(getTotalPrice() * 0.2)}</dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-4">
                  <dt className="text-lg font-bold text-navy">Total</dt>
                  <dd className="text-lg font-bold text-navy">{formatPrice(getTotalPrice() * 1.2)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-6 block rounded-lg bg-navy py-3 text-center font-semibold text-white transition-colors hover:bg-navy-700"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-4 text-center text-xs text-slate-500">
                Shipping calculated at checkout
              </p>

              <div className="mt-6 rounded-lg bg-mist p-4">
                <p className="text-sm font-semibold text-navy">Need Help?</p>
                <p className="mt-1 text-sm text-slate-600">
                  Contact us at{' '}
                  <a href="tel:+447955175210" className="text-leaf hover:underline">
                    +44 (0)7955175210
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
