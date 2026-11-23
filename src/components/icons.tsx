import type { SVGProps } from 'react';
import Image from 'next/image';

export type IconName = 'sun' | 'battery' | 'charger' | 'network';

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="7" y="4" width="10" height="17" rx="2" />
          <path d="M10 2h4M13 9l-2.5 4H13l-1.5 4" />
        </svg>
      );
    case 'charger':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <rect x="4" y="3" width="11" height="18" rx="2" />
          <rect x="7" y="6" width="5" height="4" rx="0.8" />
          <path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0v-5" />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
          <circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><circle cx="12" cy="12" r="2.5" />
          <path d="M6.5 6.5l3.7 3.7M17.5 6.5l-3.7 3.7M6.5 17.5l3.7-3.7M17.5 17.5l-3.7-3.7" />
        </svg>
      );
  }
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ''}`}>
      <Image
        src="/images/logo.png"
        alt="Radiant Energy Systems"
        width={150}
        height={50}
        className="h-10 w-auto"
        priority
      />
    </span>
  );
}
