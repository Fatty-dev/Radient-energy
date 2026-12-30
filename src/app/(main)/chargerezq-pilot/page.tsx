import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PilotRegistrationForm } from '@/components/forms/PilotRegistrationForm';

export const metadata: Metadata = {
  title: 'ChargeRezQ Pilot & Demonstration | Radiant Energy Systems',
  description: 'Register your interest for a ChargeRezQ autonomous mobile charging demonstration or site pilot. Bring on-demand EV charging to your site.',
  openGraph: {
    title: 'ChargeRezQ Pilot & Demonstration',
    description: 'Register your interest for a ChargeRezQ autonomous mobile charging demonstration or site pilot.',
    type: 'website',
  },
};

const benefits = [
  {
    title: 'Grid constraints solved',
    description: 'Overcome limited fixed charger capacity without costly infrastructure upgrades.',
  },
  {
    title: 'Peak demand flexibility',
    description: 'Handle temporary or seasonal charging spikes with on-demand mobile units.',
  },
  {
    title: 'Reduce vehicle downtime',
    description: 'Bring the charger to the vehicle, keeping your fleet operational.',
  },
  {
    title: 'Test before you invest',
    description: 'Evaluate autonomous mobile charging before committing to capital expenditure.',
  },
];

export default function ChargeRezQPilotPage() {
  return (
    <>
      <PageHero
        eyebrow="ChargeRezQ"
        title="Bring On-Demand EV Charging to Your Site"
        intro="Register your interest for a ChargeRezQ autonomous mobile charging demonstration or site pilot. Our team will review your requirements and confirm feasibility within 7 business days."
      />

      {/* Benefits Section */}
      <Section tone="mist">
        <SectionHeading
          eyebrow="Why ChargeRezQ"
          title="Flexible charging, wherever you need it"
          intro="ChargeRezQ delivers autonomous mobile charging that adapts to your operational needs — no grid upgrades, no fixed infrastructure constraints."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-md bg-white p-6 shadow-sm">
              <h3 className="font-bold text-navy">{benefit.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Main Form Section */}
      <Section id="register">
        <div className="mx-auto max-w-3xl">
          <div className="card p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-bold text-navy">Pilot Registration Form</h2>
            <Suspense fallback={<p className="text-sm text-slate-500">Loading form...</p>}>
              <PilotRegistrationForm />
            </Suspense>
          </div>
        </div>
      </Section>

      {/* What Happens Next */}
      <Section tone="navy">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-light">What happens next</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            From registration to demonstration
          </h2>
          <div className="mt-10 grid gap-8 text-left sm:grid-cols-3">
            <div className="rounded-md border border-slate-600 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-sm font-bold text-navy">1</span>
              <h3 className="mt-3 font-bold text-white">Review</h3>
              <p className="mt-2 text-sm text-slate-300">
                Our team reviews your requirements and assesses feasibility within 7 business days.
              </p>
            </div>
            <div className="rounded-md border border-slate-600 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-sm font-bold text-navy">2</span>
              <h3 className="mt-3 font-bold text-white">Discussion</h3>
              <p className="mt-2 text-sm text-slate-300">
                We arrange an introductory call to understand your specific challenges and site requirements.
              </p>
            </div>
            <div className="rounded-md border border-slate-600 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-sm font-bold text-navy">3</span>
              <h3 className="mt-3 font-bold text-white">Demonstration</h3>
              <p className="mt-2 text-sm text-slate-300">
                If suitable, we arrange a live demonstration or pilot programme at your site.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
