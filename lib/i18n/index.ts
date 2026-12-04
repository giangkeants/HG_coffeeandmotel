import vi, { type Dict } from './dictionaries/vi';
import en from './dictionaries/en';
import type { Locale } from './config';

export type { Dict } from './dictionaries/vi';
export { locales, defaultLocale, isLocale, localeLabels, localeShort } from './config';
export type { Locale } from './config';

const dictionaries: Record<Locale, Dict> = { vi, en };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}
