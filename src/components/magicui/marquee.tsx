// Magic UI "Marquee". Runs left-to-right layout inside the RTL page so the loop is seamless.
import { cn } from '@/lib/cn';

export function Marquee({ children, className, reverse = false }: { children: React.ReactNode; className?: string; reverse?: boolean }) {
  return (
    <div dir="ltr" className={cn('group flex gap-4 overflow-hidden p-2 [--duration:45s] [--gap:1rem]', className)}>
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            'flex min-w-full shrink-0 animate-magic-marquee justify-around gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
