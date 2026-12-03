'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/site';
import { useCartStore } from '@/store/cart';

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const orderNumber = searchParams.get('order');
  const { clearCart, items } = useCartStore();
  const [hasCleared, setHasCleared] = useState(false);

  // Clear cart when arriving from successful Stripe payment
  useEffect(() => {
    if (sessionId && items.length > 0 && !hasCleared) {
      clearCart();
      setHasCleared(true);
    }
  }, [sessionId, items.length, clearCart, hasCleared]);

  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-leaf/10">
        <svg className="h-12 w-12 text-leaf" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-3xl font-bold text-navy">Thank you for your order!</h2>

      {orderNumber && (
        <p className="mt-4 text-lg">
          <span className="text-slate-600">Order number: </span>
          <span className="font-bold text-navy">{orderNumber}</span>
        </p>
      )}

      {sessionId && (
        <p className="mt-2 text-sm text-slate-500">
          Payment confirmed
        </p>
      )}

      <p className="mt-4 text-lg text-slate-600">
        We&apos;ve received your order and payment. You&apos;ll receive a confirmation email shortly.
      </p>

      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-8 text-left">
        <h3 className="text-lg font-bold text-navy">What happens next?</h3>
        <ul className="mt-4 space-y-4">
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
              1
            </span>
            <div>
              <p className="font-semibold text-navy">Order Confirmation</p>
              <p className="text-sm text-slate-600">
                You&apos;ll receive an email confirmation with your order details and receipt.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
              2
            </span>
            <div>
              <p className="font-semibold text-navy">Order Processing</p>
              <p className="text-sm text-slate-600">
                Our team will process your order and prepare it for delivery.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
              3
            </span>
            <div>
              <p className="font-semibold text-navy">Delivery Arrangement</p>
              <p className="text-sm text-slate-600">
                We&apos;ll arrange a suitable delivery date and provide shipping details.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
              4
            </span>
            <div>
              <p className="font-semibold text-navy">Installation (if required)</p>
              <p className="text-sm text-slate-600">
                If you need installation services, we&apos;ll coordinate with our certified installers.
              </p>
            </div>
          </li>
        </ul>
      </div>

      <div className="mt-10 rounded-xl bg-mist p-6">
        <p className="font-semibold text-navy">Need to get in touch?</p>
        <p className="mt-2 text-sm text-slate-600">
          Call us at{' '}
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="font-semibold text-leaf hover:underline">
            {siteConfig.phone}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-leaf hover:underline">
            {siteConfig.email}
          </a>
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link
          href="/products"
          className="rounded-lg bg-leaf px-8 py-3 font-semibold text-white transition-colors hover:bg-leaf/90"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-slate-200 px-8 py-3 font-semibold text-navy transition-colors hover:bg-slate-50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <>
      <div className="bg-navy py-16">
        <Container>
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">Order Received</h1>
        </Container>
      </div>

      <Section>
        <Suspense fallback={
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-leaf/10">
              <svg className="h-12 w-12 animate-spin text-leaf" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
            <p className="text-slate-600">Loading order details...</p>
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </Section>
    </>
  );
}
