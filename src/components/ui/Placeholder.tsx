import { cn } from '@/lib/cn';

export function Placeholder({ label, className, light }: { label: string; className?: string; light?: boolean }) {
  return (
    <div className={cn('flex items-center justify-center rounded-md border border-dashed p-6 text-center text-sm', light ? 'border-white/30 text-slate-300' : 'border-slate-300 bg-mist text-slate-500', className)}>
      {label}
    </div>
  );
}
