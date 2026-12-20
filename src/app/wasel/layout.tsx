import type { Metadata } from 'next';

// Unlisted page: reachable only by its address. Not in the menu or sitemap, and hidden from search engines.
export const metadata: Metadata = {
  title: { absolute: 'واصل | رد آلي لمحلك على واتساب' },
  description: 'واصل منصة ترد على عملاء محلك في واتساب من منتجاتك وخدماتك.',
  alternates: { canonical: '/wasel' },
  robots: { index: false, follow: false },
  openGraph: { title: 'واصل', description: 'رد آلي لمحلك على واتساب', url: '/wasel' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div dir="rtl" className="mx-auto w-full max-w-3xl px-5 py-12 leading-8">{children}</div>;
}
