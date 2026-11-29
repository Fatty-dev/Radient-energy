import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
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
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            <Image src="/images/jack.jpg" alt="Jack - Founder and CEO of Radiant Energy Systems" fill sizes="360px" className="object-cover" />
          </div>
          <div>
            <div className='flex items-center gap-4'>
            <h2 className="text-3xl font-bold">Jack</h2>
            <h2 className="text-3xl font-bold">Emmamuel</h2>
            </div>
            <p className="mt-1 text-sm font-semibold text-leaf">Founder and Chief Executive Officer</p>
            <div className="mt-5 space-y-4 text-slate-600">
              <p>Jack brings together engineering expertise, commercial strategy and clean-energy innovation leadership. His background spans conventional power systems, renewable energy technologies, hydrogen and electrification.</p>
              <p>He has led complex engineering and product development initiatives with global organisations including Bosch UK and Cummins, managing cross-functional teams, stakeholder partnerships and the introduction of next-generation energy solutions. His experience covers diesel and gas power generation, EV charging infrastructure, battery storage, hydrogen systems and low-carbon mobility.</p>
              <p>At Radiant, Jack is leading the development of scalable energy solutions designed to widen access to reliable, affordable and sustainable power infrastructure, particularly in underserved markets.</p>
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
