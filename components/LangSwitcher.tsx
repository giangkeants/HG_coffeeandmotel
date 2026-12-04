'use client';

import { locales, localeShort, type Locale } from '@/lib/i18n/config';
import { useChangeLocale, useLocale } from './LocaleProvider';

type Props = {
  className?: string;
  variant?: 'pill' | 'inline';
};

export function LangSwitcher({ className = '', variant = 'pill' }: Props) {
  const current = useLocale();
  const change = useChangeLocale();

  const handleClick = (loc: Locale) => {
    if (loc === current) return;
    change(loc);
  };

  if (variant === 'inline') {
    return (
      <div
        className={`inline-flex items-center gap-1 ${className}`}
        role="group"
        aria-label="Language"
      >
        {locales.map((loc, i) => (
          <span key={loc} className="inline-flex items-center">
            {i > 0 ? <span className="mx-1 opacity-40">·</span> : null}
            {loc === current ? (
              <span aria-current="true" className="font-semibold opacity-100">
                {localeShort[loc]}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => handleClick(loc)}
                className="opacity-65 transition-opacity hover:opacity-100"
              >
                {localeShort[loc]}
              </button>
            )}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full border border-coffee-200 bg-white p-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${className}`}
    >
      {locales.map((loc) => {
        const active = loc === current;
        return active ? (
          <span
            key={loc}
            aria-current="true"
            className="rounded-full bg-coffee-700 px-2.5 py-1 text-cream-50"
          >
            {localeShort[loc]}
          </span>
        ) : (
          <button
            key={loc}
            type="button"
            onClick={() => handleClick(loc)}
            className="rounded-full px-2.5 py-1 text-coffee-700 transition-colors hover:bg-coffee-50"
          >
            {localeShort[loc]}
          </button>
        );
      })}
    </div>
  );
}
