import Image from 'next/image';
import { cn } from '@/lib/cn';
import { Placeholder } from './Placeholder';

interface Props {
  src?: string;
  alt: string;
  placeholder: string;
  caption?: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
}

export function Figure({ src, alt, placeholder, caption, className, aspect = 'aspect-[4/3]', priority }: Props) {
  return (
    <figure className={className}>
      {src ? (
        <div className={cn('relative overflow-hidden rounded-md', aspect)}>
          <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      ) : (
        <Placeholder label={placeholder} className={cn(aspect)} />
      )}
      {caption && <figcaption className="mt-2 text-xs text-slate-500">{caption}</figcaption>}
    </figure>
  );
}
