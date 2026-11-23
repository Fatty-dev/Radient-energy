import { cn } from '@/lib/cn';

export type BadgeTone = 'capability' | 'technology' | 'project' | 'platform' | 'concept' | 'neutral';
const tones: Record<BadgeTone, string> = {
  capability: 'bg-navy text-white',
  technology: 'bg-leaf-100 text-leaf',
  project: 'bg-lime text-navy',
  platform: 'bg-sky-100 text-navy',
  concept: 'bg-sky-100 text-navy',
  neutral: 'bg-slate-100 text-slate-700',
};

export function Badge({ tone = 'neutral', className, children }: { tone?: BadgeTone; className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', tones[tone], className)}>{children}</span>;
}
