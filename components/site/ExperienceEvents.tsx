'use client';

import { useCallback, useEffect } from 'react';
import { useReportWebVitals } from 'next/web-vitals';
import type { Locale } from '@/lib/i18n/config';

/** Integration hooks only: no analytics provider, persistent identifier or outbound request. */
export function ExperienceEvents({ locale }: { locale: Locale }) {
  const reportVital = useCallback<Parameters<typeof useReportWebVitals>[0]>((metric) => {
    if (!['LCP', 'CLS', 'INP', 'FCP', 'TTFB'].includes(metric.name) || !Number.isFinite(metric.value)) return;
    window.dispatchEvent(new CustomEvent('hg:vital', {
      detail: { name: metric.name, value: Math.round(metric.value * 1000) / 1000, locale },
    }));
  }, [locale]);
  useReportWebVitals(reportVital);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const element = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-track]') : null;
      const name = element?.dataset.track;
      if (!name || !/^[a-z0-9_:-]{1,80}$/i.test(name)) return;
      window.dispatchEvent(new CustomEvent('hg:interaction', { detail: { name, locale } }));
    };
    const onError = () => window.dispatchEvent(new CustomEvent('hg:error', { detail: { kind: 'runtime', locale } }));
    const onRejection = () => window.dispatchEvent(new CustomEvent('hg:error', { detail: { kind: 'unhandled_promise', locale } }));
    document.addEventListener('click', onClick);
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, [locale]);
  return null;
}
