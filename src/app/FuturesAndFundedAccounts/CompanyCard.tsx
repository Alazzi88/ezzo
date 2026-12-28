'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LogoPlate } from '@/components/LogoPlate';
import { MagicCard } from '@/components/magicui/magic-card';
import { BorderBeam } from '@/components/magicui/border-beam';

type Plan = {
  name: string;
  price: string;
  profit: string;
  maxLoss?: string;
  contracts?: string;
  dailyStop?: boolean;
  instant?: boolean;
  isNew?: boolean;
  hasActivationFee?: boolean;
};

type Rules = {
  profitSplit?: string;
  drawdownType: string;
  consistencyRule: string;
  minTradingDays: string;
  payoutTime: string;
  activationFee?: string;
  maxWithdrawal?: string;
  nextStep?: string;
};

type Monogram = {
  text: string;
  from: string;
  to: string;
};

export type Company = {
  name: string;
  logo?: string;
  logoBg?: string;
  monogram?: Monogram;
  url: string;
  country: string;
  countryFlag: string;
  yearsInOperation?: string;
  maxAllocation: string;
  keyStats: string[];
  newAccounts?: string[];
  activationFeeValue: number;
  /** حصة المتداول (0–1) فوق آخر شريحة */
  splitRate: number;
  splitTiers?: { upTo: number; rate: number }[];
  splitNote?: string;
  plans: Plan[];
  summary: string;
  rules: Rules;
};

const RULE_ITEMS: { key: keyof Rules; label: string; icon: string }[] = [
  { key: 'profitSplit', label: 'تقاسم الأرباح', icon: '💰' },
  { key: 'drawdownType', label: 'وقف الخسارة', icon: '📉' },
  { key: 'consistencyRule', label: 'شرط الاتساق', icon: '⚖️' },
  { key: 'minTradingDays', label: 'أيام التداول الدنيا', icon: '📅' },
  { key: 'payoutTime', label: 'مدة/وتيرة السحب', icon: '💸' },
  { key: 'activationFee', label: 'رسوم التفعيل', icon: '🔓' },
  { key: 'maxWithdrawal', label: 'أقصى سحب', icon: '🏦' },
  { key: 'nextStep', label: 'الخطوة التالية بعد الاجتياز', icon: '🚀' },
];

