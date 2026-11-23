import { Container } from '@/components/ui/Container';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  top?: React.ReactNode;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, intro, top, badge, children }: Props) {
  return (
    <section className="bg-navy text-white">
      <Container className="py-16 md:py-20">
        {top && <div className="mb-6 text-sm text-slate-300">{top}</div>}
        {badge && <div className="mb-4">{badge}</div>}
        {eyebrow && <p className="eyebrow-light">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-slate-200">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
