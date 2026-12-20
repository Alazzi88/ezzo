import Link from 'next/link';

const steps = [
  ['اربط رقمك', 'صاحب المحل يربط رقم واتساب الأعمال بموافقة من ميتا ورمز تحقق.'],
  ['أضف منتجاتك', 'اكتب منتجاتك وخدماتك وأسعارك وسياسات محلك بكلامك.'],
  ['الرد يشتغل', 'يرسل العميل سؤاله ويجيه الرد من معلومات محلك، ويقدر يطلب موظف.'],
];

export default function WaselPage() {
  return (
    <>
      <h1 className="text-4xl font-extrabold text-white">واصل</h1>
      <p className="mt-3 text-lg text-gray-300">
        مساعد ذكي يرد على عملاء محلك في واتساب، بدون ما تتعامل مع إعدادات تقنية.
      </p>
      <ol className="mt-10 space-y-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-bold text-orange-200">{i + 1}. {title}</h2>
            <p className="mt-1 text-gray-300">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-gray-300">
        الخدمة قيد التجهيز. للتواصل على واتساب:{' '}
        <a className="text-orange-300 underline" href="https://wa.me/966503405496" dir="ltr">0503405496</a>
      </p>
      <p className="mt-6">
        <Link className="text-orange-300 underline" href="/wasel/privacy">سياسة الخصوصية وحذف البيانات</Link>
      </p>
    </>
  );
}
