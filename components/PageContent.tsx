import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from './site/SiteHeader';
import { SiteFooter } from './site/SiteFooter';
import { RoomCards } from './site/RoomCards';
import { RoomExplorer } from './site/RoomExplorer';
import { VisitExperience } from './site/VisitExperience';
import { GalleryExperience } from './site/GalleryExperience';
import { BookingPlanner } from './site/BookingPlanner';
import { MapPreview } from './site/MapPreview';
import { CafeMenu } from './site/CafeMenu';
import { ExperienceEvents } from './site/ExperienceEvents';
import { MotionEnhancements } from './site/MotionEnhancements';
import { BedIcon, CoffeeIcon, ClockIcon, PhoneIcon, MapPinIcon, MessengerIcon, ChatIcon, CheckIcon } from './icons';
import { site, telHref, messengerHref, zaloHref } from '@/data/site';
import { copy, faqs } from '@/lib/content';
import type { Locale } from '@/lib/i18n/config';
import type { RoomId } from '@/data/rooms';

export function PageContent({ initialLocale: locale, initialRoomId }: { initialLocale: Locale; initialRoomId?: RoomId }) {
  const c = copy[locale];
  const vi = locale === 'vi';
  const experiences = [
    { id: 'rooms', Icon: BedIcon, title: vi ? 'Một chỗ nghỉ vừa vặn' : 'A room that feels right', detail: vi ? 'Chọn không gian của bạn' : 'Find your own little space' },
    { id: 'cafe', Icon: CoffeeIcon, title: vi ? 'Một ly cà phê, thong thả' : 'A coffee, at your own pace', detail: `${site.hours.cafe} · ${c.daily}` },
    { id: 'location', Icon: MapPinIcon, title: vi ? 'Một điểm hẹn ở Núi Sập' : 'A meeting place in Nui Sap', detail: vi ? 'An Giang, miền Tây' : 'An Giang, Mekong Delta' },
  ];
  const bookingSteps = [
    { Icon: BedIcon, title: vi ? 'Chọn ngày và phòng' : 'Pick your dates and room', detail: vi ? 'Xem tạm tính cho chuyến đi của bạn.' : 'See an indicative cost for your trip.' },
    { Icon: ChatIcon, title: vi ? 'Gửi lời nhắn cho lễ tân' : 'Send a message to reception', detail: vi ? 'Sao chép yêu cầu hoặc soạn email.' : 'Copy your enquiry or prepare an email.' },
    { Icon: CheckIcon, title: vi ? 'Nhận xác nhận trực tiếp' : 'Get a personal confirmation', detail: vi ? 'Thống nhất phòng, giá và điều kiện lưu trú.' : 'Agree on the room, rate and booking terms.' },
  ];
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" tabIndex={-1}>
        <span className="header-sentinel" data-header-sentinel aria-hidden="true" />
        <section className="hero-section page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="tiny-sun" aria-hidden="true">✳</span>{c.eyebrow}</p>
            <h1 id="hero-title"><span>{vi ? 'Ở lại' : 'Stay'}</span>{' '}<em>{vi ? 'một chút.' : 'a little.'}</em></h1>
            <p className="hero-subtitle">{c.sip}</p>
            <p className="hero-description">{c.intro}</p>
            <div className="inline-actions"><a className="button button-primary" href="#rooms" data-track="hero_rooms">{c.exploreRooms}</a><a className="button button-quiet" href="#booking" data-track="hero_booking">{c.plan}</a></div>
            <div className="hero-essentials"><span><ClockIcon />{vi ? 'Lễ tân 24/7' : 'Reception 24/7'}</span><span><CoffeeIcon />{vi ? 'Cà phê tại chỗ' : 'On-site cafe'}</span><span><MapPinIcon />Núi Sập</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-photo-frame"><figure className="hero-main-photo"><Image src="/images/cafe/cafe.jpg" alt={vi ? 'Góc quán cà phê Hương Giang dưới những dãy đèn buổi tối' : 'Huong Giang cafe beneath the evening lights'} fill loading="eager" fetchPriority="high" sizes="(max-width: 767px) 85vw, (min-width: 1440px) 570px, 44vw" className="photo-cover" /><figcaption><span>{vi ? 'Khoảnh khắc Hương Giang' : 'A Huong Giang moment'}</span>{vi ? 'Một góc để chậm lại.' : 'A little place to slow down.'}</figcaption></figure></div>
            <div className="hero-stamp" aria-hidden="true"><CoffeeIcon /><span>STAY<br />& SIP</span></div>
            <span className="hero-side-note" aria-hidden="true">NÚI SẬP · AN GIANG</span>
            <a className="hero-room-peek" href="#rooms"><span className="peek-photo"><Image src="/images/rooms/2people.jpg" alt="" fill sizes="160px" className="photo-cover" /></span><span><BedIcon />{vi ? 'Nghỉ ngơi thật gần.' : 'Rest is right here.'}</span></a>
          </div>
        </section>
        <span className="top-sentinel" data-top-sentinel aria-hidden="true" />

        <nav className="experience-rail page-width" aria-label={vi ? 'Chọn trải nghiệm tại Hương Giang' : 'Choose your Huong Giang experience'}>
          {experiences.map(({ id, Icon, title, detail }) => <a className="experience-link" key={id} href={`#${id}`}><span className="experience-icon" aria-hidden="true"><Icon /></span><span><strong>{title}</strong><small>{detail}</small></span></a>)}
        </nav>

        <section id="about" className="story-section page-width" aria-labelledby="story-title">
          <div className="story-heading" data-reveal><span className="story-ampersand" aria-hidden="true">&</span><p className="eyebrow">{vi ? 'Chào bạn, chúng tôi là Hương Giang' : 'Hello, we are Huong Giang'}</p><h2 id="story-title">{c.storyTitle}</h2><p className="story-signature">Coffee. Company. A place to stay.</p></div>
          <div className="story-copy" data-reveal data-reveal-delay="1"><p className="lead">{c.storyLead}</p><p>{c.storyBody}</p><div className="stay-facts"><div><ClockIcon /><strong>{site.hours.reception}</strong><span>{c.reception}</span></div><div><CoffeeIcon /><strong>{site.hours.cafe}</strong><span>{c.cafe}</span></div></div></div>
        </section>

        <section id="rooms" className="rooms-section section-pad" aria-labelledby="rooms-title"><div className="page-width"><div className="section-heading" data-reveal><div><p className="eyebrow">{c.roomEyebrow}</p><h2 id="rooms-title">{c.roomTitle}</h2></div><p>{c.roomIntro}</p></div><RoomExplorer locale={locale}><RoomCards locale={locale} /></RoomExplorer><p className="section-note">{c.roomNote}</p></div></section>

        <VisitExperience locale={locale} />

        <section id="cafe" className="cafe-section section-pad" aria-labelledby="cafe-title"><div className="page-width cafe-layout"><div className="cafe-art" data-reveal><figure className="cafe-main-photo"><Image src="/images/cafe/cafe_view.jpg" alt={vi ? 'Góc nhìn từ quán cà phê Hương Giang' : 'A view from Huong Giang cafe'} fill sizes="(max-width: 767px) 85vw, (min-width: 1440px) 550px, 44vw" className="photo-cover" /><figcaption>Núi Sập, An Giang</figcaption></figure><div className="cafe-hours"><CoffeeIcon /><span>{c.hours}</span><strong>{site.hours.cafe}</strong><small>{c.daily}</small></div><span className="cafe-art-note" aria-hidden="true">a little coffee, a little pause.</span></div><div className="cafe-copy" data-reveal data-reveal-delay="1"><p className="eyebrow">{c.cafeEyebrow}</p><h2 id="cafe-title">{c.cafeTitle}</h2><p>{c.cafeBody}</p><CafeMenu locale={locale} /></div></div></section>

        <section id="gallery" className="gallery-section page-width section-pad" aria-labelledby="gallery-title"><div className="section-heading" data-reveal><div><p className="eyebrow">{c.galleryEyebrow}</p><h2 id="gallery-title">{c.galleryTitle}</h2></div><p>{c.galleryIntro}</p></div><GalleryExperience locale={locale} /></section>

        <section className="booking-section section-pad" aria-labelledby="booking-title"><div className="page-width booking-layout"><div className="booking-intro"><p className="eyebrow">{c.bookingEyebrow}</p><h2 id="booking-title">{c.bookingTitle}</h2><p>{c.bookingIntro}</p><ol className="booking-steps">{bookingSteps.map(({ Icon, title, detail }) => <li key={title}><span className="booking-step-icon"><Icon /></span><div><strong>{title}</strong><p>{detail}</p></div></li>)}</ol><div className="booking-human"><span className="human-mark" aria-hidden="true"><PhoneIcon /></span><div><strong>{c.direct}</strong><p>{c.directNote}</p><a href={telHref} data-track="booking_call">{site.phoneDisplay}</a></div></div><Link className="text-link" href={`/${locale}/policies`}>{c.policies}</Link></div><BookingPlanner locale={locale} initialRoomId={initialRoomId} /></div></section>

        <section id="location" className="location-section page-width section-pad" aria-labelledby="location-title"><div className="location-copy" data-reveal><p className="eyebrow">{c.locationEyebrow}</p><h2 id="location-title">{c.locationTitle}</h2><p>{c.locationBody}</p><address>{site.address[locale]}</address><div className="inline-actions"><a className="button button-primary" href={site.mapsUrl} target="_blank" rel="noopener noreferrer" data-track="location_directions"><MapPinIcon />{c.maps}</a><a className="text-link" href={telHref} data-track="location_call">{c.call}</a></div><a className="map-review-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{c.reviews}</a></div><div className="location-map-frame" data-reveal data-reveal-delay="1"><span className="location-map-label"><MapPinIcon />Núi Sập, An Giang</span><MapPreview locale={locale} /></div></section>

        <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title"><div className="page-width faq-layout"><div><p className="eyebrow">{c.faqEyebrow}</p><h2 id="faq-title">{c.faqTitle}</h2><p className="muted">{vi ? 'Chưa thấy câu trả lời bạn cần? Lễ tân luôn là nơi xác nhận thông tin cho chuyến đi của bạn.' : 'Still have a question? Reception can confirm the details for your visit.'}</p><a className="text-link" href={telHref}>{c.call}</a></div><div className="faq-list">{faqs[locale].map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>

        <section className="contact-banner page-width" aria-labelledby="contact-title" data-reveal><span className="contact-illustration" aria-hidden="true"><CoffeeIcon /></span><div className="contact-banner-copy"><p className="eyebrow">Coffee. Company. A place to stay.</p><h2 id="contact-title">{c.contactTitle}</h2><p>{c.contactBody}</p><div className="contact-banner-actions"><a className="button button-light" href={messengerHref} target="_blank" rel="noopener noreferrer" data-track="contact_messenger"><MessengerIcon />{c.messenger}</a><a className="button button-secondary" href={zaloHref} target="_blank" rel="noopener noreferrer" data-track="contact_zalo">{c.zalo}</a></div></div></section>
      </main>
      <SiteFooter locale={locale} onHome />
      <ExperienceEvents locale={locale} />
      <MotionEnhancements />
    </>
  );
}
