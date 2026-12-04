import { notFound } from 'next/navigation';
import { PageContent } from '@/components/PageContent';
import { site, facebookHref } from '@/data/site';
import { getDict, isLocale } from '@/lib/i18n';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: site.name,
    description: t.meta.description,
    url: `${site.url}/${locale}`,
    telephone: `+${site.zaloPhone}`,
    image: new URL(site.ogImage, site.url).toString(),
    address: {
      '@type': 'PostalAddress',
      streetAddress: locale === 'vi' ? 'Đường tỉnh 943' : 'Provincial Road 943',
      addressLocality: 'Núi Sập',
      addressRegion: 'An Giang',
      addressCountry: 'VN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.mapsUrl,
    email: site.email,
    sameAs: [facebookHref].filter(Boolean),
  };

  return (
    <>
      <PageContent initialLocale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
