'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

type ConnectionHints = Partial<Pick<EventTarget, 'addEventListener' | 'removeEventListener'>> & {
  saveData?: boolean;
  effectiveType?: string;
};
type NavigatorHints = Navigator & { deviceMemory?: number; connection?: ConnectionHints };

/** Native links work without JavaScript; decorative reveals are always optional. */
export function MotionEnhancements() {
  const pathname = usePathname();
  const topLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).slice(0, 24);
    const header = document.querySelector<HTMLElement>('.site-header');
    const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
    const topSentinel = document.querySelector<HTMLElement>('[data-top-sentinel]');
    const topAnchor = topLink.current;
    const sections = ['rooms', 'experience', 'cafe', 'gallery', 'location', 'faq']
      .map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.desktop-nav a[href], .mobile-nav a[href]'));
    const hints = navigator as NavigatorHints;
    const connection = hints.connection;
    const reduced = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const pending = new Set<HTMLElement>();
    let observer: IntersectionObserver | null = null;
    let navigationObserver: IntersectionObserver | null = null;
    let disposed = false;
    let generation = 0;
    let topAbove = false;

    const updateTop = (above: boolean, preserveFocus = true) => {
      topAbove = above;
      if (!topAnchor) return;
      if (above || (preserveFocus && document.activeElement === topAnchor)) {
        topAnchor.dataset.visible = 'true';
        topAnchor.removeAttribute('aria-hidden');
        topAnchor.tabIndex = 0;
      } else {
        topAnchor.removeAttribute('data-visible');
        topAnchor.setAttribute('aria-hidden', 'true');
        topAnchor.tabIndex = -1;
      }
    };
    const onTopBlur = () => updateTop(topAbove, false);
    const updateNavigation = (id?: string) => {
      navLinks.forEach((link) => {
        const url = new URL(link.href, window.location.href);
        if (id && url.origin === window.location.origin && url.pathname === window.location.pathname && url.hash === `#${id}`) {
          link.setAttribute('aria-current', 'location');
        } else link.removeAttribute('aria-current');
      });
    };
    const observeNavigation = () => {
      navigationObserver?.disconnect();
      navigationObserver = null;
      updateNavigation();
      if (disposed || typeof IntersectionObserver === 'undefined' || !sections.length) return;
      try {
        const visible = new Set<Element>();
        const bottomInset = Math.round((window.innerHeight || document.documentElement.clientHeight) * 0.6);
        const nextObserver = new IntersectionObserver((entries) => {
          if (disposed || navigationObserver !== nextObserver) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          });
          updateNavigation(sections.filter((section) => visible.has(section)).at(-1)?.id);
        }, { rootMargin: `-100px 0px -${bottomInset}px 0px`, threshold: 0 });
        navigationObserver = nextObserver;
        sections.forEach((section) => nextObserver.observe(section));
      } catch { updateNavigation(); }
    };

    const show = (element: HTMLElement, immediately = false) => {
      if (immediately) element.dataset.revealImmediate = 'true';
      element.dataset.revealState = 'visible';
      pending.delete(element);
      observer?.unobserve(element);
    };
    const stop = () => {
      generation += 1;
      observer?.disconnect();
      observer = null;
      targets.forEach((element) => show(element, true));
      header?.removeAttribute('data-scrolled');
    };
    const revealRelated = (target: Element) => {
      for (const element of pending) {
        if (element.contains(target) || target.contains(element)) show(element, true);
      }
    };
    const revealFragment = () => {
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (target) revealRelated(target);
      } catch { /* A malformed fragment must not affect content visibility. */ }
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element) revealRelated(event.target);
    };
    const configure = () => {
      stop();
      if (disposed) return;
      const constrained = (value: number | undefined) => typeof value === 'number' && value > 0 && value <= 4;
      const revealDisabled = reduced?.matches || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType ?? '')
        || constrained(hints.deviceMemory) || constrained(hints.hardwareConcurrency)
        || typeof IntersectionObserver === 'undefined';
      if (typeof IntersectionObserver === 'undefined') { updateTop(false); return; }

      try {
        // Read all geometry before changing attributes; never touch the hero or an LCP candidate.
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const below = revealDisabled ? [] : targets.filter((element) => {
          if (element.closest('.hero-section, [data-motion-static], [data-lcp]')
            || element.matches('h1') || element.querySelector('h1, .hero-section, [data-lcp], img[fetchpriority="high"]')) return false;
          const box = element.getBoundingClientRect();
          return box.top >= viewport && box.width > 0 && box.height > 0;
        });
        const sentinelAbove = sentinel ? sentinel.getBoundingClientRect().top < 0 : false;
        const topSentinelAbove = topSentinel ? topSentinel.getBoundingClientRect().top < 0 : false;
        const currentGeneration = generation;
        observer = new IntersectionObserver((entries) => {
          if (disposed || generation !== currentGeneration) return;
          try {
            for (const entry of entries) {
              if (entry.target === sentinel) {
                if (header) {
                  if (!entry.isIntersecting && entry.boundingClientRect.top < 0) header.dataset.scrolled = 'true';
                  else header.removeAttribute('data-scrolled');
                }
              } else if (entry.target === topSentinel) {
                updateTop(!entry.isIntersecting && entry.boundingClientRect.top < 0);
              } else if (entry.isIntersecting && entry.target instanceof HTMLElement) show(entry.target);
            }
          } catch { stop(); updateTop(false); }
        }, { rootMargin: '0px 0px 48px 0px', threshold: 0 });
        for (const element of below) {
          element.removeAttribute('data-reveal-immediate');
          element.dataset.revealState = 'pending';
          pending.add(element);
          observer.observe(element);
        }
        if (header && sentinel) {
          if (sentinelAbove) header.dataset.scrolled = 'true';
          observer.observe(sentinel);
        }
        updateTop(topSentinelAbove);
        if (topSentinel) observer.observe(topSentinel);
        const focused = document.activeElement;
        if (focused instanceof Element && focused !== document.body && focused !== document.documentElement) revealRelated(focused);
        revealFragment();
      } catch { stop(); updateTop(false); }
    };

    document.addEventListener('focusin', onFocus);
    window.addEventListener('hashchange', revealFragment);
    window.addEventListener('hg:locationchange', revealFragment);
    window.addEventListener('resize', observeNavigation);
    topAnchor?.addEventListener('blur', onTopBlur);
    if (reduced?.addEventListener) reduced.addEventListener('change', configure);
    else reduced?.addListener(configure);
    connection?.addEventListener?.('change', configure);
    configure();
    observeNavigation();

    return () => {
      disposed = true;
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('hashchange', revealFragment);
      window.removeEventListener('hg:locationchange', revealFragment);
      window.removeEventListener('resize', observeNavigation);
      topAnchor?.removeEventListener('blur', onTopBlur);
      if (reduced?.removeEventListener) reduced.removeEventListener('change', configure);
      else reduced?.removeListener(configure);
      connection?.removeEventListener?.('change', configure);
      navigationObserver?.disconnect();
      navigationObserver = null;
      updateNavigation();
      stop();
      updateTop(false, false);
      targets.forEach((element) => {
        element.removeAttribute('data-reveal-state');
        element.removeAttribute('data-reveal-immediate');
      });
    };
  }, [pathname]);

  const vi = pathname?.split('/')[1] !== 'en';
  return <a ref={topLink} href="#main-content" className="back-to-top" aria-label={vi ? 'Lên đầu trang' : 'Back to top'} aria-hidden="true" tabIndex={-1} data-track="back_to_top">{vi ? 'Lên đầu' : 'Top'}</a>;
}
