import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { getIndustriesForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Industries', description: 'Energy and mobility infrastructure for the sectors that need it most.' };

export const revalidate = 0;

export default async function IndustriesPage() {
  const industries = await getIndustriesForDisplay();
  return (
    <>
      <PageHero eyebrow="Industries" title="Energy and mobility infrastructure for the sectors that need it most." intro="Radiant's concepts are being developed with specific operating environments in mind. Find your sector to see which are most relevant." />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i.title} className="card flex flex-col">
              <h2 className="text-xl font-bold leading-snug">{i.title}</h2>
              <p className="mt-3 flex-1 text-sm text-slate-600">{i.text}</p>
              <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Most relevant:{' '}
                {i.relevant.map((r, idx) => (
                  <span key={r.href}>
                    {idx > 0 && ' · '}
                    <span className="font-medium text-slate-700">{r.label}</span>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Working with us at this stage</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Early engagement shapes better infrastructure.</h2>
          </div>
          <div>
            <p className="text-slate-600">Because our projects are in development, organisations that engage now can influence how they are specified. We are particularly interested in hearing from potential site hosts, pilot partners and operators with a defined charging or power requirement.</p>
            <ArrowLink href="/contact?type=project" className="mt-5">Tell us about your requirement</ArrowLink>
          </div>
        </div>
      </Section>
    </>
  );
}
