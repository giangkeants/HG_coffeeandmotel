export const locales = ['vi', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'vi';

export const localeLabels: Record<Locale, string> = {
  vi: 'Tiếng Việt',
  en: 'English',
};

export const localeShort: Record<Locale, string> = {
  vi: 'VI',
  en: 'EN',
};

export function isLocale(value: string | undefined): value is Locale {
  return value === 'vi' || value === 'en';
}