export function CompanyCard({ company }: { company: Company }) {
  const [open, setOpen] = useState(false);

  return (
    <MagicCard className="h-full">
    <div className="relative flex h-full flex-col overflow-hidden rounded-[inherit]">
      {company.newAccounts && <BorderBeam duration={10} />}

      {/* Header */}
      {company.logo && <LogoPlate src={company.logo} name={company.name} bg={company.logoBg} className="mx-5 mt-5 h-20" />}
      <div className="flex items-start gap-3.5 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-extrabold text-white">{company.name}</h3>
            {company.newAccounts && (
              <span className="flex-shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-bold text-emerald-300">جديد</span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-gray-500">
            {company.countryFlag} {company.country}
            {company.yearsInOperation ? ` · ${company.yearsInOperation} سنة خبرة` : ''}
          </p>
        </div>

        <div className="flex flex-shrink-0 flex-col items-end">
          <span className="text-[15px] font-extrabold leading-none text-orange-300">{company.maxAllocation}</span>
          <span className="mt-1 text-[9.5px] text-gray-500">أقصى تمويل</span>
        </div>
      </div>

      {/* Key stat chips */}
      <div className="mt-3.5 flex flex-wrap gap-1.5 px-5">
        {company.keyStats.map((stat) => (
          <span
            key={stat}
            className="rounded-full border border-orange-500/20 bg-orange-500/[0.08] px-2.5 py-1 text-[10.5px] font-medium leading-none text-orange-300"
          >
            {stat}
          </span>
        ))}
      </div>

      <p className="mt-3.5 px-5 text-[12.5px] leading-6 text-gray-500">{company.summary}</p>

      {company.newAccounts && (
        <p className="mt-2 px-5 text-[11.5px] leading-5 text-emerald-300/90">
          الجديد: {company.newAccounts.join(' · ')}
        </p>
      )}

      {/* Quick-glance strip: always visible, no need to expand */}
      <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] mx-5 w-[calc(100%-2.5rem)]">
        <div className="bg-[#0f0c0a] px-2.5 py-2.5 text-center">
          <p className="text-[9.5px] text-gray-500">تقاسم الأرباح</p>
          <p className="mt-0.5 line-clamp-2 text-[11px] font-bold text-white">{company.rules.profitSplit ?? '—'}</p>
        </div>
        <div className="bg-[#0f0c0a] px-2.5 py-2.5 text-center">
          <p className="text-[9.5px] text-gray-500">رسوم التفعيل</p>
          <p className="mt-0.5 line-clamp-2 text-[11px] font-bold text-white">{company.rules.activationFee ?? 'لا توجد'}</p>
        </div>
        <div className="bg-[#0f0c0a] px-2.5 py-2.5 text-center">
          <p className="text-[9.5px] text-gray-500">مدة السحب</p>
          <p className="mt-0.5 line-clamp-2 text-[11px] font-bold text-white">{company.rules.payoutTime.split('،')[0].split('—')[0].slice(0, 18)}</p>
        </div>
      </div>

      {/* Toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mx-5 mb-5 mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] py-2.5 text-[12px] font-semibold text-gray-300 transition-colors hover:border-orange-500/30 hover:bg-orange-500/[0.06] hover:text-orange-200"
      >
        {open ? 'إخفاء التفاصيل الكاملة' : 'عرض كل قواعد الحساب والخطط'}
        <span className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <div className="border-t border-white/[0.08] bg-black/20 px-5 pb-6 pt-5 text-right">
          {/* Rules grid */}
          <p className="mb-2.5 text-[10.5px] font-bold uppercase tracking-wider text-gray-500">قواعد الحساب كاملة</p>
          <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {RULE_ITEMS.map(({ key, label, icon }) => {
              const value = company.rules[key];
              if (!value) return null;
              return (
                <div
                  key={key}
                  className={`rounded-xl border px-3 py-3 transition-colors hover:border-orange-500/20 ${
                    key === 'nextStep'
                      ? 'col-span-2 border-orange-500/15 bg-orange-500/[0.05] sm:col-span-3'
                      : 'border-white/[0.08] bg-black/30'
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <span className="text-sm leading-none">{icon}</span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wide text-gray-500">{label}</span>
                  </div>
                  <p className="text-[11px] leading-5 text-gray-200">{value}</p>
                </div>
              );
            })}
          </div>

          {/* Plans table */}
          <p className="mb-2.5 text-[10.5px] font-bold uppercase tracking-wider text-gray-500">الخطط المتاحة</p>
          <div className="mb-6 -mx-1 overflow-x-auto">
            <table className="w-full min-w-[520px] border-separate border-spacing-y-2 px-1 text-right">
              <thead>
                <tr className="text-[9.5px] font-semibold uppercase tracking-wide text-gray-500">
                  <th className="px-3 py-1 font-semibold">الخطة</th>
                  <th className="px-3 py-1 font-semibold">السعر</th>
                  <th className="px-3 py-1 font-semibold">هدف الربح</th>
                  <th className="px-3 py-1 font-semibold">وقف الخسارة</th>
                  <th className="px-3 py-1 font-semibold">العقود</th>
                </tr>
              </thead>
              <tbody>
                {company.plans.map((plan) => (
                  <tr key={plan.name} className="rounded-xl bg-black/30">
                    <td className="whitespace-nowrap rounded-r-xl border-y border-r border-white/[0.08] px-3 py-2.5 text-[11px] font-bold text-orange-300">
                      {plan.name}
                      {plan.isNew && <span className="mr-1.5 text-[9px] text-emerald-300">جديد</span>}
                    </td>
                    <td className="whitespace-nowrap border-y border-white/[0.08] px-3 py-2.5 text-[11px] font-semibold text-white">
                      {plan.price}
                    </td>
                    <td className="whitespace-nowrap border-y border-white/[0.08] px-3 py-2.5 text-[11px] text-gray-300">
                      {plan.profit}
                    </td>
                    <td className="whitespace-nowrap border-y border-white/[0.08] px-3 py-2.5 text-[11px] text-gray-300">
                      {plan.maxLoss ?? '—'}
                    </td>
                    <td className="whitespace-nowrap rounded-l-xl border-y border-l border-white/[0.08] px-3 py-2.5 text-[11px] text-gray-300">
                      {plan.contracts ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            href={company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/5 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all duration-200 hover:border-orange-300 hover:bg-orange-500/10 hover:text-orange-100"
          >
            الموقع الرسمي
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </Link>
        </div>
      )}
    </div>
    </MagicCard>
  );
}
