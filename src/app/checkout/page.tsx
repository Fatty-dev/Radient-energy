'use client';

import { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/data/products';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/site';

function CheckoutContent() {
  const searchParams = useSearchParams();
  const { items, getTotalPrice, hasHydrated } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    city: '',
    postcode: '',
    notes: '',
  });

  // Check if user canceled from Stripe
  useEffect(() => {
    if (searchParams.get('canceled') === 'true') {
      setError('Payment was canceled. Please try again when you\'re ready.');
    }
  }, [searchParams]);

  // Wait for hydration to prevent mismatch between server and client
  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-leaf border-t-transparent" />
        <p className="mt-4 text-slate-600">Loading cart...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <h2 className="text-2xl font-bold text-navy">Your cart is empty</h2>
        <p className="mt-3 text-slate-600">Add some products before checking out.</p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-lg bg-leaf px-8 py-3 font-semibold text-white transition-colors hover:bg-leaf/90"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Create Stripe Checkout session
      const response = await fetch('/api/checkout/create-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            productPartNo: item.product.partNo,
            quantity: item.quantity,
            unitPrice: item.product.price,
            image: item.product.image,
          })),
          customerEmail: formData.email,
          shippingAddress: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            company: formData.company || undefined,
            addressLine1: formData.address,
            city: formData.city,
            postcode: formData.postcode,
            country: 'United Kingdom',
          },
          notes: formData.notes || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (err) {
      console.error('Error creating checkout session:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  const subtotal = getTotalPrice();
  const vat = subtotal * 0.2;
  const total = subtotal + vat;

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-10 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Error Display */}
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Contact Information */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy">Contact Information</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-navy">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-navy">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-navy">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-navy">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="company" className="block text-sm font-medium text-navy">
                  Company (optional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy">Delivery Address</h2>
            <div className="mt-6 grid gap-4">
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-navy">
                  Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-navy">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                  />
                </div>
                <div>
                  <label htmlFor="postcode" className="block text-sm font-medium text-navy">
                    Postcode *
                  </label>
                  <input
                    type="text"
                    id="postcode"
                    name="postcode"
                    value={formData.postcode}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy">Additional Notes</h2>
            <div className="mt-6">
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                placeholder="Any special instructions or requirements..."
                className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 px-6 py-4">
              <h2 className="font-bold text-navy">Order Summary</h2>
            </div>

            <ul className="max-h-64 divide-y divide-slate-100 overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.product.id} className="flex gap-4 py-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-mist">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-contain p-2"
                    />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="line-clamp-2 text-sm font-medium text-navy">{item.product.name}</p>
                    <p className="text-sm font-semibold text-leaf">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-100 px-6 py-4">
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-slate-600">Subtotal</dt>
                  <dd className="font-semibold text-navy">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-slate-600">VAT (20%)</dt>
                  <dd className="font-semibold text-navy">{formatPrice(vat)}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-slate-600">Shipping</dt>
                  <dd className="font-semibold text-navy">Calculated after order</dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3">
                  <dt className="text-lg font-bold text-navy">Total</dt>
                  <dd className="text-lg font-bold text-navy">{formatPrice(total)}</dd>
                </div>
              </dl>
            </div>

            <div className="px-6 pb-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-leaf py-3 font-semibold text-white transition-colors hover:bg-leaf/90 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Redirecting to payment...
                  </span>
                ) : (
                  'Proceed to Payment'
                )}
              </button>
              <p className="mt-4 text-center text-xs text-slate-500">
                By placing your order, you agree to our terms of service and privacy policy.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg bg-mist p-4">
            <p className="text-sm font-semibold text-navy">Questions?</p>
            <p className="mt-1 text-sm text-slate-600">
              Call us at{' '}
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="text-leaf hover:underline">
                {siteConfig.phone}
              </a>{' '}
              or email{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-leaf hover:underline">
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <div className="bg-navy py-16">
        <Container>
          <Link href="/cart" className="text-sm text-white/70 hover:text-white">
            ← Back to Cart
          </Link>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Checkout</h1>
        </Container>
      </div>

      <Section>
        <Suspense fallback={
          <div className="mx-auto max-w-md py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-leaf border-t-transparent" />
            <p className="mt-4 text-slate-600">Loading checkout...</p>
          </div>
        }>
          <CheckoutContent />
        </Suspense>
      </Section>
    </>
  );
}
