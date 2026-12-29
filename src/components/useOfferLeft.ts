'use client';

import { useEffect, useState } from 'react';
import { OFFER } from '@/data/store';

// الثواني الباقية على نهاية العرض، وصفر بعد انتهائه (وقبل تحميل الصفحة في المتصفح).
export function useOfferLeft() {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((Date.parse(OFFER.endsAt) - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}

export const offerClock = (left: number) => [
  { label: 'يوم', value: Math.floor(left / 86400) },
  { label: 'ساعة', value: Math.floor(left / 3600) % 24 },
  { label: 'دقيقة', value: Math.floor(left / 60) % 60 },
  { label: 'ثانية', value: left % 60 },
];
