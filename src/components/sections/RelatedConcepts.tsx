import { Container } from '@/components/ui/Container';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { getProject } from '@/data/projects';

export function RelatedConcepts({ slugs }: { slugs: string[] }) {
  return (
    <section className="border-t border-slate-200 bg-white">
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-8">
        <span className="eyebrow !text-slate-500">Related concepts</span>
        {slugs.map((s) => {
          const p = getProject(s);
          return p ? <ArrowLink key={s} href={`/projects/${s}`}>{p.name}</ArrowLink> : null;
        })}
      </Container>
    </section>
  );
}
