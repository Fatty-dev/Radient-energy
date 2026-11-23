import type { ProjectItem } from '@/data/projects';

export function ApplicationsList({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((a) => (
        <li key={a.title} className="py-4 text-sm text-slate-700">
          <span className="font-semibold text-navy">{a.title}</span> {a.text}
        </li>
      ))}
    </ul>
  );
}
