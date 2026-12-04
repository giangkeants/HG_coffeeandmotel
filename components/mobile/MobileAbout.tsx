import Image from 'next/image';
import { CoffeeIcon, BedIcon, MapPinIcon, CheckIcon } from '../icons';
import type { Dict } from '@/lib/i18n';
import type { ComponentType } from 'react';

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  bed: BedIcon,
  cafe: CoffeeIcon,
  location: MapPinIcon,
};

const ACCENTS: Record<string, string> = {
  bed: 'bg-coffee-100 text-coffee-800',
  cafe: 'bg-coffee-700 text-cream-50',
  location: 'bg-cream-100 text-coffee-800',
};

type Props = { t: Dict };

export function MobileAbout({ t }: Props) {
  const quickFacts = [
    t.amenityChips.wifi,
    t.amenityChips.ac,
    t.amenityChips.hotWater,
    t.amenityChips.parking,
  ];

  return (
    <section id="m-about" className="bg-cream-50 px-4 pb-12 pt-10">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee-500">
        {t.about.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-[1.1] text-coffee-900">
        {t.about.titleLine1}
        <br />
        <span className="italic text-coffee-700">{t.about.titleEm}</span>{t.about.titleEnd}
      </h2>

      <div className="relative mt-5 overflow-hidden rounded-3xl bg-coffee-100 shadow-soft">
        <div className="relative aspect-[5/4] w-full">
          <Image
            src="/images/cafe/cafe.jpg"
            alt={t.about.photoCaption}
            fill
            sizes="100vw"
            className="object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-cream-50">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream-100/80">
              {t.about.spaceEyebrow}
            </p>
            <p className="mt-1 font-display text-lg leading-tight">
              {t.about.spaceTitle}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-coffee-700/95">
        {t.about.description}
      </p>

      <ul className="mt-6 space-y-3">
        {t.about.features.map((f) => {
          const Icon = ICONS[f.id] ?? BedIcon;
          const accent = ACCENTS[f.id] ?? 'bg-coffee-100 text-coffee-800';
          return (
            <li
              key={f.id}
              className="flex items-start gap-3 rounded-2xl border border-coffee-200/70 bg-white p-4"
            >
              <span
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl ${accent}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-coffee-900">{f.title}</h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-coffee-700/90">
                  {f.descMobile}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 rounded-2xl border border-dashed border-coffee-300/70 bg-cream-100/40 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-600">
          {t.about.quickFactsTitle}
        </p>
        <ul className="mt-2.5 grid grid-cols-2 gap-y-2 text-[13px] text-coffee-800">
          {quickFacts.map((f) => (
            <li key={f} className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 text-coffee-500" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
