import type { Metadata } from 'next';
import StorePlans from '@/components/StorePlans';

export const metadata: Metadata = {
  title: 'الأسعار والعروض: اشتراكات بوت SPX واستراتيجية ايزو',
  description: 'أسعار اشتراك بوت EZZO SPX BOT واستراتيجية ايزو والباقة المتكاملة، لمدة شهر أو ٣ أشهر.',
  alternates: { canonical: 'https://3zzo.com/Pricing' },
};

const ROWS = [
  { label: 'إشارات CALL وPUT من بوت SPX', has: [true, true, false] },
  { label: 'استراتيجية ايزو على TradingView', has: [false, true, true] },
];

const STEPS = ['اختر الباقة والمدة', 'أكمل الطلب في متجر Ezzo', 'فعّل اشتراكك بعد إتمام الطلب'];

export default function PricingPage() {
  return (
    <div className="relative isolate pb-16">
      <StorePlans asPage className="!mt-8" />

      <section className="page-shell mt-16">
        <h2 className="section-heading mb-6 text-center">أي اشتراك يناسبك؟</h2>
        <div className="glass-panel mx-auto max-w-3xl overflow-x-auto p-4 sm:p-6">
          <table className="w-full text-center text-sm">
            <thead>
              <tr className="text-orange-300">
                <th className="p-3 text-right font-bold">الميزة</th>
                <th className="p-3 font-bold">البوت</th>
                <th className="p-3 font-bold">المتكاملة</th>
                <th className="p-3 font-bold">الاستراتيجية</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-t border-white/10">
                  <th scope="row" className="p-3 text-right font-medium text-[#c8bfb6]">{row.label}</th>
                  {row.has.map((yes, i) => (
                    <td key={i} className={`p-3 text-lg ${yes ? 'text-orange-300' : 'text-[#5f554d]'}`}>
                      <span aria-hidden>{yes ? '✓' : '—'}</span>
                      <span className="sr-only">{yes ? 'متوفر' : 'غير متوفر'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-shell mt-14">
        <ol className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center">
              <span className="text-2xl font-black text-orange-300">{i + 1}</span>
              <p className="mt-2 text-sm font-bold text-[#c8bfb6]">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
