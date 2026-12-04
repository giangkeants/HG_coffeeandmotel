import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { rooms } from '@/data/rooms';
import { locales } from '@/lib/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const indexable = process.env.NODE_ENV === 'production'
    && process.env.SITE_INDEXABLE !== 'false'
    && (process.env.VERCEL_ENV === 'production'
      || (!process.env.VERCEL_ENV && Boolean(process.env.NEXT_PUBLIC_SITE_URL)));
  if (!indexable) return [];

  const paths = ['', ...rooms.map((room) => `/rooms/${room.id}`), '/policies', '/privacy'];

  return paths.flatMap((path) => locales.map((locale) => ({
    url: new URL(`/${locale}${path}`, site.url).href,
    changeFrequency: path.startsWith('/rooms/') ? 'monthly' as const : 'yearly' as const,
    priority: path === '' ? 1 : path.startsWith('/rooms/') ? 0.8 : 0.3,
    alternates: {
      languages: {
        vi: new URL(`/vi${path}`, site.url).href,
        en: new URL(`/en${path}`, site.url).href,
        'x-default': new URL(`/vi${path}`, site.url).href,
      },
    },
  })));
}
