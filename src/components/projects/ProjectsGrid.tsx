import Link from 'next/link';
import type { Project } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { Figure } from '@/components/ui/Figure';

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="space-y-6">
      {projects.map((p, idx) => (
        <Link key={`${p.slug}-${idx}`} href={`/projects/${p.slug}`} className="block">
          <article id={p.slug} className="grid overflow-hidden rounded-md border border-slate-200 bg-white transition-shadow hover:shadow-md lg:grid-cols-2">
            <Figure src={p.image} alt={p.imageAlt} placeholder={`[VISUALISATION TO BE SUPPLIED: ${p.imagePlaceholder}]`} aspect="aspect-[4/3] lg:aspect-auto lg:h-full" className="lg:h-full [&>div]:rounded-none [&>div]:lg:h-full" />
            <div className="flex flex-col justify-center p-8">
              <Badge tone={p.status} className="w-fit">{p.featured ? 'Featured · ' : ''}{p.statusLabel}</Badge>
              <h2 className="mt-4 text-2xl font-bold">{p.name}</h2>
              <p className="mt-3 text-sm text-slate-600">{p.summary}</p>
              <p className="mt-3 text-xs text-slate-500">Applications: {p.applicationsLine}</p>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
