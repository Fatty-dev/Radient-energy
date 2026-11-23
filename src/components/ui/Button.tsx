import Link from 'next/link';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'accent' | 'outlineLight' | 'outlineDark';
const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-700',
  accent: 'bg-lime text-navy hover:bg-lime-400',
  outlineLight: 'border border-white/40 text-white hover:bg-white/10',
  outlineDark: 'border border-navy/30 text-navy hover:bg-navy/5',
};

type Props = { href?: string; variant?: Variant; className?: string; children: React.ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ href, variant = 'primary', className, children, ...rest }: Props) {
  const cls = cn('inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-60', variants[variant], className);
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
