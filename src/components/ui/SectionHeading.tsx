import { cn } from '@/lib/cn';
import { ArrowLink } from './ArrowLink';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  action?: { label: string; href: string };
  light?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, action, light, className }: Props) {
  return (
    <div className={cn('mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
        <h2 className={cn('mt-3 text-3xl font-bold leading-tight sm:text-4xl', light && 'text-white')}>{title}</h2>
        {intro && <p className={cn('mt-4 text-base', light ? 'text-slate-300' : 'text-slate-600')}>{intro}</p>}
      </div>
      {action && <ArrowLink href={action.href} light={light} className="shrink-0">{action.label}</ArrowLink>}
    </div>
  );
}
