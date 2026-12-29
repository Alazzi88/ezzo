import PageBanner from '@/components/PageBanner';
import { AuroraText } from '@/components/magicui/aurora-text';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem, HoverCard } from '@/components/animations/MotionComponents';
import OptionsCalculator from './Calculator';
import StorePlans from '@/components/StorePlans';

const TITLE = 'أوبشن SPX: توصيات وإشارات عقود الخيارات على تيليجرام';
const DESCRIPTION =
  'تعلّم الأوبشن الأمريكي واستقبل إشارات CALL وPUT على مؤشر SPX من بوت EZZO SPX BOT: سعر التنفيذ، الدخول، الهدف والوقف على تيليجرام، مع حاسبة عقود مجانية.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'أوبشن', 'اوبشن', 'عقود الأوبشن', 'توصيات اوبشن', 'اوبشن امريكي', 'أوبشن SPX', 'عقود الخيارات',
    'خيارات SPX', 'إشارات خيارات', '0DTE', 'CALL PUT', 'حاسبة الأوبشن', 'دلتا وثيتا',
    'بوت أوبشن تيليجرام', 'EZZO SPX BOT', 'SPX options signals',
  ],
  alternates: { canonical: 'https://3zzo.com/Options' },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    siteName: 'Ezzo',
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://3zzo.com/Options',
    images: [{ url: 'https://3zzo.com/img/spx.webp', width: 2710, height: 1402, alt: 'EZZO SPX BOT لإشارات أوبشن SPX' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['https://3zzo.com/img/spx.webp'] },
};

// One list feeds both the visible FAQ and the FAQPage schema.
const FAQS = [
  { q: 'ما هو الأوبشن (عقد الخيار)؟', a: 'عقد يمنحك الحق، دون إلزام، في شراء (CALL) أو بيع (PUT) أصل بسعر محدد حتى تاريخ انتهاء محدد، مقابل قيمة تدفعها تسمى البريميوم.' },
  { q: 'ما هو مؤشر SPX؟', a: 'SPX هو رمز مؤشر S&P 500 الذي يضم نحو 500 من أكبر الشركات الأمريكية، وعقود خياراته من أكثر العقود سيولة.' },
  { q: 'ما الفرق بين أوبشن SPX وأوبشن SPY؟', a: 'خيارات SPX على المؤشر نفسه، تُسوّى نقداً ولا تُنفّذ إلا عند الانتهاء (أوروبية). خيارات SPY على صندوق متداول، تُسوّى بوحدات الصندوق ويمكن تنفيذها قبل الانتهاء، وحجم العقد نحو عُشر SPX.' },
  { q: 'ما معنى عقود 0DTE؟', a: 'عقود تنتهي في نفس يوم تداولها. حركتها سريعة وتتآكل قيمتها الزمنية بسرعة، لذلك مخاطرها عالية جداً.' },
  { q: 'هل أحتاج خبرة مسبقة في الأوبشن؟', a: 'الإشارة توضح سعر التنفيذ والدخول والهدف، لكن يُنصح بفهم الأساسيات ومخاطر العقود قبل الدخول بأي مبلغ.' },
  { q: 'كيف أستلم توصيات الأوبشن؟', a: 'من خلال بوت EZZO SPX BOT على تيليجرام، وتصلك الإشارة فور صدورها بتفاصيلها.' },
  { q: 'هل الأوبشن مضمون الربح؟', a: 'لا. قد تخسر كامل قيمة العقد. الإشارات لأغراض تعليمية ولا تمثل نصيحة مالية.' },
];

const OPTIONS_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://3zzo.com' },
        { '@type': 'ListItem', position: 2, name: 'أوبشن SPX', item: 'https://3zzo.com/Options' },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'EZZO SPX BOT',
      alternateName: 'بوت أوبشن ايزو',
      url: 'https://3zzo.com/Options',
      image: 'https://3zzo.com/img/bot.webp',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Telegram',
      inLanguage: 'ar',
      description: DESCRIPTION,
      publisher: { '@type': 'Organization', name: 'Ezzo Trading', url: 'https://3zzo.com' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const BOT_LINK = 'https://t.me/ezzospxbot';

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <HoverCard className="gradient-card h-full px-6 py-7 text-center">
      <div className="mb-4 flex justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-400/20 text-3xl border border-orange-500/20">
          {icon}
        </span>
      </div>
      <h3 className="mb-2 text-base font-bold text-orange-300">{title}</h3>
      <p className="text-sm leading-7 text-gray-400">{desc}</p>
    </HoverCard>
  );
}

