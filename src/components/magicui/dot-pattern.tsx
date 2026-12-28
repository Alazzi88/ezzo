// Magic UI "Dot Pattern".
import { cn } from '@/lib/cn';

export function DotPattern({ className, id = 'dot-pattern' }: { className?: string; id?: string }) {
  return (
    <svg aria-hidden className={cn('pointer-events-none absolute inset-0 h-full w-full fill-[#f0ebe4]/[0.09]', className)}>
      <defs>
        <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
