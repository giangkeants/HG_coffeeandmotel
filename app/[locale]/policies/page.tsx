import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ExperienceEvents } from '@/components/site/ExperienceEvents';
import { site, telHref, messengerHref } from '@/data/site';
import { copy } from '@/lib/content';
import { isLocale } from '@/lib/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = copy[locale].policies;
  const description = locale === 'vi' ? 'Cách hỏi đặt phòng, xác nhận giá và trao đổi điều kiện lưu trú tại Hương Giang Coffee and Motel.' : 'How to enquire, confirm rates and discuss your stay at Hương Giang Coffee and Motel.';
  return {
    title, description,
    alternates: { canonical: `/${locale}/policies`, languages: { vi: '/vi/policies', en: '/en/policies', 'x-default': '/vi/policies' } },
    openGraph: { type: 'website', title, description, url: `${site.url}/${locale}/policies`, siteName: site.name, locale: locale === 'vi' ? 'vi_VN' : 'en_US', images: [{ url: site.ogImage, alt: site.name }] },
    twitter: { card: 'summary_large_image', title, description, images: [site.ogImage] },
  };
}

export default async function PoliciesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const vi = locale === 'vi';
  const c = copy[locale];
  const sections = vi ? [
    { title: 'Từ yêu cầu đến xác nhận', body: 'Phần lên kế hoạch giúp bạn chọn ngày, loại phòng và số khách, xem chi phí tham khảo rồi soạn một yêu cầu. Yêu cầu chỉ được gửi khi bạn chủ động gửi qua tin nhắn hoặc email. Việc tạo hoặc sao chép yêu cầu trên website chưa giữ phòng. Lễ tân sẽ xác nhận tình trạng phòng và điều kiện cụ thể trực tiếp với bạn.' },
    { title: 'Giá phòng và dịch vụ đi kèm', body: 'Các mức giá hiện tại đang được dùng tạm để tham khảo theo loại phòng. Giá cuối cùng phụ thuộc ngày lưu trú, số khách, phụ thu và các dịch vụ được xác nhận cho yêu cầu của bạn. Hãy hỏi rõ tổng chi phí, những gì đã bao gồm và hình thức thanh toán trước khi đồng ý đặt.' },
    { title: 'Giờ đến và giờ đi', body: 'Website chưa công bố giờ nhận và trả phòng cố định. Vui lòng trao đổi giờ đến, giờ đi và nhu cầu đến khuya, nhận sớm hoặc trả muộn với lễ tân. Các yêu cầu này cần được xác nhận theo tình trạng phòng và có thể có phụ thu được thông báo trước.' },
    { title: 'Giữ phòng, đặt cọc, thay đổi và hủy', body: 'Điều kiện giữ phòng, số tiền đặt cọc nếu có, thời hạn thanh toán, thay đổi, hủy và hoàn tiền sẽ được trao đổi cho từng yêu cầu trước khi xác nhận. Website không thu tiền, không yêu cầu thông tin thẻ và không tự xác nhận đặt phòng. Nếu kế hoạch thay đổi, hãy liên hệ qua kênh bạn đã dùng để nhận xác nhận.' },
    { title: 'Sức chứa và nhu cầu riêng', body: 'Diện tích, số giường, sức chứa và tiện nghi đang được trình bày ở mức tham khảo. Hãy cho lễ tân biết số người lớn, trẻ em và nhu cầu giường. Với nhóm đông, xe lớn, thú cưng hoặc nhu cầu hỗ trợ cụ thể, vui lòng hỏi trước để cơ sở xác nhận khả năng đáp ứng.' },
    { title: 'Ảnh phòng và quán cà phê', body: 'Một số loại phòng có thể dùng ảnh minh họa được ghi chú rõ. Bạn có thể yêu cầu ảnh và mô tả đúng loại phòng trước khi xác nhận. Menu, giá đồ uống và giờ phục vụ dịp lễ của quán cà phê được quán xác nhận trực tiếp.' },
  ] : [
    { title: 'From an enquiry to a confirmed stay', body: 'The trip planner helps you choose dates, a room and guest numbers, view an indicative cost and prepare an enquiry. It is sent only when you send your message or email. Creating or copying the request does not reserve a room. Reception will confirm availability and the specific terms directly with you.' },
    { title: 'Rates and included services', body: 'Current room rates are provisional and indicative. The final price depends on your dates, guest numbers, supplements and the services confirmed for your request. Please ask about the total cost, what is included and payment arrangements before agreeing to book.' },
    { title: 'Arrival and departure', body: 'This website does not currently publish fixed check-in and check-out times. Please discuss your arrival, departure and any night arrival, early check-in or late check-out with reception. Requests are subject to confirmation and any additional charge will be communicated before you agree.' },
    { title: 'Reservations, deposits, changes and cancellation', body: 'Reservation, deposit, payment deadline, change, cancellation and refund terms will be provided for your request before confirmation. This website does not collect payments or card details, or automatically confirm bookings. If your plans change, contact reception through the channel used for your confirmation.' },
    { title: 'Capacity and particular requirements', body: 'Room areas, bed counts, capacity and amenities are indicative. Tell reception the number of adults and children and your bed preferences. Please ask in advance about larger groups, large vehicles, pets or particular assistance so the property can confirm what is available.' },
    { title: 'Photos and the cafe', body: 'Some room categories may use clearly labelled illustrative photos. You can ask for photos and details of the actual room before confirming. The cafe can confirm its current menu, drink prices and holiday opening hours directly.' },
  ];
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" className="subpage" tabIndex={-1}>
        <article className="page-width section-pad prose">
          <nav className="breadcrumbs" aria-label={vi ? 'Đường dẫn trang' : 'Breadcrumb'}><Link href={`/${locale}`}>{vi ? 'Trang chủ' : 'Home'}</Link><span aria-hidden="true">/</span><span aria-current="page">{c.policies}</span></nav>
          <div className="page-heading"><p className="eyebrow">{vi ? 'Chuẩn bị cho chuyến đi' : 'Before your visit'}</p><h1>{c.policies}</h1><p>{vi ? 'Những điều cần trao đổi để mỗi chuyến đi bắt đầu rõ ràng và thoải mái.' : 'A few things to discuss so your stay begins with clear expectations.'}</p></div>
          {sections.map((section) => <section className="prose-section" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}
          <section className="prose-section"><h2>{vi ? 'Trao đổi với chúng tôi' : 'Speak with us'}</h2><p>{site.address[locale]}</p><p><a href={telHref} data-track="policies_call">{site.phoneDisplay}</a><br /><a href={`mailto:${site.email}`} data-track="policies_email">{site.email}</a></p><div className="room-detail-actions"><a className="button button-primary" href={`/${locale}#booking`}>{c.plan}</a><a className="button button-secondary" href={messengerHref} target="_blank" rel="noopener noreferrer" data-track="policies_messenger">{c.messenger}</a></div></section>
        </article>
      </main>
      <SiteFooter locale={locale} /><ExperienceEvents locale={locale} />
    </>
  );
}