// ─── Option Type Card ─────────────────────────────────────────────────────────

function OptionTypeCard({
  type,
  isCall,
  arrow,
  title,
  desc,
  when,
}: {
  type: string;
  isCall: boolean;
  arrow: string;
  title: string;
  desc: string;
  when: string;
}) {
  const accentColor = isCall ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/[0.02]' : 'text-rose-400 border-rose-500/20 bg-rose-500/[0.02]';
  const glowShadow = isCall ? 'hover:shadow-[0_15px_40px_rgba(16,185,129,0.1)]' : 'hover:shadow-[0_15px_40px_rgba(244,63,94,0.1)]';
  const badgeColor = isCall ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20';

  return (
    <div className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${accentColor} ${glowShadow}`}>
      <div className="absolute inset-0 -z-10 bg-radial-gradient opacity-[0.03]" />
      
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-black text-2xl border ${badgeColor}`}>
          {arrow}
        </div>
        <div>
          <span className="text-xl font-black tracking-wide text-white">{type}</span>
          <p className="text-sm font-semibold opacity-90">{title}</p>
        </div>
      </div>
      <p className="text-sm leading-7 text-gray-300">{desc}</p>
      <div className="mt-5 rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">متى يُستخدم</p>
        <p className="mt-1 text-xs text-gray-300 font-semibold">{when}</p>
      </div>
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4 transition-all duration-300 hover:border-orange-500/10 hover:bg-white/[0.04]">
      <p className="font-semibold text-orange-300">{q}</p>
      <p className="mt-2 text-sm leading-7 text-gray-400">{a}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function OptionsPage() {
  return (
    <div className="relative isolate pb-16">
      <PageBanner src="/img/pro/banner_options.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(OPTIONS_JSON_LD) }} />
      {/* bg glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
        <div className="absolute -top-32 right-[25%] h-96 w-96 rounded-full bg-orange-500/20 blur-[130px]" />
        <div className="absolute top-1/2 left-[5%] h-72 w-72 rounded-full bg-amber-500/15 blur-[100px]" />
      </div>

      <div className="page-shell">

        {/* ── Hero ─────────────────────────────────────────── */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
            EZZO SPX BOT
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            أوبشن{' '}
            <AuroraText>SPX</AuroraText>
            <br />
            إشارات عقود الخيارات
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            تعلّم أساسيات عقود الأوبشن الأمريكي واستقبل إشارات CALL وPUT على مؤشر S&P 500 من{' '}
            <span className="font-bold text-orange-300">EZZO SPX BOT</span> على تيليجرام.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={BOT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 px-8 py-3.5 font-bold text-black shadow-[0_15px_40px_-15px_rgba(249,115,22,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(249,115,22,0.8)]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              انضم للبوت على تيليجرام
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:border-orange-400/40 hover:text-white"
            >
              حاسبة العقود 🧮
            </a>
            <a
              href="#learn"
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:border-orange-400/40 hover:text-white"
            >
              تعلّم الخيارات أولاً ↓
            </a>
          </div>
        </div>

        <StorePlans only={['bot', 'bundle']} className="!px-0 mb-14" />

        {/* ── Options Calculator ────────────────────────────── */}
        <div id="calculator">
        <FadeIn direction="up" delay={0.05}>
          <div className="glass-panel mb-10 px-6 py-8 sm:px-10">
            <div className="mb-6 text-center">
              <h2 className="section-heading">حاسبة عقود الخيارات</h2>
              <p className="section-subheading mx-auto max-w-3xl">
                أدخل الدلتا والثيتا يدويًا، وحدد سعرك المستهدف والوقت — وشوف القيمة المتوقعة للعقد فورًا.
              </p>
            </div>
            <OptionsCalculator />
          </div>
        </FadeIn>
        </div>

        {/* ── What is Options ───────────────────────────────── */}
        <div id="learn">
        <FadeIn direction="up" delay={0.1}>
          <div className="glass-panel mb-10 px-6 py-8 sm:px-10">
            <div className="mb-6 text-center">
              <h2 className="section-heading">ما هي عقود الخيارات؟</h2>
              <p className="section-subheading mx-auto max-w-3xl">
                عقود الخيارات (Options) هي أدوات مالية مشتقة تمنحك الحق — لا الالتزام — في شراء أو بيع أصل ما بسعر محدد قبل تاريخ انتهاء محدد.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <OptionTypeCard
                type="CALL"
                isCall={true}
                arrow="▲"
                title="خيار الشراء"
                desc="يمنحك حق شراء الأصل بسعر تنفيذ محدد. تربح عندما يرتفع السعر فوق سعر التنفيذ قبل الانتهاء."
                when="عندما تتوقع ارتفاع السوق أو الأصل"
              />
              <OptionTypeCard
                type="PUT"
                isCall={false}
                arrow="▼"
                title="خيار البيع"
                desc="يمنحك حق بيع الأصل بسعر تنفيذ محدد. تربح عندما ينخفض السعر تحت سعر التنفيذ قبل الانتهاء."
                when="عندما تتوقع انخفاض السوق أو الأصل"
              />
            </div>
          </div>
        </FadeIn>
        </div>

        {/* ── SPX guide ─────────────────────────────────────── */}
        <section className="glass-panel mb-10 px-6 py-8 sm:px-10">
          <h2 className="section-heading mb-6 text-center">دليل أوبشن SPX المختصر</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { t: 'لماذا SPX؟', d: 'عقوده على مؤشر S&P 500 مباشرة، عالية السيولة، وتُسوّى نقداً دون استلام أسهم. مضاعف العقد 100 دولار، فعقد سعره 3.20 يكلّف 320 دولاراً قبل العمولة.' },
              { t: 'تواريخ الانتهاء و0DTE', d: 'تتوفر عقود أسبوعية (SPXW) تنتهي كل يوم تداول، ومنها عقود اليوم نفسه (0DTE). كلما اقترب الانتهاء تسارع تآكل القيمة الزمنية.' },
              { t: 'دلتا وثيتا', d: 'الدلتا تقدّر كم يتغير سعر العقد إذا تحرك المؤشر نقطة واحدة، والثيتا تقدّر ما يخسره العقد من قيمته بمرور يوم. جرّبهما في حاسبة العقود أعلى الصفحة.' },
              { t: 'إدارة المخاطرة', d: 'حدد مبلغ الخسارة المقبول قبل الدخول، والتزم بوقف الخسارة، ولا تدخل بمال تحتاجه. شراء الأوبشن قد ينتهي بخسارة كامل المبلغ المدفوع.' },
            ].map((item) => (
              <div key={item.t}>
                <h3 className="mb-2 text-base font-bold text-orange-300">{item.t}</h3>
                <p className="text-sm leading-8 text-gray-400">{item.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-gray-400">
            تبحث عن تداول الفيوتشر؟ شاهد{' '}
            <Link href="/FuturesAndFundedAccounts" className="font-bold text-orange-300 underline-offset-4 hover:underline">
              مقارنة شركات الحسابات الممولة
            </Link>
          </p>
        </section>

        {/* ── Key Terms ─────────────────────────────────────── */}
        <FadeIn direction="up" delay={0.15}>
          <div className="glass-panel mb-10 px-6 py-8 sm:px-10">
            <h2 className="section-heading mb-6 text-center">المصطلحات الأساسية</h2>
            <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerChildren={0.06}>
              {[
                { icon: '🎯', title: 'Strike Price', desc: 'سعر التنفيذ — السعر الذي يحق لك فيه تنفيذ العقد.' },
                { icon: '📅', title: 'Expiration Date', desc: 'تاريخ انتهاء الخيار — بعده يصبح العقد لاغياً.' },
                { icon: '💵', title: 'Premium', desc: 'قيمة العقد التي تدفعها عند شراء الخيار.' },
                { icon: '📊', title: 'In the Money', desc: 'عندما يكون سعر السوق مواتياً لتنفيذ الخيار بربح.' },
                { icon: '📉', title: 'Out of the Money', desc: 'عندما لا يكون من المفيد تنفيذ الخيار حالياً.' },
                { icon: '⚡', title: 'SPX Options', desc: 'خيارات على مؤشر S&P 500 — أكثر الأسواق سيولةً وشهرةً.' },
              ].map((item) => (
                <StaggerItem key={item.title}>
                  <FeatureCard {...item} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* ── About the Bot ─────────────────────────────────── */}
        <FadeIn direction="up" delay={0.2}>
          <div className="glass-panel mb-10 overflow-hidden px-6 py-8 sm:px-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              {/* Bot visual (Simulated live Feed UI) */}
              <div className="flex flex-col items-stretch w-full max-w-md mx-auto">
                <div className="gradient-card overflow-hidden shadow-[0_20px_50px_rgba(249,115,22,0.15)] border-white/[0.08] hover:shadow-[0_20px_50px_rgba(249,115,22,0.25)] transition-all duration-300">
                  {/* macOS style Window Title Bar */}
                  <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                    <div className="flex gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] opacity-80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] opacity-80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f] opacity-80" />
                    </div>
                    <span className="text-[11px] font-mono text-gray-400">Telegram Live Alert Feed</span>
                    <div className="w-10" />
                  </div>
                  
                  {/* Terminal / Chat window content */}
                  <div className="p-5 font-mono text-xs space-y-4 bg-black/60 min-h-[220px]">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-black text-xs font-black shadow-[0_0_10px_rgba(249,115,22,0.4)] flex-shrink-0">
                        EZ
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-orange-300">EZZO SPX BOT</span>
                          <span className="rounded bg-orange-500/10 border border-orange-500/20 px-1 py-0.5 text-[9px] text-orange-400">BOT</span>
                          <span className="text-[9px] text-gray-500">10:30 AM</span>
                        </div>

                        <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.04] p-4 text-[13px] text-amber-300 space-y-2 leading-relaxed text-right" dir="rtl">
                          <div className="flex justify-between items-center border-b border-amber-500/15 pb-1.5 font-bold">
                            <span>⏰ تنبيه تجهيز مسبق (GET READY)</span>
                            <span className="text-xs bg-amber-500/15 px-2 py-0.5 rounded-full">قبل الفرصة</span>
                          </div>
                          <p className="font-sans text-gray-300">
                            اقتراب فرصة محتملة على <span className="font-mono font-bold text-white">SPX</span> خلال <span className="font-mono font-bold text-white">~15 دقيقة</span>. جهّز المنصة ورأس المال وكن أمام الشاشة حتى لا تفوتك الصفقة.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-black text-xs font-black shadow-[0_0_10px_rgba(249,115,22,0.4)] flex-shrink-0">
                        EZ
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-orange-300">EZZO SPX BOT</span>
                          <span className="rounded bg-orange-500/10 border border-orange-500/20 px-1 py-0.5 text-[9px] text-orange-400">BOT</span>
                          <span className="text-[9px] text-gray-500">10:42 AM</span>
                        </div>

                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-4 text-[13px] text-emerald-400 space-y-2 leading-relaxed text-right" dir="rtl">
                          <div className="flex justify-between items-center border-b border-emerald-500/10 pb-1.5 font-bold">
                            <span>🚨 إشارة شراء جديدة (NEW SIGNAL)</span>
                            <span className="text-xs bg-emerald-500/15 px-2 py-0.5 rounded-full">CALL</span>
                          </div>
                          <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 pt-1 font-sans text-gray-300">
                            <div>الأصل: <span className="font-mono font-bold text-white">SPX (S&P 500)</span></div>
                            <div>سعر التنفيذ: <span className="font-mono font-bold text-white">5250</span></div>
                            <div>سعر الدخول: <span className="font-mono font-bold text-white">$3.20</span></div>
                            <div>التاريخ: <span className="font-mono font-bold text-white">اليوم (0DTE)</span></div>
                          </div>
                          <div className="pt-2 border-t border-emerald-500/10 flex justify-between font-sans text-xs">
                            <span className="text-gray-400">الهدف الأول: <strong className="text-emerald-400">$4.50</strong></span>
                            <span className="text-gray-400">وقف الخسارة: <strong className="text-red-400">$1.80</strong></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-black text-xs font-black shadow-[0_0_10px_rgba(249,115,22,0.4)] flex-shrink-0">
                        EZ
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-orange-300">EZZO SPX BOT</span>
                          <span className="rounded bg-orange-500/10 border border-orange-500/20 px-1 py-0.5 text-[9px] text-orange-400">BOT</span>
                          <span className="text-[9px] text-gray-500">10:48 AM</span>
                        </div>
                        
                        <div className="rounded-xl border border-white/[0.06] bg-white/[0.01] p-3 text-[12px] text-gray-300 space-y-1 text-right" dir="rtl">
                          <p className="font-sans">📈 تحديث الصفقة:</p>
                          <p className="font-sans text-emerald-400 font-bold">✓ تم تحقيق الهدف الأول بسعر $4.50 (+40.6%) 🎯</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between px-2">
                  <div className="flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                    البوت نشط ويعمل على مدار الساعة
                  </div>
                  <span className="text-[11px] text-gray-500">معدل الدقة: +85%</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-5 text-right">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  كيف يعمل{' '}
                  <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    البوت؟
                  </span>
                </h2>
                <p className="text-sm leading-8 text-gray-400">
                  يراقب EZZO SPX BOT مؤشر S&P 500 باستمرار، ويرصد فرص التداول بناءً على التحليل الفني والزخم السعري، ثم يرسل الإشارة مباشرةً على قناة تيليجرام.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  {[
                    'تنبيه تجهيز مسبق قبل كل فرصة بوقتٍ كافٍ — لا تفوتك أي صفقة',
                    'إشارات CALL وPUT واضحة مع سعر الدخول',
                    'سعر التنفيذ وتاريخ الانتهاء لكل صفقة',
                    'تحديثات فورية عند تغير حالة الصفقة',
                    'تاريخ موثّق لجميع الإشارات السابقة',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 text-orange-400 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={BOT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-7 py-3 text-sm font-bold text-black shadow-[0_10px_30px_-10px_rgba(249,115,22,0.6)] transition-all duration-300 hover:-translate-y-1"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                  انضم للبوت الآن
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ── Pre-Session Prep Alert (Exclusive Feature) ───── */}
        <FadeIn direction="up" delay={0.22}>
          <div className="glass-panel mb-10 overflow-hidden px-6 py-8 sm:px-10">
            <div className="mb-6 flex flex-col items-center text-center">
              <span className="premium-badge border-orange-500/30 bg-orange-500/10 text-orange-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                ميزة حصرية
              </span>
              <h2 className="section-heading mt-4">تنبيه التجهيز المسبق</h2>
              <p className="section-subheading mx-auto max-w-3xl">
                قبل كل فرصة تداول يرسل لك <span className="font-bold text-orange-300">EZZO SPX BOT</span> إشعاراً تحضيرياً بوقتٍ كافٍ حتى تكون على أتمّ الاستعداد — تفتح المنصة، تراجع رأس المال، وتتابع الشاشة — فلا تفوتك الصفقة بسبب الانشغال أو التأخير في الدخول.
              </p>
            </div>

            <StaggerContainer className="grid gap-4 sm:grid-cols-3" staggerChildren={0.06}>
              {[
                { icon: '⏰', title: 'تنبيه قبل الدخول', desc: 'إشعار تحضيري يصلك قبل الفرصة بوقتٍ كافٍ لتجهيز المنصة ورأس المال ومراجعة حجم الصفقة.' },
                { icon: '🎯', title: 'جاهزية كاملة', desc: 'تدخل الصفقة لحظة صدور الإشارة دون تسرّع أو ارتباك، وبأقرب سعر تنفيذ للسعر المطلوب.' },
                { icon: '🔔', title: 'لا تفوتك صفقة', desc: 'تنبيه مزدوج — تحضير ثم إشارة — يضمن حضورك لكل فرصة مهمة حتى لو كنت مشغولاً.' },
              ].map((item) => (
                <StaggerItem key={item.title}>
                  <FeatureCard {...item} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* ── FAQ ───────────────────────────────────────────── */}
        <FadeIn direction="up" delay={0.25}>
          <div className="glass-panel mb-10 px-6 py-8 sm:px-10">
            <h2 className="section-heading mb-6 text-center">أسئلة شائعة عن الأوبشن</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {FAQS.map((faq) => (
                <FaqItem key={faq.q} {...faq} />
              ))}
            </div>
          </div>
        </FadeIn>

        {/* ── CTA ───────────────────────────────────────────── */}
        <ScaleIn delay={0.3}>
          <div className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-black/60 to-amber-500/10 px-6 py-10 text-center">
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -top-12 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-500/20 blur-[60px]" />
            </div>
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
              جاهز للبدء مع{' '}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                EZZO SPX BOT
              </span>
              ؟
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-400">
              انضم الآن واستلم إشارات الخيارات مباشرةً على هاتفك.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href={BOT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 px-8 py-3.5 font-bold text-black shadow-[0_15px_40px_-15px_rgba(249,115,22,0.8)] transition-all duration-300 hover:-translate-y-1"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                انضم للبوت على تيليجرام
              </a>
              <Link
                href="/Support"
                prefetch={false}
                className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:border-orange-400/40 hover:text-white"
              >
                تواصل معنا
              </Link>
            </div>

            <p className="mt-6 text-[11px] text-gray-600">
              ⚠️ تداول الخيارات ينطوي على مخاطر. لا تستثمر ما لا تستطيع تحمّل خسارته.
            </p>
          </div>
        </ScaleIn>

      </div>
    </div>
  );
}
