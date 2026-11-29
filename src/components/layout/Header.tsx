'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { mainNav } from '@/data/site';
import { Logo } from '@/components/icons';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { CartButton } from '@/components/cart/CartButton';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Radiant Energy Systems home"><Logo /></Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative py-1 text-sm font-medium text-slate-700 transition-colors hover:text-navy',
                isActive(item.href) && 'text-navy after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-leaf',
              )}
            >
              {item.label}
            </Link>
          ))}
          <CartButton />
          <Button href="/contact" className="px-4 py-2">Contact</Button>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <CartButton />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col py-3">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className={cn('py-3 text-base font-medium text-slate-700', isActive(item.href) && 'text-leaf')}>
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2">Contact</Button>
          </Container>
        </div>
      )}
    </header>
  );
}
