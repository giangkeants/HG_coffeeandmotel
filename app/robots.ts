import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NODE_ENV === 'production'
    && process.env.SITE_INDEXABLE !== 'false'
    && (process.env.VERCEL_ENV === 'production'
      || (!process.env.VERCEL_ENV && Boolean(process.env.NEXT_PUBLIC_SITE_URL)));

  return indexable
    ? {
      rules: { userAgent: '*', allow: '/', disallow: '/api/' },
      sitemap: new URL('/sitemap.xml', site.url).href,
      host: site.url,
    }
    : { rules: { userAgent: '*', disallow: '/' } };
}
