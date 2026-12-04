import type { ComponentType } from 'react';
import { site, telHref, zaloHref, messengerHref, facebookHref } from '@/data/site';
import {
  PhoneIcon,
  ZaloIcon,
  MessengerIcon,
  FacebookIcon,
  MapPinIcon,
  MailIcon,
  ClockIcon,
} from '../icons';
import type { Dict } from '@/lib/i18n';

type QuickAction = {
  href: string;
  label: string;
  sub: string;
  Icon: ComponentType<{ className?: string }>;
  bg: string;
  external?: boolean;
};

type Props = { t: Dict };

export function MobileContact({ t }: Props) {
  const QUICK_ACTIONS: QuickAction[] = [
    {
      href: telHref,
      label: t.contact.quickActionLabels.call,
      sub: site.phoneDisplay,
      Icon: PhoneIcon,
      bg: 'bg-coffee-700 text-cream-50',
    },
    {
      href: zaloHref,
      label: t.contact.quickActionLabels.zalo,
      sub: t.contact.chatNow,
      Icon: ZaloIcon,
      bg: 'bg-coffee-600 text-cream-50',
      external: true,
    },
    {
      href: messengerHref,
      label: t.contact.quickActionLabels.messenger,
      sub: t.contact.fastReply,
      Icon: MessengerIcon,
      bg: 'bg-coffee-400 text-cream-50',
      external: true,
    },
    {
      href: facebookHref,
      label: t.contact.quickActionLabels.fanpage,
      sub: t.contact.followNews,
      Icon: FacebookIcon,
      bg: 'bg-[#1877F2] text-white',
      external: true,
    },
  ];

  return (
    <section id="m-contact" className="bg-coffee-50 px-4 pb-12 pt-10">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee-500">
        {t.contact.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-[1.1] text-coffee-900">
        {t.contact.titleMobileLine1} <br />
        {t.contact.titleMobileLine2} <span className="italic text-coffee-700">{t.contact.titleMobileEm}</span>
      </h2>
      <p className="mt-2 text-[14px] leading-relaxed text-coffee-700/90">
        {t.contact.descriptionMobile}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {QUICK_ACTIONS.map(({ href, label, sub, Icon, bg, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl p-4 active:scale-[0.98] transition-transform ${bg}`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Icon className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight">{label}</span>
              <span className="block text-[11px] opacity-80">{sub}</span>
            </span>
            <span
              className="pointer-events-none absolute -right-3 -bottom-3 text-6xl opacity-10"
              aria-hidden="true"
            >
              <Icon className="h-16 w-16" />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-coffee-200/70 shadow-soft">
        <iframe
          title={`${t.contact.mapTitlePrefix} ${site.name}`}
          src={site.mapsEmbed}
          width="100%"
          height="280"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 bg-white px-4 py-3 text-coffee-900 active:bg-coffee-50"
        >
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coffee-700/10 text-coffee-700">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] uppercase tracking-wider text-coffee-500">
                {t.common.address}
              </span>
              <span className="block text-[13px] font-semibold">{t.site.address}</span>
            </span>
          </span>
          <span className="rounded-full bg-coffee-700 px-3 py-1.5 text-[11px] font-semibold text-cream-50">
            {t.common.openMaps}
          </span>
        </a>
      </div>

      <ul className="mt-4 space-y-2">
        <li className="flex items-center gap-3 rounded-2xl border border-coffee-200/70 bg-white p-3.5">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-coffee-700/10 text-coffee-700">
            <ClockIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-coffee-500">{t.common.hours}</p>
            <p className="text-[13px] font-semibold text-coffee-900">{t.site.receptionHours}</p>
            <p className="text-[12px] text-coffee-700/85">
              {t.common.cafe}: {t.site.cafeHours}
            </p>
          </div>
        </li>
        <li>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-3 rounded-2xl border border-coffee-200/70 bg-white p-3.5 active:bg-coffee-50"
          >
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-coffee-700/10 text-coffee-700">
              <MailIcon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-wider text-coffee-500">{t.common.email}</p>
              <p className="truncate text-[13px] font-semibold text-coffee-900">{site.email}</p>
            </div>
            <span className="text-[11px] font-semibold text-coffee-700">{t.common.send}</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
