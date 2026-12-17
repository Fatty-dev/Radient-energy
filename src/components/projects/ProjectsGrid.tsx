'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { Project } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Figure } from '@/components/ui/Figure';

type Filter = 'all' | 'parks' | 'chargerezq';
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'parks', label: 'Radiant Parks' },
  { value: 'chargerezq', label: 'ChargeRezQ family' },
];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = projects.filter((p) => filter === 'all' || p.family === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn('rounded-full border px-4 py-2 text-sm font-semibold transition-colors', filter === f.value ? 'border-navy bg-navy text-white' : 'border-slate-300 text-navy hover:bg-mist')}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visible.map((p) => (
          <article key={p.slug} id={p.slug} className="grid overflow-hidden rounded-md border border-slate-200 bg-white lg:grid-cols-2">
            <Figure src={p.image} alt={p.imageAlt} placeholder={`[VISUALISATION TO BE SUPPLIED: ${p.imagePlaceholder}]`} aspect="aspect-[4/3] lg:aspect-auto lg:h-full" className="lg:h-full [&>div]:rounded-none [&>div]:lg:h-full" />
            <div className="flex flex-col justify-center p-8">
              <Badge tone={p.status} className="w-fit">{p.featured ? 'Featured · ' : ''}{p.statusLabel}</Badge>
              <h2 className="mt-4 text-2xl font-bold">{p.name}</h2>
              <p className="mt-3 text-sm text-slate-600">{p.summary}</p>
              <p className="mt-3 text-xs text-slate-500">Applications: {p.applicationsLine}</p>
              <Button href={`/projects/${p.slug}`} className="mt-6 w-fit">View {p.name}</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
