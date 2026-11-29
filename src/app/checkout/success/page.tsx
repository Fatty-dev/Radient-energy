'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/site';

function OrderNumber() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order');

  if (!orderNumber) return null;

  return (
    <p className="mt-4 text-lg">
      <span className="text-slate-600">Order number: </span>
      <span className="font-bold text-navy">{orderNumber}</span>
    </p>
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
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-leaf/10">
            <svg className="h-12 w-12 text-leaf" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-3xl font-bold text-navy">Thank you for your order!</h2>

          <Suspense fallback={null}>
            <OrderNumber />
          </Suspense>

          <p className="mt-4 text-lg text-slate-600">
            We&apos;ve received your order and will be in touch shortly to confirm the details and arrange delivery.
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
                    You&apos;ll receive an email confirmation with your order details.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
                  2
                </span>
                <div>
                  <p className="font-semibold text-navy">Order Review</p>
                  <p className="text-sm text-slate-600">
                    Our team will review your order and contact you to confirm pricing and availability.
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
      </Section>
    </>
  );
}
