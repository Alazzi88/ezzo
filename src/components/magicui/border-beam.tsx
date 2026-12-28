'use client';

// Magic UI "Border Beam", adapted to Tailwind 3 + framer-motion.
import { m, useReducedMotion } from 'framer-motion';

export function BorderBeam({ size = 120, duration = 8, delay = 0 }: { size?: number; duration?: number; delay?: number }) {
  if (useReducedMotion()) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent"
      style={{
        WebkitMask: 'linear-gradient(transparent, transparent), linear-gradient(#000, #000)',
        WebkitMaskComposite: 'source-in',
        maskComposite: 'intersect',
        WebkitMaskClip: 'padding-box, border-box',
        maskClip: 'padding-box, border-box',
      }}
    >
      <m.div
        className="absolute aspect-square bg-gradient-to-l from-[#f0b07a] via-[#c9a84c] to-transparent"
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)` }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: '100%' }}
        transition={{ repeat: Infinity, ease: 'linear', duration, delay: -delay }}
      />
    </div>
  );
}
