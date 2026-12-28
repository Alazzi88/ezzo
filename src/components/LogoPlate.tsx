import Image from 'next/image';
import { cn } from '@/lib/cn';

/** Company logos are wide wordmarks with a baked-in background, so they sit on a wide plate of that same colour. */
export function LogoPlate({ src, name, bg, className }: { src: string; name: string; bg?: string; className?: string }) {
  return (
    <span
      className={cn('relative block shrink-0 overflow-hidden rounded-xl border border-white/10', className)}
      style={{ background: bg ?? '#000' }}
    >
      <Image src={src} alt={`شعار ${name}`} fill sizes="320px" className="object-contain px-1" />
    </span>
  );
}
