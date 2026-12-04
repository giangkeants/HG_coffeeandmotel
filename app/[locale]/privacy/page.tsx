import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ExperienceEvents } from '@/components/site/ExperienceEvents';
import { site, telHref } from '@/data/site';
import { copy } from '@/lib/content';
import { isLocale } from '@/lib/i18n/config';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = copy[locale].privacy;
  const description = locale === 'vi' ? 'Thông tin về lựa chọn ngôn ngữ, yêu cầu lưu trú và các dịch vụ bên ngoài trên website Hương Giang.' : 'How language preferences, stay enquiries and external services work on the Hương Giang website.';
  return {
    title, description,
    alternates: { canonical: `/${locale}/privacy`, languages: { vi: '/vi/privacy', en: '/en/privacy', 'x-default': '/vi/privacy' } },
    openGraph: { type: 'website', title, description, url: `${site.url}/${locale}/privacy`, siteName: site.name, locale: locale === 'vi' ? 'vi_VN' : 'en_US', images: [{ url: site.ogImage, alt: site.name }] },
    twitter: { card: 'summary_large_image', title, description, images: [site.ogImage] },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const vi = locale === 'vi';
  const c = copy[locale];
  const sections = vi ? [
    { title: 'Yêu cầu lưu trú nằm trong trình duyệt của bạn', body: 'Phần lên kế hoạch xử lý ngày đến, ngày đi, loại phòng và số khách ngay trong trình duyệt để tính chi phí tham khảo và soạn yêu cầu. Website hiện không có hệ thống tiếp nhận, lưu trữ hoặc tự gửi các yêu cầu này đến cơ sở; cũng không yêu cầu tên, thông tin thẻ hay thanh toán trực tuyến. Đóng hoặc tải lại trang có thể làm mất nội dung đang soạn.' },
    { title: 'Chỉ chuyển nội dung khi bạn chủ động', body: 'Nút sao chép ghi bản yêu cầu vào bộ nhớ tạm của thiết bị khi bạn chọn dùng. Nút email mở ứng dụng email với nội dung soạn sẵn; bạn kiểm tra và gửi trong ứng dụng đó. Với Messenger hoặc Zalo, bạn mở dịch vụ rồi chủ động gửi lời nhắn. Nội dung và thông tin liên hệ bạn cung cấp qua các kênh này được xử lý trong kênh liên hệ tương ứng. Chỉ chia sẻ những thông tin cần thiết để hỏi và xác nhận lưu trú.' },
    { title: 'Ghi nhớ ngôn ngữ', body: 'Website dùng cookie hg-locale để ghi nhớ lựa chọn Tiếng Việt hoặc English trong tối đa một năm. Cookie này chỉ lưu mã ngôn ngữ, không lưu bản yêu cầu hay thông tin liên hệ và được đặt để máy chủ sử dụng. Bạn có thể xóa hoặc chặn cookie trong cài đặt trình duyệt; các đường dẫn /vi và /en vẫn cho phép chọn ngôn ngữ trực tiếp.' },
    { title: 'Bản đồ và các liên kết bên ngoài', body: 'Bản đồ Google chỉ được tải sau khi bạn chọn “Xem bản đồ”. Khi tải bản đồ hoặc mở Google Maps, Facebook, Messenger hay Zalo, trình duyệt kết nối với nhà cung cấp tương ứng và chính sách của họ áp dụng. Bạn có thể gọi trực tiếp mà không cần tải bản đồ hoặc mở mạng xã hội.' },
    { title: 'Đo lường và dữ liệu kỹ thuật', body: 'Website hiện chưa kết nối dịch vụ quảng cáo hoặc phân tích hành vi bên ngoài. Các sự kiện tương tác, chỉ số trải nghiệm và lỗi được chuẩn bị dưới dạng tín hiệu nội bộ trong trang, không kèm nội dung yêu cầu hay thông tin liên hệ và không được gửi đến nhà cung cấp phân tích. Dịch vụ lưu trữ website có thể xử lý dữ liệu kỹ thuật cần thiết để phục vụ trang và vận hành hệ thống theo cấu hình và chính sách của họ.' },
    { title: 'Khi cần trao đổi về dữ liệu', body: 'Nếu bạn đã gửi thông tin qua email hoặc tin nhắn và muốn hỏi về nội dung đã cung cấp, vui lòng liên hệ Hương Giang qua thông tin bên dưới hoặc kênh đã dùng. Tránh gửi thông tin thẻ, giấy tờ hay dữ liệu nhạy cảm qua phần yêu cầu tham khảo.' },
  ] : [
    { title: 'Your enquiry stays in your browser', body: 'The trip planner processes arrival and departure dates, room choice and guest numbers in your browser to calculate an indicative cost and prepare an enquiry. This website currently has no system to receive, store or automatically send these enquiries to the property. It does not ask for your name, card details or online payment. Closing or reloading the page may clear what you are drafting.' },
    { title: 'You choose when to share', body: 'The copy button writes the enquiry to your device clipboard when you choose it. The email button opens your email application with a draft; you review and send it there. With Messenger or Zalo, you open the service and choose to send your message. Content and contact details you provide through these channels are handled within the respective service. Share only what is needed to enquire and confirm your stay.' },
    { title: 'Remembering your language', body: 'The hg-locale cookie remembers your Vietnamese or English preference for up to one year. It stores only a language code, not your enquiry or contact details, and is set for use by the server. You can delete or block cookies in your browser settings. The /vi and /en links still let you choose a language directly.' },
    { title: 'Maps and external links', body: 'The Google map loads only after you select “Load map”. When loading the map or opening Google Maps, Facebook, Messenger or Zalo, your browser connects to the respective provider and its policies apply. You can call the property without loading the map or visiting a social network.' },
    { title: 'Measurement and technical data', body: 'This website is not currently connected to an external advertising or behavioural analytics service. Interaction, experience metrics and error events are prepared as internal page signals, without enquiry content or contact details, and are not sent to an analytics provider. The website hosting service may process technical data needed to serve the website and operate its systems according to its configuration and policies.' },
    { title: 'Questions about information you have shared', body: 'If you have sent information by email or message and want to ask about it, contact Hương Giang using the details below or the same channel you used. Please do not send card details, identity documents or sensitive information in an indicative enquiry.' },
  ];
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" className="subpage" tabIndex={-1}>
        <article className="page-width section-pad prose">
          <nav className="breadcrumbs" aria-label={vi ? 'Đường dẫn trang' : 'Breadcrumb'}><Link href={`/${locale}`}>{vi ? 'Trang chủ' : 'Home'}</Link><span aria-hidden="true">/</span><span aria-current="page">{c.privacy}</span></nav>
          <div className="page-heading"><p className="eyebrow">{vi ? 'Thông tin về website' : 'About this website'}</p><h1>{c.privacy}</h1><p>{vi ? 'Cách website hiện tại xử lý lựa chọn của bạn và mở các kênh liên hệ.' : 'How the current website handles your choices and opens contact channels.'}</p></div>
          {sections.map((section) => <section className="prose-section" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}
          <section className="prose-section"><h2>{vi ? 'Liên hệ Hương Giang' : 'Contact Hương Giang'}</h2><p>{site.address[locale]}</p><p><a href={`mailto:${site.email}`} data-track="privacy_email">{site.email}</a><br /><a href={telHref} data-track="privacy_call">{site.phoneDisplay}</a></p><Link className="button button-secondary" href={`/${locale}`}>{c.backHome}</Link></section>
        </article>
      </main>
      <SiteFooter locale={locale} /><ExperienceEvents locale={locale} />
    </>
  );
}
