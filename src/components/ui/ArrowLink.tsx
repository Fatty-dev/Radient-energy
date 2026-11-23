import Link from 'next/link';
import { cn } from '@/lib/cn';

export function ArrowLink({ href, children, light, className }: { href: string; children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <Link href={href} className={cn('inline-flex items-center gap-1 text-sm font-semibold hover:underline', light ? 'text-lime' : 'text-link', className)}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}
