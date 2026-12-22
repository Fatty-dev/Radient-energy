import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { enquiryTypes, siteConfig } from '@/data/site';
import { getSiteSettings } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Contact', description: 'Start a conversation with Radiant about investment, technology or projects.' };

export const revalidate = 0;

export default async function ContactPage() {
  const settings = await getSiteSettings();

  // Use database settings or fall back to static config
  const site = settings ? {
    name: settings.name,
    address: settings.address,
    email: settings.email,
    phone: settings.phone,
    linkedin: settings.linkedin || siteConfig.linkedin,
  } : siteConfig;

  return (
    <>
      <PageHero eyebrow="Contact" title="Start a conversation with Radiant." intro="Whether you are an investor, a technology supplier, a delivery partner or an organisation with a project in mind, tell us a little and we will direct your enquiry to the right person." />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold">Enquiry pathways</h2>
            <p className="mt-2 text-sm text-slate-600">Choosing an enquiry type on the form routes your message. Each pathway is described on our Partnerships page.</p>
            <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {enquiryTypes.map((t) => (
                <li key={t.value} className="py-4">
                  <p className="font-semibold text-navy">{t.label}</p>
                  <p className="text-sm text-slate-500">{t.audience}</p>
                </li>
              ))}
            </ul>
            <address className="mt-8 rounded-md bg-mist p-6 not-italic">
              <p className="font-bold text-navy">{site.name}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                <li>{site.address}</li>
                <li><a href={`mailto:${site.email}`} className="text-link hover:underline">{site.email}</a></li>
                <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-link hover:underline">{site.phone}</a></li>
                <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">LinkedIn</a></li>
              </ul>
            </address>
          </div>

          <div className="card p-8">
            <h2 className="mb-6 text-2xl font-bold">Enquiry form</h2>
            <Suspense fallback={<p className="text-sm text-slate-500">Loading form…</p>}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </Section>
    </>
  );
}
