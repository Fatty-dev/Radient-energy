import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/cn';
import { odoEgiri } from '@/data/projects';
import { getProjectBySlugForDisplay, getProjectsForDisplay } from '@/lib/supabase/queries';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Figure } from '@/components/ui/Figure';
import { Placeholder } from '@/components/ui/Placeholder';
import { StatusPanel } from '@/components/sections/StatusPanel';
import { ApplicationsList } from '@/components/sections/ApplicationsList';
import { RelatedConcepts } from '@/components/sections/RelatedConcepts';

// Disable caching to always fetch fresh data
export const revalidate = 0;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlugForDisplay(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await getProjectBySlugForDisplay(slug);
  if (!project) notFound();

  // Get all projects for the ChargeRezQ family section
  const allProjects = await getProjectsForDisplay();
  const getProject = (s: string) => allProjects.find((p) => p.slug === s);

  const isParks = project.slug === 'radiant-parks';
  const isRezQ = project.slug === 'chargerezq-mobile' || project.slug === 'chargerezq-platform';
  const imageFirst = project.slug === 'chargerezq-carport';
  const cols = project.combines.items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <PageHero
        top={<Link href="/projects" className="hover:text-white">← Our Projects</Link>}
        badge={<Badge tone={project.status}>{project.statusLabel}</Badge>}
        title={project.name}
        intro={project.tagline}
      />

      {/* Concept */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={cn(imageFirst && 'lg:order-2')}>
            {isRezQ && (
              <Image
                src="/images/charge12.jpg"
                alt="ChargeRezQ"
                width={180}
                height={60}
                className="mb-5"
              />
            )}
            <p className="eyebrow">{project.isConcept === false ? 'The product' : 'The concept'}</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{project.concept.heading}</h2>
            <div className="mt-5 space-y-4 text-slate-600">
              {project.concept.paragraphs.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <Figure
            src={project.image}
            alt={project.imageAlt}
            placeholder={project.imagePlaceholder}
            caption={project.image && !isRezQ ? 'Concept visualisation. Final design may differ.' : undefined}
            className={cn(imageFirst && 'lg:order-1')}
          />
        </div>
      </Section>

      {/* Combines */}
      <Section tone="mist">
        <SectionHeading eyebrow={project.combines.eyebrow} title={project.combines.heading} />
        <div className={cn('grid gap-5', cols)}>
          {project.combines.items.map((item) => (
            <div key={item.title} className={cn('rounded-b-md border-t-[3px] bg-white p-6', item.accent === 'navy' ? 'border-navy' : 'border-leaf')}>
              <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Radiant Park Odo-Egiri */}
      {isParks && (
        <Section tone="navy" className="!bg-navy-700">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Badge tone="project">{odoEgiri.badge}</Badge>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{odoEgiri.name}</h2>
              <p className="mt-2 text-sm font-semibold text-lime">{odoEgiri.location}</p>
              <div className="mt-5 space-y-4 text-slate-200">
                {odoEgiri.paragraphs.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
            <Placeholder light label={odoEgiri.visualPlaceholder} className="min-h-[280px]" />
          </div>
          <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {odoEgiri.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow !text-slate-300">{f.label}</dt>
                <dd className="mt-1 font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* Applications + status */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-16">
          <div>
            <p className="eyebrow">Potential applications</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{project.applications.heading}</h2>
            {project.applications.intro && <p className="mt-4 text-sm text-slate-600">{project.applications.intro}</p>}
            <div className="mt-6"><ApplicationsList items={project.applications.items} /></div>
            {project.applications.note && <p className="mt-4 text-sm text-slate-500">{project.applications.note}</p>}
          </div>
          <StatusPanel {...project.statusPanel} href={`/contact?type=project&project=${project.slug}`} />
        </div>
      </Section>

      {/* ChargeRezQ family */}
      {isRezQ && (
        <Section tone="navy">
          <SectionHeading light eyebrow="The ChargeRezQ family" title="One name, extending from mobile to fixed." intro="Two further concepts carry the ChargeRezQ approach into permanent installations." />
          <div className="grid gap-5 md:grid-cols-2">
            {['chargerezq-carport', 'chargerezq-energyhub'].map((s) => {
              const p = getProject(s);
              if (!p) return null;
              return (
                <Link key={s} href={`/projects/${s}`} className="rounded-md border border-white/15 p-6 transition-colors hover:bg-white/5">
                  <h3 className="text-lg font-bold text-white">{p.name} <span aria-hidden="true">→</span></h3>
                  <p className="mt-2 text-sm text-slate-300">{p.homeSummary}</p>
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      <RelatedConcepts slugs={project.related} />
    </>
  );
}
