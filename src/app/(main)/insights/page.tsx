import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { images } from '@/data/images';
import { getInsightsForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Insights', description: 'Analysis and project updates from the Radiant team on the technologies and markets we work in.' };

export const revalidate = 0;

export default async function InsightsPage() {
  const insights = await getInsightsForDisplay();
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives on energy, infrastructure and mobility." intro="Analysis and project updates from the Radiant team on the technologies and markets we work in." />

      <Section>
        <p className="rounded-md bg-mist px-6 py-4 text-sm text-slate-600">Our first articles are in preparation. The topics below show what we plan to cover. Each will link to a full article on publication.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((i, idx) => (
            <article key={i.title} className="card flex flex-col overflow-hidden p-0">
              <div className="relative aspect-[16/9]">
                <Image src={images.insights[idx]} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow">{i.category}</p>
                <h2 className="mt-3 text-lg font-bold leading-snug">{i.title}</h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{i.summary}</p>
                <Badge tone="concept" className="mt-5 w-fit">{i.status}</Badge>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold">Media and speaking enquiries</h2>
            <p className="mt-1 text-sm text-slate-600">For comment, interviews or event invitations, contact the Radiant team.</p>
          </div>
          <ArrowLink href="/contact">Get in touch</ArrowLink>
        </div>
      </Section>
    </>
  );
}
