// Magic UI "Aurora Text". One element per phrase keeps Arabic letter joining intact.
import { cn } from '@/lib/cn';

export function AuroraText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block animate-aurora bg-[linear-gradient(110deg,#f0b07a,#d4845a_25%,#e8c145_50%,#e8956a_75%,#f0b07a)] bg-[length:200%_auto] bg-clip-text pb-2 text-transparent motion-reduce:animate-none',
        className,
      )}
    >
      {children}
    </span>
  );
}
