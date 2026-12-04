import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import '../globals.css';
import { site } from '@/data/site';
import { getDict, isLocale, locales } from '@/lib/i18n';

const editorial = localFont({
  src: [
    { path: '../fonts/Lora-Variable.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/Lora-Italic-Variable.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-editorial',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  const indexable = process.env.NODE_ENV === 'production'
    && process.env.SITE_INDEXABLE !== 'false'
    && (process.env.VERCEL_ENV === 'production'
      || (!process.env.VERCEL_ENV && Boolean(process.env.NEXT_PUBLIC_SITE_URL)));

  return {
    metadataBase: new URL(site.url),
    title: {
      default: t.meta.title,
      template: `%s • ${t.meta.titleSuffix}`,
    },
    description: t.meta.description,
    keywords: [...t.meta.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: '/vi',
        en: '/en',
        'x-default': '/vi',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      alternateLocale: locale === 'vi' ? 'en_US' : 'vi_VN',
      url: `${site.url}/${locale}`,
      title: t.meta.title,
      description: t.meta.description,
      siteName: site.name,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: t.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [site.ogImage],
    },
    robots: {
      index: indexable,
      follow: indexable,
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#3e2a1c',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`h-full ${editorial.variable}`}>
      <body className="min-h-full bg-cream-50 font-sans text-coffee-900 antialiased">
        {children}
      </body>
    </html>
  );
}
