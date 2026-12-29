'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { offerClock, useOfferLeft } from './useOfferLeft';

// شريط العرض أعلى الصفحات. يختفي وحده عند انتهاء العرض.
export default function OfferBar() {
  const left = useOfferLeft();
  const pathname = usePathname();
  // صفحة الأسعار فيها العداد الكبير أصلاً.
  if (!left || pathname === '/Pricing') return null;

  return (
    <div className="page-shell mb-4">
      <Link
        href="/Pricing"
        prefetch={false}
        className="mx-auto flex w-fit flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-3xl border border-orange-500/30 bg-[#14110e] px-5 py-2.5 transition-colors hover:border-orange-500/60"
      >
        <span className="text-xs font-bold text-orange-300 sm:text-sm">خصم ٣٠٪ ينتهي خلال</span>
        <span role="timer" dir="ltr" className="flex gap-2 text-xs font-bold text-[#9a8a7e]">
          {offerClock(left).map(({ label, value }) => (
            <span key={label} dir="rtl">
              <b className="text-base font-black tabular-nums text-[#f0ebe4]">{String(value).padStart(2, '0')}</b> {label}
            </span>
          ))}
        </span>
        <span className="text-xs font-extrabold text-orange-300">اشترك ←</span>
      </Link>
    </div>
  );
}
