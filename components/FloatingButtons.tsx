import { site, telHref, zaloHref, messengerHref } from '@/data/site';
import { PhoneIcon, ZaloIcon, MessengerIcon } from './icons';
import type { Dict } from '@/lib/i18n';

type Props = { t: Dict };

export function FloatingButtons({ t }: Props) {
  return (
    <div
      aria-label={t.common.quickContact}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <a
        href={messengerHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.common.chatWithPrefix} ${t.common.messenger}`}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-coffee-400 text-cream-50 shadow-soft ring-1 ring-coffee-400/30 transition-all hover:scale-105 hover:bg-coffee-500"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-coffee-400/40" />
        <MessengerIcon className="h-6 w-6" />
        <span className="sr-only">{t.common.messenger}</span>
      </a>
      <a
        href={zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.common.chatWithPrefix} ${t.common.zalo}`}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-coffee-600 text-cream-50 shadow-soft ring-1 ring-coffee-600/30 transition-all hover:scale-105 hover:bg-coffee-700"
      >
        <ZaloIcon className="h-6 w-6" />
        <span className="sr-only">{t.common.zalo}</span>
      </a>
      <a
        href={telHref}
        aria-label={`${t.common.callShort} ${site.phoneDisplay}`}
        className="group relative inline-flex items-center gap-2 rounded-full bg-coffee-700 pr-5 ps-2 text-cream-50 shadow-soft ring-1 ring-coffee-700/30 transition-all hover:scale-[1.03] hover:bg-coffee-800"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-coffee-700/30" />
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-coffee-800/40">
          <PhoneIcon className="h-5 w-5" />
        </span>
        <span className="hidden text-sm font-semibold tabular-nums lg:inline">
          {site.phoneDisplay}
        </span>
      </a>
    </div>
  );
}
