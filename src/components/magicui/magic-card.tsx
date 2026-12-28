'use client';

// Magic UI "Magic Card", adapted to Tailwind 3 + framer-motion.
import { m, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/lib/cn';

export function MagicCard({ children, className, size = 260 }: { children: React.ReactNode; className?: string; size?: number }) {
  const x = useMotionValue(-size);
  const y = useMotionValue(-size);
  const border = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, #f0b07a, #c9a84c 40%, rgba(240,235,228,0.09) 100%)`;
  const glow = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, rgba(212,132,90,0.14), transparent 100%)`;

  return (
    <div
      className={cn('group relative rounded-3xl', className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-size);
        y.set(-size);
      }}
    >
      <m.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: border }} />
      <div className="absolute inset-px rounded-[inherit] bg-[#14110e]" />
      <m.div className="pointer-events-none absolute inset-px rounded-[inherit]" style={{ background: glow }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
