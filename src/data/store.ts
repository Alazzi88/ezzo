// منتجات متجر Ezzo على أرياف. الأسعار منسوخة من المتجر: إذا غيّرتها هناك غيّرها هنا.
export const STORE_URL = 'https://3zzo.aryaf.sa';

const product = (slug: string) => `${STORE_URL}/products/${encodeURIComponent(slug)}`;

// عرض ٣٠٪: يختفي من الموقع تلقائياً بعد هذا الوقت.
export const OFFER = { percent: 30, endsAt: '2027-01-04T23:59:00+03:00', endsLabel: '٤ يناير' };

export type PlanKey = 'bot' | 'indicator' | 'bundle';

export interface Plan {
  key: PlanKey;
  name: string;
  tag: string;
  description: string;
  image: string;
  features: string[];
  featured?: boolean;
  month: { price: number; url: string };
  quarter: { price: number; url: string };
}

export const PLANS: Plan[] = [
  {
    key: 'bot',
    name: 'بوت EZZO SPX BOT',
    tag: 'أوبشن SPX والشركات',
    description: 'إشارات CALL وPUT على تيليجرام مع سعر الدخول والهدف.',
    image: '/img/pro/spx_bot.webp',
    features: ['تنبيه تجهيز قبل الفرصة', 'إشارات CALL وPUT', 'تحديثات فورية للصفقة'],
    month: { price: 399, url: product('بوت-الاوبشن-الامريكي') },
    quarter: { price: 899, url: product('بوت-خيارات-ezzo-spx-bot-اشتراك-3-أشهر') },
  },
  {
    key: 'bundle',
    name: 'باقة ايزو المتكاملة',
    tag: 'البوت + المؤشر',
    description: 'البوت والاستراتيجية معاً باشتراك واحد.',
    image: '/img/pro/hero_command_center.webp',
    features: ['كل مزايا بوت SPX', 'استراتيجية ايزو على TradingView', 'أوفر من الاشتراك المنفصل'],
    featured: true,
    month: { price: 599, url: product('باقة-ايزو-المتكاملة-البوت-المؤشر-اشتراك-شهر') },
    quarter: { price: 1199, url: product('باقة-ايزو-المتكاملة-البوت-المؤشر-اشتراك-3-أشهر') },
  },
  {
    key: 'indicator',
    name: 'استراتيجية ايزو',
    tag: 'فيوتشر',
    description: 'نقاط دخول وخروج محسوبة مع تنبيهات على TradingView.',
    image: '/img/pro/indicator_art.jpg',
    features: ['للفيوتشر والحسابات الممولة', 'تنبيهات لحظية', 'تعمل على TradingView'],
    month: { price: 249, url: product('استراتيجية-ايزو') },
    quarter: { price: 599, url: product('استراتيجية-ايزو-اشتراك-3-أشهر') },
  },
];
