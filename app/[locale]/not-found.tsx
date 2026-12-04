'use client';

import { usePathname } from 'next/navigation';

export default function NotFound() {
  const vi = !usePathname()?.startsWith('/en');

  return (
    <main id="main-content" className="error-page page-width" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · Hương Giang</p>
      <h1 id="not-found-title">{vi ? 'Chưa tìm thấy trang này.' : 'We could not find this page.'}</h1>
      <p>{vi
        ? 'Liên kết có thể đã thay đổi. Về trang chủ để xem phòng nghỉ, quán cà phê và thông tin liên hệ.'
        : 'The link may have changed. Visit the home page for rooms, the cafe and contact details.'}</p>
      <div className="error-actions">
        <a className="button button-primary" href={vi ? '/vi' : '/en'}>
          {vi ? 'Về trang chủ' : 'Back to home'}
        </a>
        <a className="button" href={vi ? '/en' : '/vi'} lang={vi ? 'en' : 'vi'}>
          {vi ? 'English home page' : 'Trang chủ tiếng Việt'}
        </a>
      </div>
    </main>
  );
}
