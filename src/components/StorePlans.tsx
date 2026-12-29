'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { OFFER, PLANS, STORE_URL, type PlanKey } from '@/data/store';
import { MagicCard } from './magicui/magic-card';
import { BorderBeam } from './magicui/border-beam';
import { FadeIn } from './animations/MotionComponents';

const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export default function StorePlans({ only, className = 'mt-24', asPage = false }: { only?: PlanKey[]; className?: string; asPage?: boolean }) {
  const Heading = asPage ? 'h1' : 'h2';
  // يُحسب في المتصفح حتى لا يبقى العرض ظاهراً في صفحة مبنية مسبقاً بعد انتهائه.
  const [left, setLeft] = useState(0); // ثوانٍ باقية على نهاية العرض
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((Date.parse(OFFER.endsAt) - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const offer = left > 0; // عند الصفر ترجع الأسعار العادية بدون تحديث الصفحة
  const clock = [
    { label: 'يوم', value: Math.floor(left / 86400) },
    { label: 'ساعة', value: Math.floor(left / 3600) % 24 },
    { label: 'دقيقة', value: Math.floor(left / 60) % 60 },
    { label: 'ثانية', value: left % 60 },
  ];

  const plans = only ? PLANS.filter((p) => only.includes(p.key)) : PLANS;

  return (
    <section id="plans" aria-label="الاشتراكات" className={`page-shell scroll-mt-28 ${className}`}>
      <FadeIn direction="up" className="mb-8 text-center">
        <Heading className="section-heading">
          {asPage ? 'الأسعار و' : ''}الاشتراكات <span className="ezzo-text">والعروض</span>
        </Heading>
        <p className="section-subheading mx-auto max-w-2xl">كل باقة بسعر الشهر وسعر ٣ أشهر. اضغط اشترك لتنتقل لصفحة المنتج في المتجر.</p>
        {offer && (
          <div className="mt-5 flex flex-col items-center gap-3">
            <p className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold text-orange-300">
              خصم ٣٠٪ على كل المنتجات ينتهي خلال
            </p>
            <div role="timer" aria-label={`ينتهي العرض ${OFFER.endsLabel}`} className="flex gap-2 sm:gap-3">
              {clock.map(({ label, value }) => (
                <div key={label} className="w-[4.5rem] rounded-2xl border border-orange-500/25 bg-[#14110e] py-3 text-center sm:w-20">
                  <span className="block text-2xl font-black tabular-nums text-[#f0ebe4] sm:text-3xl">{String(value).padStart(2, '0')}</span>
                  <span className="text-[11px] font-bold text-orange-300">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </FadeIn>

      <div className={`mx-auto grid gap-5 ${plans.length === 3 ? 'max-w-md lg:max-w-none lg:grid-cols-3' : 'max-w-3xl md:grid-cols-2'}`}>
        {plans.map((plan) => {
          const terms = [
            { label: 'شهر', ...plan.month },
            { label: '٣ أشهر', ...plan.quarter },
          ];
          return (
            <MagicCard key={plan.key} className="h-full">
              {plan.featured && <BorderBeam size={140} duration={7} />}
              <article className="flex h-full flex-col p-5 text-right">
                <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-black/60">
                  <Image src={plan.image} alt={plan.name} fill sizes="(max-width: 768px) 100vw, 380px" className="object-cover" />
                </div>
                <span className="mt-4 self-start rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-300">{plan.tag}</span>
                <h3 className="mt-3 text-lg font-extrabold text-[#f0ebe4]">{plan.name}</h3>
                <p className="mt-1 text-sm leading-7 text-[#9a8a7e]">{plan.description}</p>
                <ul className="mt-3 space-y-2 text-sm text-[#c8bfb6]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2"><span className="text-orange-400">✓</span>{f}</li>
                  ))}
                </ul>
                <div className="mt-auto space-y-3 pt-5">
                  {terms.map(({ label, price, url }) => (
                    <div key={label} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                      <p>
                        <span className="block text-xs font-bold text-[#9a8a7e]">{label}</span>
                        <span className="text-2xl font-black text-orange-300">{money(offer ? Math.round(price * (100 - OFFER.percent)) / 100 : price)}</span>
                        <span className="mr-1 text-xs font-bold text-[#9a8a7e]">ر.س</span>
                        {offer && <del className="mr-2 text-sm text-[#7a6d63]">{money(price)}</del>}
                      </p>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`اشترك في ${plan.name} — ${label}`}
                        className="shrink-0 rounded-full bg-gradient-to-l from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-extrabold text-[#0d0b09] transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        اشترك
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            </MagicCard>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs text-[#9a8a7e]">
        السعر النهائي حسب صفحة المنتج في المتجر ·{' '}
        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-orange-300 hover:underline">تصفّح المتجر كامل</a>
        {' '}· التداول ينطوي على مخاطر
      </p>
    </section>
  );
}
