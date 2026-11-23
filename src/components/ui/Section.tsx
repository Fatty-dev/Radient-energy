import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'white' | 'mist' | 'navy' | 'lime';
const tones: Record<Tone, string> = {
  white: 'bg-white',
  mist: 'bg-mist',
  navy: 'bg-navy text-slate-200',
  lime: 'bg-lime-100',
};

export function Section({ tone = 'white', id, className, children }: { tone?: Tone; id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn(tones[tone], 'py-16 md:py-20', className)}>
      <Container>{children}</Container>
    </section>
  );
}
