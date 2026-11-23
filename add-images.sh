#!/usr/bin/env bash
set -e

# Work from either websitee/ or radiant-energy-systems/
if [ -d radiant-energy-systems ]; then cd radiant-energy-systems; fi
[ -f package.json ] || { echo "✖ Could not find the project. Run this from websitee/ or radiant-energy-systems/."; exit 1; }

echo "Adding images to $(pwd) ..."

# ── 1. Allow remote images ─────────────────────────────────────────────
cat > next.config.mjs <<'RADIANT_EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};
export default nextConfig;
RADIANT_EOF

# ── 2. Central image registry ──────────────────────────────────────────
#   Every image on the site is referenced from here. When you have the
#   real visuals from the brief, drop them in public/images/ and change
#   the value, e.g.  radiantParks: '/images/radiant-parks.jpg'
cat > src/data/images.ts <<'RADIANT_EOF'
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // ── Replace with exports from the brief ──────────────────────────────
  homeHero: u('photo-1509391366360-2e959784a276', 2000),      // solar array at sunset → /images/home-hero.jpg
  radiantParks: u('photo-1593941707882-a5bba14938c7'),         // EV charging bays      → /images/radiant-parks.jpg
  chargeRezQ: u('photo-1620714223084-8fcacc6dfd8d'),           // charger + vehicle     → /images/chargerezq.jpg
  chargeRezQCarport: u('photo-1508514177221-188b1cf16e9d'),    // solar canopy          → /images/chargerezq-carport.jpg

  // ── Supporting imagery (stock is fine long-term) ─────────────────────
  aboutCompany: u('photo-1581091226825-a6a2a5aee158'),
  partnerships: u('photo-1552664730-d307ca884978'),
  pillars: {
    'renewable-energy': u('photo-1509391366360-2e959784a276', 900),
    'storage-and-distributed-power': u('photo-1473341304170-971dccb5ac1e', 900),
    'ev-infrastructure': u('photo-1593941707882-a5bba14938c7', 900),
    'integrated-infrastructure': u('photo-1581091226825-a6a2a5aee158', 900),
  } as Record<string, string>,
  insights: [
    u('photo-1509391366360-2e959784a276', 900),
    u('photo-1620714223084-8fcacc6dfd8d', 900),
    u('photo-1473341304170-971dccb5ac1e', 900),
    u('photo-1508514177221-188b1cf16e9d', 900),
    u('photo-1466611653911-95081537e5b7', 900),
    u('photo-1593941707882-a5bba14938c7', 900),
  ],
};
RADIANT_EOF

# ── 3. Point project data at the registry ──────────────────────────────
if ! grep -q "from './images'" src/data/projects.ts; then
  printf "import { images } from './images';\n\n" | cat - src/data/projects.ts > /tmp/projects.ts && mv /tmp/projects.ts src/data/projects.ts
fi
perl -pi -e "s#image: '/images/radiant-parks\.(svg|jpg)'#image: images.radiantParks#; s#image: '/images/chargerezq\.(svg|jpg)'#image: images.chargeRezQ#; s#image: '/images/chargerezq-carport\.(svg|jpg)'#image: images.chargeRezQCarport#" src/data/projects.ts

# ── 4. Logo closer to the brief (leaf + bolt in a green ring) ──────────
cat > src/components/icons.tsx <<'RADIANT_EOF'
import type { SVGProps } from 'react';

export type IconName = 'sun' | 'battery' | 'charger' | 'network';

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="7" y="4" width="10" height="17" rx="2" />
          <path d="M10 2h4M13 9l-2.5 4H13l-1.5 4" />
        </svg>
      );
    case 'charger':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="4" y="3" width="11" height="18" rx="2" />
          <rect x="7" y="6" width="5" height="4" rx="0.8" />
          <path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0v-5" />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><circle cx="12" cy="12" r="2.5" />
          <path d="M6.5 6.5l3.7 3.7M17.5 6.5l-3.7 3.7M6.5 17.5l3.7-3.7M17.5 17.5l-3.7-3.7" />
        </svg>
      );
  }
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <svg viewBox="0 0 40 40" width={38} height={38} aria-hidden="true">
        <path d="M8 30A15 15 0 1 1 32 30" fill="none" stroke="#2F9E3F" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 30l-3 4h7z" fill="#2F9E3F" />
        <path d="M12 26c0-9 7-15 17-15-1 10-7 16-17 15z" fill="#2F9E3F" />
        <path d="M24 12l-8 12h5l-3 8 9-13h-5z" fill="#9BE23A" />
      </svg>
      <span className="font-display text-[11px] font-bold leading-[1.1] text-navy">
        Radiant<br />Energy<br />Systems
      </span>
    </span>
  );
}
RADIANT_EOF

