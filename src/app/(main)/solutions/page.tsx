import type { Metadata } from 'next';
import Image from 'next/image';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labelDefinitions } from '@/data/solutions';
import { images } from '@/data/images';
import { getPillarsForDisplay, getProjectsForDisplay } from '@/lib/supabase/queries';

export const metadata: Metadata = { title: 'Our Solutions', description: 'Four technology areas, designed to work as one: renewable energy, storage and distributed power, EV infrastructure and integrated energy infrastructure.' };

export const revalidate = 0;

const sources = [
  { label: 'Source', title: 'Solar PV generation' },
  { label: 'Source and sink', title: 'Battery energy storage' },
  { label: 'Where available', title: 'Grid or distributed generation', dashed: true },
];
const loads = [
  { label: 'Load', title: 'EV charging' },
  { label: 'Load', title: 'Buildings and site operations' },
  { label: 'Load', title: 'Mobile and remote power' },
];

export default async function SolutionsPage() {
  const pillars = await getPillarsForDisplay();
  const projects = await getProjectsForDisplay();
  const getProject = (slug: string) => projects.find((p) => p.slug === slug);
  return (
    <>
      <PageHero eyebrow="Our solutions" title="Four technology areas, designed to work as one." intro="Radiant organises its work around four pillars. Each is valuable alone. The greater value comes from combining them into integrated energy and mobility infrastructure.">
        <div className="mt-8 flex flex-wrap gap-2">
          {pillars.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/40 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">{p.shortTitle}</a>
          ))}
        </div>
      </PageHero>

      <Section tone="mist">
        <h2 className="text-2xl font-bold">How we describe our work</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">Radiant is a developing business. So that partners and investors can judge maturity accurately, every item on this site carries one of four labels.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {labelDefinitions.map((l) => (
            <div key={l.tone} className="card">
              <Badge tone={l.tone}>{l.label}</Badge>
              <p className="mt-3 text-sm text-slate-600">{l.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {pillars.map((p, i) => (
        <Section key={p.slug} id={p.slug} tone={i % 2 === 0 ? 'white' : 'mist'} className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-leaf">Pillar {p.number}</p>
              <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{p.title}</h2>
              <Badge tone={p.tone} className="mt-4">{p.toneLabel}</Badge>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-md">
                <Image src={images.pillars[p.slug]} alt={p.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div>
              <p className="text-slate-600">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className={cn('tag', i % 2 !== 0 && 'bg-white')}>{t}</span>)}
              </div>
              <div className="mt-6 border-l-[3px] border-leaf pl-4 text-sm text-slate-600">
                <span className="font-semibold text-navy">How it connects.</span> {p.connects}
              </div>
              <p className="mt-5 text-sm text-slate-600">
                Seen in:{' '}
                {p.seenIn.map((slug, idx) => {
                  const proj = getProject(slug);
                  return proj ? (
                    <span key={slug}>
                      {idx > 0 && ' · '}
                      <span className="font-medium text-navy">{proj.name}</span>
                    </span>
                  ) : null;
                })}
              </p>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="navy">
        <SectionHeading light eyebrow="The integrated system" title="One architecture, many applications." intro="A simplified view of how the pillars combine. Individual projects vary in scale and configuration." />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4">
            {sources.map((s) => (
              <div key={s.title} className={cn('rounded-md border p-5', s.dashed ? 'border-dashed border-white/40' : 'border-white/15')}>
                <p className="eyebrow-light">{s.label}</p>
                <p className="mt-1 font-semibold text-white">{s.title}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center rounded-md bg-lime p-7 text-navy">
            <p className="eyebrow !text-navy/70">Control layer</p>
            <p className="mt-2 font-display text-2xl font-bold">Intelligent energy management</p>
            <p className="mt-3 text-sm">Balances every source against every load, prioritising clean energy and availability.</p>
          </div>
          <div className="grid gap-4">
            {loads.map((l) => (
              <div key={l.title} className="rounded-md border border-white/15 p-5">
                <p className="eyebrow-light">{l.label}</p>
                <p className="mt-1 font-semibold text-white">{l.title}</p>
              </div>
            ))}
          </div>
        </div>
        <Button href="/projects" variant="outlineLight" className="mt-8">See how this applies in our projects</Button>
      </Section>
    </>
  );
}
