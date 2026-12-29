'use client';

import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { FadeIn } from './animations/MotionComponents';
import { MagicCard } from './magicui/magic-card';
import { BorderBeam } from './magicui/border-beam';
import { NumberTicker } from './magicui/number-ticker';
import { Marquee } from './magicui/marquee';
import { ShimmerButton } from './magicui/shimmer-button';
import { AuroraText } from './magicui/aurora-text';
import { RetroGrid } from './magicui/retro-grid';
import { futuresCompanies } from '@/data/futuresCompanies';
import { LogoPlate } from './LogoPlate';
import StorePlans from './StorePlans';

// Lazy load heavy components
const Advertisement = dynamic(() => import('./Advertisement'), { ssr: false });
const TradingViewTicker = dynamic(() => import('./TradingViewTicker'), { ssr: false });
const NewsSection = dynamic(() => import('./NewsSection'), { ssr: false });

const STATS = [
  { value: 800, suffix: '+', label: 'متداول يثق بأدوات Ezzo' },
  { value: 80, suffix: '%', label: 'دقة استراتيجية ايزو في الباك-تست' },
  { value: futuresCompanies.length, suffix: '', label: 'شركة تمويل في المقارنة' },
];

const SERVICES = [
  {
    img: '/img/pro/spx_bot.webp',
    tag: 'أوبشن SPX',
    title: 'بوت خيارات EZZO SPX BOT',
    description: 'إشارات CALL وPUT على مؤشر S&P 500 مع سعر الدخول وهدف الربح، مباشرة على تيليجرام.',
    link: '/Options',
    cta: 'اكتشف البوت',
    wide: true,
  },
  {
    img: '/img/pro/indicator_art.jpg',
    tag: 'فيوتشر',
    title: 'استراتيجية ايزو',
    description: 'نقاط دخول وخروج محسوبة مع تنبيهات لحظية على TradingView.',
    link: '/Indicator',
    cta: 'استكشف الاستراتيجية',
    wide: false,
  },
  {
    img: '/img/pro/gold_capital.webp',
    tag: 'حسابات ممولة',
    title: 'مقارنة شركات التمويل',
    description: 'الأسعار والقواعد والحسابات الجديدة، مع معالج يرشّح لك الأنسب.',
    link: '/FuturesAndFundedAccounts',
    cta: 'قارن الشركات',
    wide: false,
  },
];

function ServiceCard({ s }: { s: (typeof SERVICES)[number] }) {
  return (
    <MagicCard className="h-full">
      <Link href={s.link} prefetch={false} className={`flex h-full flex-col gap-5 p-5 sm:p-6 ${s.wide ? 'md:flex-row md:items-center' : ''}`}>
        <div className={`relative h-44 w-full shrink-0 overflow-hidden rounded-2xl bg-black/60 ${s.wide ? 'md:h-64 md:w-1/2' : ''}`}>
          <Image src={s.img} alt={s.title} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col items-start text-right">
          <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-300">{s.tag}</span>
          <h3 className="mt-3 text-xl font-extrabold text-[#f0ebe4]">{s.title}</h3>
          <p className="mt-2 text-sm font-medium leading-7 text-[#9a8a7e]">{s.description}</p>
          <span className="mt-4 text-sm font-bold text-orange-300 transition-transform duration-300 group-hover:-translate-x-1">{s.cta} ←</span>
        </div>
      </Link>
    </MagicCard>
  );
}

const Welcome: React.FC = () => (
  <div className="relative isolate pb-10">
    {/* ── Hero ── */}
    <section className="page-shell flex flex-col items-center pt-8 text-center sm:pt-14">
      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://t.me/ezzo_trading"
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-xs font-bold text-[#c8bfb6] transition-colors hover:text-white"
        >
          <BorderBeam size={60} duration={5} />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          قناة <span className="ezzo-text">Ezzo</span> على تيليجرام ←
        </a>
        <a
          href="https://www.snapchat.com/add/ezzo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-xs font-bold text-[#c8bfb6] transition-colors hover:text-white"
        >
          <BorderBeam size={60} duration={5} delay={2} />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-300" />
          سناب <span className="ezzo-text">Ezzo</span> ←
        </a>
      </div>

      <h1 className="text-5xl font-black leading-[1.15] text-[#f0ebe4] md:text-7xl lg:text-[5.5rem]">
        <AuroraText>تداول بذكاء</AuroraText>
        <br />
        مع أدوات <span className="ezzo-text">Ezzo</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg font-medium leading-9 text-[#9a8a7e] md:text-xl">
        إشارات أوبشن SPX، واستراتيجية للفيوتشر، ومقارنة محدثة لشركات الحسابات الممولة — كلها في مكان واحد.
      </p>

      <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
        <ShimmerButton href="/Pricing">الأسعار والاشتراكات</ShimmerButton>
        <Link href="/Options" prefetch={false} className="btn-ghost px-8 py-4 text-sm">
          إشارات أوبشن SPX
        </Link>
        <Link href="/FuturesAndFundedAccounts" prefetch={false} className="btn-ghost px-8 py-4 text-sm">
          قارن الحسابات الممولة
        </Link>
      </div>

      <dl className="mt-14 grid w-full max-w-3xl grid-cols-3 divide-x divide-x-reverse divide-white/10 rounded-3xl border border-white/10 bg-white/[0.02] py-6">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse items-center gap-2 px-3">
            <dt className="text-[11px] font-medium leading-5 text-[#9a8a7e] sm:text-sm">{stat.label}</dt>
            <dd dir="ltr" className="text-3xl font-black text-orange-300 sm:text-5xl">
              <NumberTicker value={stat.value} />
              {stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <StorePlans className="mt-20" />

    {/* ── Companies marquee ── */}
    <section aria-label="شركات الحسابات الممولة" className="page-shell mt-16">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <Marquee>
          {futuresCompanies.map((c) => (
            <Link key={c.name} href="/FuturesAndFundedAccounts" prefetch={false} tabIndex={-1} className="shrink-0">
              <LogoPlate src={c.logo!} name={c.name} bg={c.logoBg} className="h-14 w-48" />
            </Link>
          ))}
        </Marquee>
      </div>
    </section>

    <FadeIn direction="up" className="page-shell mt-12">
      <TradingViewTicker />
    </FadeIn>

    {/* ── Services bento ── */}
    <section id="services" className="page-shell mt-24">
      <FadeIn direction="up" className="mb-10 text-center">
        <h2 className="section-heading">
          خدمات <span className="ezzo-text">Ezzo</span>
        </h2>
        <p className="section-subheading mx-auto max-w-2xl">اختر المسار اللي يناسب تداولك.</p>
      </FadeIn>
      <div className="grid gap-5 md:grid-cols-2">
        {SERVICES.map((s) => (
          <div key={s.link} className={s.wide ? 'md:col-span-2' : ''}>
            <ServiceCard s={s} />
          </div>
        ))}
      </div>
    </section>

    <Advertisement />

    {/* ── CTA ── */}
    <section className="page-shell mt-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-20 text-center">
        <RetroGrid />
        <div className="relative">
          <h2 className="section-heading">ابدأ رحلتك في الفيوتشر والأوبشن</h2>
          <p className="section-subheading mx-auto max-w-xl">استفد من الأدوات والدعم المخصص من فريق Ezzo.</p>
          <div className="mt-8 flex justify-center">
            <ShimmerButton href="/Support">طلب استشارة</ShimmerButton>
          </div>
        </div>
      </div>
    </section>

    <NewsSection />
  </div>
);

export default Welcome;
