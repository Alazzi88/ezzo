import Image from 'next/image';

/** خلفية بانر علوية ناعمة (تتلاشى للأسفل) خلف عنوان الصفحة */
export default function PageBanner({ src }: { src: string }) {
  const mask = 'linear-gradient(to bottom, black 0%, black 30%, transparent 100%)';
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden sm:h-[480px]"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <Image src={src} alt="" fill priority sizes="100vw" className="object-cover opacity-50" />
    </div>
  );
}
