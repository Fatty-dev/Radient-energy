import { Button } from '@/components/ui/Button';

export function StatusPanel({ statement, items, cta, href }: { statement: string; items: string[]; cta: string; href: string }) {
  return (
    <aside className="rounded-md border border-slate-200 bg-mist p-7">
      <h3 className="text-xl font-bold">Status and what is still being defined</h3>
      <p className="mt-3 text-sm text-slate-600">{statement}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <Button href={href} className="mt-6">{cta}</Button>
    </aside>
  );
}
