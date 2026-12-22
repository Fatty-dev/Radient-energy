import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { Container } from '@/components/ui/Container';
import { getSiteSettings, getProjectsForDisplay } from '@/lib/supabase/queries';

const company = [
  { href: '/about', label: 'About Us' },
  { href: '/solutions', label: 'Our Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/insights', label: 'Insights' },
];

export async function Footer() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getProjectsForDisplay(),
  ]);

  // Use database settings or fall back to static config
  const site = settings ? {
    name: settings.name,
    tagline: settings.tagline,
    address: settings.address,
    email: settings.email,
    phone: settings.phone,
    disclaimer: settings.disclaimer || siteConfig.disclaimer,
    year: settings.year,
    jurisdiction: settings.jurisdiction,
    companyNumber: settings.company_number,
  } : siteConfig;

  // Filter to only show projects that are in development (not "Ready")
  const developmentProjects = projects.filter((p) => p.statusLabel !== 'Ready');
  // Remove duplicates by slug
  const uniqueProjects = developmentProjects.filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i);

  return (
    <footer className="bg-navy-900 text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">{site.name}</p>
            <p className="mt-3 text-sm leading-relaxed">{site.tagline}</p>
          </div>
          <FooterCol title="Company" links={company} />
          <FooterCol title="Projects in development" links={uniqueProjects.map((p) => ({ href: `/projects#${p.slug}`, label: p.name }))} />
          <div>
            <p className="eyebrow-light">Contact</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{site.address}</li>
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
              <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-white">{site.phone}</a></li>
            </ul>
            <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-white hover:underline">Enquiry form →</Link>
          </div>
        </div>

        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-slate-400">{site.disclaimer}</p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.year} {site.name}. Registered in {site.jurisdiction}, company number {site.companyNumber}.</p>
          {/* Legal links temporarily hidden
          <div className="flex gap-5">
            <Link href="/privacy" className="underline hover:text-white">Privacy policy</Link>
            <Link href="/cookies" className="underline hover:text-white">Cookies</Link>
            <Link href="/terms" className="underline hover:text-white">Terms of use</Link>
          </div>
          */}
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow-light">{title}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
