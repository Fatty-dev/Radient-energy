import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Figure } from '@/components/ui/Figure';
import { Icon } from '@/components/icons';
import { images } from '@/data/images';
import {
  getFeaturedProjectForDisplay,
  getSecondaryProjectsForDisplay,
  getPillarsForDisplay,
  getSystemFlowForDisplay,
  getChallengesForDisplay,
  getHomeIndustries,
  getHomePartnerships,
  getInsightsForDisplay,
} from '@/lib/supabase/queries';

// Disable caching to always fetch fresh data
export const revalidate = 0;

const facts = [
  { label: 'Based in', value: 'United Kingdom' },
  { label: 'Market interests', value: 'UK, Nigeria, China and wider international markets' },
  { label: 'Focus', value: 'Energy, storage and mobility, integrated' },
];

export default async function HomePage() {
  const [
    featuredProject,
    secondaryProjects,
    pillars,
    systemFlow,
    challenges,
    homeIndustries,
    homePathways,
    insights,
  ] = await Promise.all([
    getFeaturedProjectForDisplay(),
    getSecondaryProjectsForDisplay(),
    getPillarsForDisplay(),
    getSystemFlowForDisplay(),
    getChallengesForDisplay(),
    getHomeIndustries(),
    getHomePartnerships(),
    getInsightsForDisplay(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white">
        <Container className="py-20 md:py-28">
          <p className="eyebrow-light">Clean-energy technology and infrastructure development</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:text-6xl">Powering a More Sustainable Future.</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-200">Developing integrated energy solutions, smarter infrastructure and sustainable mobility systems for a changing world.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects" variant="accent">Explore our projects</Button>
            <Button href="/partnerships" variant="outlineLight">Partner with Radiant</Button>
          </div>
        </Container>
        <div className="relative h-48 w-full overflow-hidden sm:h-64 md:h-80 lg:h-96">
          <Image
            src={images.homeHero}
            alt="Solar array, battery storage container and EV charger"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>
      </section>

      {/* Facts */}
      <section className="border-b border-slate-200 bg-mist">
        <Container className="grid gap-6 py-8 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label}>
              <p className="eyebrow !text-slate-500">{f.label}</p>
              <p className="mt-1 font-semibold text-navy">{f.value}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Who we are */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">An integrated approach to energy and mobility infrastructure.</h2>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Radiant Energy Systems Ltd is a UK-based clean-energy technology and infrastructure development company. We identify energy and mobility challenges and develop practical, scalable solutions through engineering, technology partnerships, project development and commercial collaboration.</p>
            <p>Our work spans renewable generation, battery energy storage, electric vehicle charging and intelligent energy management, with a particular interest in how these technologies perform when they are designed to work together.</p>
            <ArrowLink href="/about">About Radiant</ArrowLink>
          </div>
        </div>
      </Section>

      {/* Challenges */}
      <Section tone="mist">
        <SectionHeading eyebrow="The challenges we work on" title="Clean technology exists. Joining it up is the hard part." />
        <div className="grid gap-5 md:grid-cols-3">
          {challenges.map((c) => (
            <div key={c.title} className="card">
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pillars */}
      <Section>
        <SectionHeading eyebrow="What we do" title="Four pillars, one integrated system." action={{ label: 'All solutions', href: '/solutions' }} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <Link key={p.slug} href={`/solutions#${p.slug}`} className="pillar-card transition-colors hover:bg-mist-200">
              <Icon name={p.icon} className="text-leaf" />
              <h3 className="mt-4 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.homeSummary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* How it fits */}
      <Section tone="navy">
        <SectionHeading light eyebrow="How it fits together" title="Generate, store, manage, deliver." intro="The same building blocks underpin each of our developing projects. What changes is the scale and the application." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {systemFlow.map((s) => (
            <div key={s.step} className="rounded-md border border-white/15 p-6">
              <p className="text-xs font-semibold text-lime">{s.step}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section>
        <SectionHeading eyebrow="Projects and concepts in development" title="Where the thinking becomes infrastructure." intro="Each of the following is under development. None is presented as a commercially operational product, and every page states what is still being defined." />
        {featuredProject && (
          <div className="grid overflow-hidden rounded-md bg-navy text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center p-8 lg:p-10">
              <Badge tone="project" className="w-fit">Featured · {featuredProject.statusLabel}</Badge>
              <h3 className="mt-4 text-3xl font-bold text-white">{featuredProject.name}</h3>
              <p className="mt-3 text-slate-200">{featuredProject.homeSummary}</p>
              <ArrowLink href={`/projects/${featuredProject.slug}`} light className="mt-5">View {featuredProject.name}</ArrowLink>
            </div>
            <Figure src={featuredProject.image} alt={featuredProject.imageAlt} placeholder={featuredProject.imagePlaceholder} className="p-4 lg:p-6" aspect="aspect-[4/3]" />
          </div>
        )}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {secondaryProjects.map((p, idx) => (
            <Link key={`${p.slug}-${idx}`} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-md border border-slate-200 bg-white transition-shadow hover:shadow-md">
              <Figure src={p.image} alt={p.imageAlt} placeholder={`[VISUALISATION TO BE SUPPLIED: ${p.imagePlaceholder}]`} aspect="aspect-[16/10]" className="[&>div]:rounded-none [&>div]:rounded-t-md" />
              <div className="p-6">
                <Badge tone={p.status}>{p.statusLabel}</Badge>
                <h3 className="mt-3 text-lg font-bold group-hover:text-link">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.homeSummary}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Built for the organisations that power, move and host.</h2>
            <p className="mt-4 text-slate-600">Our concepts are being shaped around the needs of the sectors most affected by the shift to cleaner energy and electric mobility.</p>
            <ArrowLink href="/industries" className="mt-5">See industries</ArrowLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {homeIndustries.map((i) => (
              <Link key={i} href="/industries" className="card py-5 text-sm font-semibold text-navy hover:border-navy/40">{i}</Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Partnerships */}
      <Section>
        <SectionHeading eyebrow="Partnerships" title="Infrastructure is built in partnership." intro="Radiant is seeking organisations that can help take its projects from concept to delivery. Choose the pathway that fits you." />
        <div className="grid gap-8 border-y border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {homePathways.map((p) => (
            <Link key={p.href} href={p.href} className="group">
              <h3 className="text-base font-bold group-hover:text-link">{p.title} <span aria-hidden="true">→</span></h3>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section tone="navy">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow-light">Our vision</p>
          <p className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">To help accelerate the transition towards a cleaner, more resilient and accessible energy future through innovative technology and integrated infrastructure.</p>
        </div>
      </Section>

      {/* Insights */}
      <Section>
        <SectionHeading eyebrow="Insights" title="Perspectives on energy and mobility." action={{ label: 'All insights', href: '/insights' }} />
        <div className="grid gap-5 md:grid-cols-3">
          {insights.slice(0, 3).map((i, idx) => (
            <Link key={i.title} href="/insights" className="card overflow-hidden p-0 hover:border-navy/40">
              <div className="relative aspect-[16/9]">
                <Image src={images.insights[idx]} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500">{i.category} · {i.status}</p>
                <h3 className="mt-3 text-lg font-bold leading-snug">{i.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
