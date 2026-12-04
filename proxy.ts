import { NextRequest, NextResponse } from 'next/server';
import { defaultLocale, isLocale, type Locale } from '@/lib/i18n/config';

const localeCookie = 'hg-locale';
const unlocalizedPage = /^\/(?:rooms\/(?:standard-double|deluxe-twin|family-suite)|policies|privacy)\/?$/;

function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (isLocale(saved)) return saved;

  const preferences = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((item) => {
      const [language, ...parameters] = item.trim().toLowerCase().split(';');
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith('q='));
      const quality = qualityParameter ? Number(qualityParameter.trim().slice(2)) : 1;
      return { language: language.split('-')[0], quality };
    })
    .filter(({ quality }) => Number.isFinite(quality) && quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality);

  return preferences.find(({ language }) => isLocale(language))?.language as Locale | undefined
    ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split('/')[1];
  if (isLocale(segment)) {
    const response = NextResponse.next();
    const isPrefetch = request.headers.has('next-router-prefetch')
      || request.headers.get('purpose') === 'prefetch';

    // A prefetched language link must not change the visitor's preference.
    if (!isPrefetch && request.cookies.get(localeCookie)?.value !== segment) {
      response.cookies.set(localeCookie, segment, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        httpOnly: true,
        sameSite: 'lax',
        secure: request.nextUrl.protocol === 'https:',
      });
      response.headers.set('Cache-Control', 'private, no-store');
    }
    return response;
  }

  // Only real pages receive a locale redirect; unknown URLs keep their 404.
  if (pathname !== '/' && !unlocalizedPage.test(pathname)) return NextResponse.next();

  const locale = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  matcher: [
    '/((?!api(?:/|$)|og(?:/|$)|_next(?:/|$)|images(?:/|$)|fonts(?:/|$)|.*\\.[^/]+$).*)',
  ],
};
