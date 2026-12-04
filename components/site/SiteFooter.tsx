import { LogoMark } from '@/components/Logo';
import { PhoneIcon, MapPinIcon, MailIcon } from '@/components/icons';
import { site, telHref, facebookHref, messengerHref, zaloHref } from '@/data/site';
import { copy } from '@/lib/content';
import type { Locale } from '@/lib/i18n/config';

export function SiteFooter({ locale, onHome = false }: { locale: Locale; onHome?: boolean }) {
  const c = copy[locale];
  return (
    <>
      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <LogoMark className="footer-logo" />
            <p className="footer-name">Hương Giang<span>Coffee & Motel</span></p>
            <p>{c.footerLine}</p>
          </div>
          <div className="footer-contact">
            <a href={telHref} data-track="footer_call"><PhoneIcon />{site.phoneDisplay}</a>
            {site.email && <a href={`mailto:${site.email}`} data-track="footer_email"><MailIcon />{site.email}</a>}
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" data-track="footer_directions"><MapPinIcon />{site.address[locale]}</a>
          </div>
          <nav className="footer-links" aria-label={locale === 'vi' ? 'Liên kết hữu ích' : 'Useful links'}>
            <a href={onHome ? '#rooms' : `/${locale}#rooms`}>{locale === 'vi' ? 'Phòng & giá' : 'Rooms & rates'}</a>
            <a href={`/${locale}/policies`}>{c.policies}</a>
            <a href={`/${locale}/privacy`}>{c.privacy}</a>
            <a href={facebookHref} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={messengerHref} target="_blank" rel="noopener noreferrer" data-track="footer_messenger">Messenger</a>
            <a href={zaloHref} target="_blank" rel="noopener noreferrer" data-track="footer_zalo">Zalo</a>
          </nav>
        </div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} {site.shortName}</span><span>Núi Sập · An Giang · Việt Nam</span></div>
      </footer>
      <nav className="mobile-contact-bar" aria-label={locale === 'vi' ? 'Liên hệ nhanh' : 'Quick contact'}>
        <a href={telHref} data-track="sticky_call"><PhoneIcon />{locale === 'vi' ? 'Gọi ngay' : 'Call us'}</a>
        <a href={onHome ? '#booking' : `/${locale}#booking`} className="mobile-booking" data-track="sticky_booking">{c.available}</a>
      </nav>
    </>
  );
}
