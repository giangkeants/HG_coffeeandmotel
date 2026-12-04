'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { LogoMark } from '@/components/Logo';
import { XIcon } from '@/components/icons';
import { site } from '@/data/site';
import { locales, localeLabels, localeShort, type Locale } from '@/lib/i18n/config';

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [suffix, setSuffix] = useState('');
  const vi = locale === 'vi';
  const nav = [
    ['rooms', vi ? 'Phòng nghỉ' : 'Rooms'],
    ['experience', vi ? 'Trải nghiệm' : 'Experiences'],
    ['cafe', vi ? 'Cà phê' : 'Café'],
    ['gallery', vi ? 'Hình ảnh' : 'Gallery'],
    ['location', vi ? 'Vị trí' : 'Location'],
    ['faq', vi ? 'Hỏi đáp' : 'FAQ'],
  ];
  const home = `/${locale}`;
  const onHome = pathname === home || pathname === `${home}/`;

  useEffect(() => {
    const update = () => setSuffix(`${window.location.search}${window.location.hash}`);
    update();
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    window.addEventListener('hg:locationchange', update);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('popstate', update);
      window.removeEventListener('hg:locationchange', update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = original; };
  }, [menuOpen]);

  const localeHref = (next: Locale) => {
    const path = (pathname || home).replace(/^\/(vi|en)(?=\/|$)/, `/${next}`);
    return `${path.startsWith(`/${next}`) ? path : `/${next}`}${suffix}`;
  };

  const preserveLocation = (event: MouseEvent<HTMLAnchorElement>, next: Locale) => {
    const path = window.location.pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${next}`);
    event.currentTarget.href = `${path}${window.location.search}${window.location.hash}`;
  };

  const closeMenu = () => dialog.current?.close();
  const languageSwitch = (
    <div className="language-switch" role="group" aria-label={vi ? 'Ngôn ngữ' : 'Language'}>
      {locales.map((next) => next === locale ? (
        <span key={next} aria-current="true" lang={next}>{localeShort[next]}</span>
      ) : (
        <a key={next} href={localeHref(next)} hrefLang={next} lang={next}
          aria-label={`${vi ? 'Chuyển sang' : 'Switch to'} ${localeLabels[next]}`}
          onClick={(event) => preserveLocation(event, next)} data-track="language_change">
          {localeShort[next]}
        </a>
      ))}
    </div>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">{vi ? 'Đến nội dung chính' : 'Skip to main content'}</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href={home} aria-label={`${site.name} — ${vi ? 'Trang chủ' : 'Home'}`}>
            <span className="brand-mark" aria-hidden="true"><LogoMark /></span>
            <span><span className="brand-name">{site.shortName}</span><span className="brand-subtitle">Coffee & Motel</span></span>
          </a>
          <nav className="desktop-nav" aria-label={vi ? 'Điều hướng chính' : 'Main navigation'}>
            {nav.map(([id, label]) => <a key={id} href={`${onHome ? '' : home}#${id}`}>{label}</a>)}
          </nav>
          <div className="header-actions">
            {languageSwitch}
            <a className="button button-primary header-booking" href={`${onHome ? '' : home}#booking`} data-track="header_booking">
              {vi ? 'Hỏi đặt phòng' : 'Enquire about a stay'}
            </a>
            <button type="button" ref={menuButton} className="icon-button menu-toggle"
              aria-label={vi ? 'Mở menu' : 'Open menu'} aria-haspopup="dialog" aria-expanded={menuOpen}
              aria-controls="site-menu" onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <noscript>
          <nav className="no-script-nav" aria-label={vi ? 'Các mục trên trang' : 'Page sections'}>
            {nav.map(([id, label]) => <a key={id} href={`${onHome ? '' : home}#${id}`}>{label}</a>)}
          </nav>
        </noscript>
      </header>
      <dialog ref={dialog} id="site-menu" className="mobile-menu" aria-labelledby="site-menu-title"
        onClose={() => { setMenuOpen(false); menuButton.current?.focus({ preventScroll: true }); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeMenu();
        }}>
        <div className="menu-content">
          <div className="menu-heading">
            <p id="site-menu-title" className="eyebrow">{vi ? 'Khám phá Hương Giang' : 'Explore Hương Giang'}</p>
            <button className="icon-button menu-close" type="button" autoFocus onClick={closeMenu} aria-label={vi ? 'Đóng menu' : 'Close menu'}><XIcon /></button>
          </div>
          <nav className="mobile-nav" aria-label={vi ? 'Điều hướng chính' : 'Main navigation'}>
            {nav.map(([id, label]) => <a key={id} href={`${onHome ? '' : home}#${id}`} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="button button-primary" href={`${onHome ? '' : home}#booking`} onClick={closeMenu} data-track="menu_booking">{vi ? 'Hỏi đặt phòng' : 'Enquire about a stay'}</a>
          <p className="muted">{vi ? 'Một chỗ nghỉ, một ly cà phê, một nhịp chậm hơn.' : 'A place to rest. A cup of coffee. A slower pace.'}</p>
        </div>
      </dialog>
    </>
  );
}
