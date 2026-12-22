import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { ProjectsGrid } from '@/components/projects/ProjectsGrid';
import { getProjectsForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Our Projects', description: 'Projects and concepts in development: Radiant Parks and the ChargeRezQ family.' };

// Disable caching to always fetch fresh data
export const revalidate = 0;

export default async function ProjectsPage() {
  const projects = await getProjectsForDisplay();

  return (
    <>
      <PageHero eyebrow="Our projects" title="Projects and concepts in development." intro="Radiant's portfolio applies one integrated architecture at different scales, from a single carport to a full charging park." />
      <Section>
        <ProjectsGrid projects={projects} />
        <div className="mt-8 flex flex-col gap-4 rounded-md bg-mist p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold">Have a site or application in mind?</h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">We welcome conversations with site owners, fleet operators and public bodies about where these concepts could apply.</p>
          </div>
          <ArrowLink href="/contact?type=project" className="shrink-0">Discuss a project opportunity</ArrowLink>
        </div>
      </Section>
    </>
  );
}
