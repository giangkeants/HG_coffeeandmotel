import Image from 'next/image';
import { rooms, formatPrice } from '@/data/rooms';
import { telHref, zaloHref } from '@/data/site';
import { CheckIcon, PhoneIcon, ZaloIcon } from '../icons';
import type { Dict, Locale } from '@/lib/i18n';

type Props = { t: Dict; locale: Locale };

export function MobileRooms({ t, locale }: Props) {
  return (
    <section id="m-rooms" className="relative bg-coffee-50 pb-12 pt-10">
      <div className="px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee-500">
              {t.rooms.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.1] text-coffee-900">
              {t.rooms.titleMobile}
            </h2>
          </div>
          <span className="rounded-full bg-coffee-700/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-coffee-700">
            {rooms.length} {t.common.types}
          </span>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-coffee-700/90">
          {t.rooms.descriptionMobile}
        </p>
      </div>

      <div
        role="list"
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {rooms.map((room, idx) => {
          const r = t.roomDetails[room.id];
          return (
            <article
              key={room.id}
              role="listitem"
              className="flex w-[82vw] max-w-[340px] flex-shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-coffee-200/70 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-coffee-100">
                <Image
                  src={room.image}
                  alt={`${r.name} – ${r.type}`}
                  fill
                  sizes="82vw"
                  className="object-cover"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-coffee-900/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream-50 backdrop-blur">
                    {r.type}
                  </span>
                </div>
                <div className="absolute right-3 bottom-3 rounded-2xl bg-cream-50/95 px-3 py-1.5 text-right shadow-sm backdrop-blur">
                  <p className="text-[16px] font-bold leading-none text-coffee-900 tabular-nums">
                    {formatPrice(room.pricePerNight, locale)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-coffee-600">{t.common.perNight}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-coffee-900">{r.name}</h3>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-coffee-500">
                    {idx + 1}/{rooms.length}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-coffee-600">
                  {room.size} • {r.capacity}
                </p>

                <ul className="mt-3 grid grid-cols-2 gap-y-1.5 text-[12px] text-coffee-800">
                  {room.amenityIds.map((id) => (
                    <li key={id} className="flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 text-coffee-500" />
                      <span>{t.amenities[id]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={telHref}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-coffee-700 px-3 py-2.5 text-xs font-semibold text-cream-50 active:scale-[0.98] transition-transform"
                    aria-label={`${t.common.callShort} ${r.name}`}
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    {t.common.callBookRoom}
                  </a>
                  <a
                    href={zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-coffee-600 text-cream-50 active:scale-95 transition-transform"
                    aria-label={`${t.common.chatWithPrefix} ${t.common.zalo}`}
                  >
                    <ZaloIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}

        <div className="flex w-[60vw] max-w-[260px] flex-shrink-0 snap-start flex-col items-start justify-between rounded-3xl border border-dashed border-coffee-300 bg-cream-100/60 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-600">
            {t.rooms.advisorEyebrowMobile}
          </p>
          <p className="mt-2 font-display text-lg leading-tight text-coffee-900">
            {t.rooms.advisorTitleMobile}
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-coffee-700/90">
            {t.rooms.advisorDescMobile}
          </p>
          <div className="mt-4 flex w-full gap-2">
            <a
              href={telHref}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-coffee-700 px-3 py-2 text-xs font-semibold text-cream-50"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {t.common.callShort}
            </a>
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-coffee-600 px-3 py-2 text-xs font-semibold text-cream-50"
            >
              <ZaloIcon className="h-3.5 w-3.5" />
              {t.common.zalo}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-1.5 px-4">
        {rooms.map((r) => (
          <span
            key={r.id}
            className="h-1.5 w-6 rounded-full bg-coffee-300/70"
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-4 px-6 text-center text-[11px] leading-relaxed text-coffee-700/80">
        {t.common.pricesNote}
      </p>
    </section>
  );
}
