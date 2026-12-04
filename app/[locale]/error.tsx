'use client';

import { usePathname } from 'next/navigation';

export default function ErrorPage({ reset }: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const vi = !usePathname()?.startsWith('/en');
  const home = vi ? '/vi' : '/en';

  return (
    <main id="main-content" className="error-page page-width" aria-labelledby="error-title">
      <p className="eyebrow">Hương Giang Coffee and Motel</p>
      <h1 id="error-title">{vi ? 'Trang chưa thể tải lúc này.' : 'This page could not load.'}</h1>
      <p>{vi
        ? 'Bạn có thể thử tải lại hoặc quay về trang chủ để tiếp tục tìm phòng và liên hệ lễ tân.'
        : 'Try again, or return to the home page to explore the rooms and contact reception.'}</p>
      <div className="error-actions">
        <button className="button button-primary" type="button" onClick={reset}>
          {vi ? 'Thử lại' : 'Try again'}
        </button>
        <a className="button" href={home}>{vi ? 'Về trang chủ' : 'Back to home'}</a>
      </div>
    </main>
  );
}
