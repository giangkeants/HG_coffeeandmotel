import Image from 'next/image';
import { gallery } from '@/data/gallery';
import type { Dict } from '@/lib/i18n';

const MOBILE_HEIGHTS = [
  'h-56',
  'h-40',
  'h-44',
  'h-56',
  'h-44',
  'h-40',
  'h-52',
  'h-44',
  'h-56',
];

type Props = { t: Dict };

export function MobileGallery({ t }: Props) {
  return (
    <section id="m-gallery" className="bg-cream-50 px-4 pb-12 pt-10">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee-500">
        {t.gallery.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-[1.1] text-coffee-900">
        {t.gallery.titleMobile1} <span className="italic text-coffee-700">{t.gallery.titleMobileEm}</span>
      </h2>
      <p className="mt-2 text-[13px] text-coffee-700/90">{t.gallery.descriptionMobile}</p>

      <div className="mt-5 columns-2 gap-3 [column-fill:_balance]">
        {gallery.map((item, i) => {
          const alt = t.galleryAlt[item.id];
          return (
            <button
              key={item.id}
              type="button"
              data-gallery-index={i}
              aria-label={`${t.gallery.openImagePrefix} ${alt}`}
              className={`group relative mb-3 block w-full overflow-hidden rounded-2xl bg-coffee-100 break-inside-avoid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coffee-500 ${
                MOBILE_HEIGHTS[i % MOBILE_HEIGHTS.length]
              }`}
            >
              <Image
                src={item.src}
                alt={alt}
                fill
                sizes="50vw"
                className="object-cover transition-transform duration-500 group-active:scale-[1.02]"
                loading="lazy"
              />
              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/20 to-transparent p-2.5 text-left"
                aria-hidden="true"
              >
                <span className="line-clamp-2 text-[11px] font-medium leading-snug text-cream-50">
                  {alt}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-center text-[11px] text-coffee-600/80">
        {gallery.length} {t.gallery.photoCountSuffix}
      </p>
    </section>
  );
}
