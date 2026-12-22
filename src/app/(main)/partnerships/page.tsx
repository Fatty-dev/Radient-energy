import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { engagementSteps } from '@/data/partnerships';
import { images } from '@/data/images';
import { getPartnershipsForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Partnerships', description: 'Build the next generation of energy infrastructure with us. Funding, technology, delivery and market partners.' };

export const revalidate = 0;

export default async function PartnershipsPage() {
  const pathways = await getPartnershipsForDisplay();
  return (
    <>
      <PageHero eyebrow="Partnerships" title="Build the next generation of energy infrastructure with us." intro="Radiant develops projects through collaboration. We are seeking funding, technology, delivery and market partners to take our concepts from development to deployment." />

      <section className="bg-white">
        <Container className="pt-14">
          <div className="relative aspect-[21/9] overflow-hidden rounded-md">
            <Image src={images.partnerships} alt="Radiant works with funding, technology, delivery and market partners" fill priority sizes="100vw" className="object-cover" />
          </div>
        </Container>
        <Container className="divide-y divide-slate-200">
          {pathways.map((p) => (
            <div key={p.id} id={p.id} className="grid scroll-mt-20 gap-8 py-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-leaf">{p.eyebrow}</p>
                <h2 className="mt-2 text-3xl font-bold leading-tight">{p.heading}</h2>
              </div>
              <div>
                <p className="text-slate-600">{p.intro}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                  {p.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {p.note && <p className="mt-4 text-xs text-slate-500">{p.note}</p>}
                <ArrowLink href={`/contact?type=${p.type}`} className="mt-5">{p.cta}</ArrowLink>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <Section tone="mist">
        <SectionHeading eyebrow="How engagement works" title="A clear route from first contact." />
        <div className="grid gap-5 md:grid-cols-3">
          {engagementSteps.map((s) => (
            <div key={s.number} className="card">
              <p className="text-xs font-semibold text-leaf">{s.number}</p>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