# ── 5. Home page (hero photo + insight thumbnails) ─────────────────────
cat > src/app/page.tsx <<'RADIANT_EOF'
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
import { pillars, systemFlow, challenges } from '@/data/solutions';
import { featuredProject, secondaryProjects } from '@/data/projects';
import { homeIndustries } from '@/data/industries';
import { homePathways } from '@/data/partnerships';
import { insights } from '@/data/insights';
import { images } from '@/data/images';

const facts = [
  { label: 'Based in', value: 'United Kingdom' },
  { label: 'Market interests', value: 'UK, Nigeria, China and wider international markets' },
  { label: 'Focus', value: 'Energy, storage and mobility, integrated' },
];

export default function HomePage() {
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
        <div className="relative h-56 w-full overflow-hidden bg-navy-700 sm:h-72 md:h-96">
          <Image src={images.homeHero} alt="Solar array, battery storage container and EV charger at sunset" fill priority sizes="100vw" className="object-cover" />
          <svg className="absolute inset-x-0 top-0 h-20 w-full md:h-32" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="wave" x1="0" x2="1"><stop offset="0" stopColor="#9BE23A" /><stop offset="1" stopColor="#2F9E3F" /></linearGradient></defs>
            <path d="M0 0h1440v20c-260 70-520 90-800 60S260 40 0 110z" fill="url(#wave)" opacity=".9" />
          </svg>
          <svg className="absolute inset-x-0 bottom-0 h-16 w-full md:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100V60c300-60 600-40 900 0s400 30 540 0v40z" fill="#2F9E3F" opacity=".85" />
          </svg>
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
        <div className="grid overflow-hidden rounded-md bg-navy text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <Badge tone="project" className="w-fit">Featured · {featuredProject.statusLabel}</Badge>
            <h3 className="mt-4 text-3xl font-bold text-white">{featuredProject.name}</h3>
            <p className="mt-3 text-slate-200">{featuredProject.homeSummary}</p>
            <ArrowLink href={`/projects/${featuredProject.slug}`} light className="mt-5">View {featuredProject.name}</ArrowLink>
          </div>
          <Figure src={featuredProject.image} alt={featuredProject.imageAlt} placeholder={featuredProject.imagePlaceholder} className="p-4 lg:p-6" aspect="aspect-[4/3]" />
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {secondaryProjects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-md border border-slate-200 bg-white transition-shadow hover:shadow-md">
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
RADIANT_EOF

# ── 6. About page (company banner) ─────────────────────────────────────
cat > src/app/about/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Placeholder } from '@/components/ui/Placeholder';
import { images } from '@/data/images';

export const metadata: Metadata = { title: 'About Us', description: 'Radiant Energy Systems Ltd develops technology and infrastructure concepts that bring renewable generation, energy storage and electric mobility together.' };

const visionPillars = [
  { title: 'Cleaner', text: 'Renewable generation at the centre of every concept, reducing reliance on fossil-fuelled power.' },
  { title: 'More resilient', text: 'Storage and intelligent management so that supply holds up when the grid is constrained or absent.' },
  { title: 'More accessible', text: 'Solutions designed to scale into markets and locations that conventional infrastructure underserves.' },
];

const howWeWork = [
  { n: '01', title: 'Engineering', text: 'We define the system: what generates, what stores, what controls and what the site actually needs.' },
  { n: '02', title: 'Technology partnerships', text: 'We work with manufacturers and suppliers to select and integrate the right technologies for each application.' },
  { n: '03', title: 'Project development', text: 'We take concepts through feasibility and design towards sites, permissions and a deliverable scheme.' },
  { n: '04', title: 'Commercial collaboration', text: 'We bring together investors, delivery partners and customers around a shared commercial case.' },
];

const markets = [
  { title: 'United Kingdom', text: "Radiant's home base and the centre of its engineering and commercial activity." },
  { title: 'Nigeria', text: 'Location of the Radiant Park Odo-Egiri development concept in Epe, Lagos.' },
  { title: 'China', text: 'A market of interest for technology and commercial relationships. [CONFIRM SCOPE OF ACTIVITY]' },
  { title: 'Wider international', text: 'Open to distributors and strategic partners in other markets where the same challenges apply.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A clean-energy company built around integration." intro="Radiant Energy Systems Ltd develops technology and infrastructure concepts that bring renewable generation, energy storage and electric mobility together." />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">The company</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Practical answers to energy and mobility problems.</h2>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Radiant is a UK-based clean-energy technology and infrastructure development company. We focus on integrated solutions across renewable generation, solar photovoltaics, battery energy storage, electric vehicle charging, distributed power, hybrid energy systems, intelligent energy management and sustainable mobility infrastructure.</p>
            <p>We start with a problem: a site without dependable power, a fleet without charging, a community the grid reaches poorly. We then develop a practical, scalable response through engineering, technology partnerships, project development and commercial collaboration.</p>
            <p>Our geographical interests include the United Kingdom, Nigeria, China and wider international markets.</p>
          </div>
        </div>
        <div className="relative mt-12 aspect-[21/9] overflow-hidden rounded-md">
          <Image src={images.aboutCompany} alt="Engineering and project development at Radiant" fill sizes="100vw" className="object-cover" />
        </div>
      </Section>

      <Section tone="mist">
        <p className="eyebrow">Our vision</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl">To help accelerate the transition towards a cleaner, more resilient and accessible energy future through innovative technology and integrated infrastructure.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visionPillars.map((v) => (
            <div key={v.title} className="card">
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="From challenge to deliverable concept." />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howWeWork.map((s) => (
            <div key={s.n} className="border-t-[3px] border-leaf pt-5">
              <p className="text-xs font-semibold text-slate-500">{s.n}</p>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-md bg-mist p-7">
          <h3 className="text-lg font-bold">Where we are today</h3>
          <p className="mt-2 text-sm text-slate-600">Radiant&apos;s projects are at concept, feasibility and development stages. We are building the technology, delivery and funding relationships needed to take them forward, and we describe each project&apos;s status plainly on its own page.</p>
        </div>
      </Section>

      <Section tone="mist">
        <p className="eyebrow">Leadership</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16">
          <Placeholder label="[PORTRAIT TO BE SUPPLIED: Emmanuel Jack]" className="aspect-[4/5]" />
          <div>
            <h2 className="text-3xl font-bold">Emmanuel Jack</h2>
            <p className="mt-1 text-sm font-semibold text-leaf">Founder and Chief Executive Officer</p>
            <div className="mt-5 space-y-4 text-slate-600">
              <p>Emmanuel brings together engineering expertise, commercial strategy and clean-energy innovation leadership. His background spans conventional power systems, renewable energy technologies, hydrogen and electrification.</p>
              <p>He has led complex engineering and product development initiatives with global organisations including Bosch UK and Cummins, managing cross-functional teams, stakeholder partnerships and the introduction of next-generation energy solutions. His experience covers diesel and gas power generation, EV charging infrastructure, battery storage, hydrogen systems and low-carbon mobility.</p>
              <p>At Radiant, Emmanuel is leading the development of scalable energy solutions designed to widen access to reliable, affordable and sustainable power infrastructure, particularly in underserved markets.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Markets" title="UK-based, internationally focused." />
        <div className="grid gap-8 border-y border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((m) => (
            <div key={m.title}>
              <h3 className="text-lg font-bold">{m.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
RADIANT_EOF

# ── 7. Solutions page (image per pillar) ───────────────────────────────
cat > src/app/solutions/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labelDefinitions, pillars } from '@/data/solutions';
import { getProject } from '@/data/projects';
import { images } from '@/data/images';

export const metadata: Metadata = { title: 'Our Solutions', description: 'Four technology areas, designed to work as one: renewable energy, storage and distributed power, EV infrastructure and integrated energy infrastructure.' };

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

export default function SolutionsPage() {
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
        <p className="mt-6 text-sm text-slate-500">Radiant does not currently present any item on this site as a commercially operational offering.</p>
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
                      <Link href={`/projects/${slug}`} className="font-medium text-link underline">{proj.name}</Link>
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
RADIANT_EOF

# ── 8. Insights page (thumbnails) ──────────────────────────────────────
cat > src/app/insights/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { insights } from '@/data/insights';
import { images } from '@/data/images';

export const metadata: Metadata = { title: 'Insights', description: 'Analysis and project updates from the Radiant team on the technologies and markets we work in.' };

export default function InsightsPage() {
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
RADIANT_EOF

# ── 9. Partnerships page (banner) ──────────────────────────────────────
cat > src/app/partnerships/page.tsx <<'RADIANT_EOF'
import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { pathways, engagementSteps } from '@/data/partnerships';
import { images } from '@/data/images';

export const metadata: Metadata = { title: 'Partnerships', description: 'Build the next generation of energy infrastructure with us. Funding, technology, delivery and market partners.' };

export default function PartnershipsPage() {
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
RADIANT_EOF

echo ""
echo "✔ Images added."
echo "  Now restart the dev server:  Ctrl+C  then  npm run dev"