import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { RoomCards } from '@/components/site/RoomCards';
import { ExperienceEvents } from '@/components/site/ExperienceEvents';
import { rooms, formatPrice } from '@/data/rooms';
import { site, telHref } from '@/data/site';
import { amenities, copy, faqs, roomCopy } from '@/lib/content';
import { isLocale } from '@/lib/i18n/config';

type Props = { params: Promise<{ locale: string; roomId: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ roomId: room.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, roomId } = await params;
  const room = rooms.find((entry) => entry.id === roomId);
  if (!isLocale(locale) || !room) return {};
  const text = roomCopy[locale][room.id];
  const title = locale === 'vi' ? `Phòng ${text.name}` : `${text.name} room`;
  const description = text.description;
  const path = `/${locale}/rooms/${room.id}`;
  return {
    title, description,
    alternates: { canonical: path, languages: { vi: `/vi/rooms/${room.id}`, en: `/en/rooms/${room.id}`, 'x-default': `/vi/rooms/${room.id}` } },
    openGraph: {
      type: 'website', title: `${title} · ${site.shortName}`, description, url: `${site.url}${path}`,
      siteName: site.name, locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      alternateLocale: locale === 'vi' ? 'en_US' : 'vi_VN',
      images: [{ url: room.image, alt: room.imageIllustrative ? copy[locale].illustrative : `${title} · ${text.type}` }],
    },
    twitter: { card: 'summary_large_image', title: `${title} · ${site.shortName}`, description, images: [room.image] },
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { locale, roomId } = await params;
  if (!isLocale(locale)) notFound();
  const room = rooms.find((entry) => entry.id === roomId);
  if (!room) notFound();
  const vi = locale === 'vi';
  const c = copy[locale];
  const text = roomCopy[locale][room.id];
  const title = vi ? `Phòng ${text.name}` : `${text.name} room`;
  const path = `/${locale}/rooms/${room.id}`;
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: vi ? 'Trang chủ' : 'Home', item: `${site.url}/${locale}` },
      { '@type': 'ListItem', position: 2, name: vi ? 'Phòng nghỉ' : 'Rooms', item: `${site.url}/${locale}#rooms` },
      { '@type': 'ListItem', position: 3, name: title, item: `${site.url}${path}` },
    ],
  };

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" className="subpage" tabIndex={-1}>
        <section className="page-width section-pad">
          <nav className="breadcrumbs" aria-label={vi ? 'Đường dẫn trang' : 'Breadcrumb'}>
            <Link href={`/${locale}`}>{vi ? 'Trang chủ' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href={`/${locale}#rooms`}>{vi ? 'Phòng nghỉ' : 'Rooms'}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{text.name}</span>
          </nav>
          <div className="page-heading"><p className="eyebrow">{text.occasion}</p><h1>{title}</h1><p>{text.description}</p></div>
          <div className="room-detail-layout">
            <div className="room-detail-photos">
              {room.gallery.map((source, index) => (
                <figure key={source}>
                  <div className="room-detail-photo">
                    <Image src={source} alt={room.imageIllustrative ? c.illustrative : `${title} · ${text.type} · ${vi ? 'Góc nhìn' : 'View'} ${index + 1}`}
                      fill priority={index === 0} sizes="(min-width: 1100px) 650px, (min-width: 768px) 55vw, 92vw" className="photo-cover" />
                  </div>
                  {room.imageIllustrative && <figcaption className="notice">{vi ? 'Ảnh đang dùng để minh họa. Lễ tân sẽ gửi ảnh đúng loại phòng khi bạn hỏi đặt.' : 'This photo is illustrative. Reception can share photos of the actual room when you enquire.'}</figcaption>}
                </figure>
              ))}
            </div>
            <div className="room-detail-info">
              <p className="eyebrow">{c.from}</p><p className="room-price"><strong>{formatPrice(room.pricePerNight, locale)}</strong> <span>{c.night}</span></p>
              <p className="muted">{vi ? 'Mức giá hiện tại đang dùng tạm để tham khảo. Giá cuối cùng theo ngày lưu trú được lễ tân xác nhận.' : 'The current rate is provisional and indicative. Reception will confirm the final rate for your dates.'}</p>
              <dl className="room-detail-facts">
                <div><dt>{vi ? 'Loại phòng' : 'Room arrangement'}</dt><dd>{text.type}</dd></div>
                <div><dt>{vi ? 'Diện tích tham khảo' : 'Indicative area'}</dt><dd>{room.size}</dd></div>
                <div><dt>{vi ? 'Sức chứa tham khảo' : 'Indicative capacity'}</dt><dd>{room.capacity} {c.guests}</dd></div>
                <div><dt>{vi ? 'Số giường tham khảo' : 'Indicative beds'}</dt><dd>{room.bedCount}</dd></div>
              </dl>
              <h2>{vi ? 'Tiện nghi tham khảo' : 'Indicative amenities'}</h2>
              <ul className="detail-amenities">{room.amenityIds.map((id) => <li key={id}>{amenities[locale][id]}</li>)}</ul>
              <p className="notice">{c.roomNote} {vi ? 'Hãy cho chúng tôi biết số người lớn, trẻ em và nhu cầu giường trước khi xác nhận.' : 'Please share the number of adults and children, and your bed preferences before confirming.'}</p>
              <div className="room-detail-actions">
                <a className="button button-primary" href={`/${locale}?room=${room.id}#booking`} data-track="detail_booking">{c.choose}</a>
                <a className="button button-secondary" href={telHref} data-track="detail_call">{c.call}</a>
              </div>
              <Link className="text-link" href={`/${locale}/policies`}>{c.policies}</Link>
            </div>
          </div>
        </section>
        <section className="page-width section-pad detail-faq" aria-labelledby="detail-faq-heading">
          <div className="page-heading"><p className="eyebrow">{c.faqEyebrow}</p><h2 id="detail-faq-heading">{vi ? 'Trước khi chọn phòng' : 'Before choosing your room'}</h2></div>
          <div className="faq-list">{faqs[locale].slice(1, 5).map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
        </section>
        <section className="page-width section-pad related-rooms" aria-labelledby="related-rooms-heading">
          <div className="page-heading"><p className="eyebrow">{vi ? 'Thêm một lựa chọn' : 'Another possibility'}</p><h2 id="related-rooms-heading">{vi ? 'Những căn phòng khác' : 'More rooms to explore'}</h2></div>
          <RoomCards locale={locale} exclude={room.id} />
        </section>
      </main>
      <SiteFooter locale={locale} /><ExperienceEvents locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
    </>
  );
}
