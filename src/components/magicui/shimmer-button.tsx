// Magic UI "Shimmer Button", as a link.
import Link from 'next/link';
import { cn } from '@/lib/cn';

export function ShimmerButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith('http');
  return (
    <Link
      href={href}
      prefetch={false}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'group relative z-0 inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-8 py-4 text-sm font-bold text-[#f0ebe4] shadow-[0_18px_45px_-18px_rgba(212,132,90,0.8)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0',
        className,
      )}
    >
      <span aria-hidden className="absolute left-1/2 top-1/2 -z-20 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2">
        <span className="block h-full w-full animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0_300deg,#ffe2c4_360deg)] motion-reduce:animate-none" />
      </span>
      <span aria-hidden className="absolute inset-[1.5px] -z-10 rounded-full bg-gradient-to-b from-[#b86840] to-[#7a3e22] transition-colors group-hover:from-[#d4845a] group-hover:to-[#9a5230]" />
      {children}
    </Link>
  );
}
