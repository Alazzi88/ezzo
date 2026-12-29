'use client';

import { STORE_URL } from '@/data/store';
import { BorderBeam } from './magicui/border-beam';

// زر المتجر العائم: فوق زر الواتساب ويظهر في كل الصفحات.
export default function StoreFloat() {
  return (
    <a
      href={STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="متجر Ezzo"
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-5 z-50 flex h-14 w-14 items-center justify-center gap-2 rounded-full border border-orange-500/40 bg-[#14110e] text-orange-300 shadow-[0_18px_40px_-18px_rgba(212,132,90,0.9)] transition-transform duration-300 hover:-translate-y-1 sm:w-auto sm:px-5"
    >
      <BorderBeam size={50} duration={5} />
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
      </svg>
      <span className="hidden text-sm font-extrabold text-[#f0ebe4] sm:inline">متجرنا</span>
    </a>
  );
}
