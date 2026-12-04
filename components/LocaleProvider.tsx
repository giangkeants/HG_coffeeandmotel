'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import vi from '@/lib/i18n/dictionaries/vi';
import en from '@/lib/i18n/dictionaries/en';
import { isLocale, type Dict, type Locale } from '@/lib/i18n';

const dicts: Record<Locale, Dict> = { vi, en };

type Ctx = {
  locale: Locale;
  dict: Dict;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<Ctx | null>(null);

type ProviderProps = {
  initialLocale: Locale;
  children: ReactNode;
};

export function LocaleProvider({ initialLocale, children }: ProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((next: Locale) => {
    if (typeof window === 'undefined') {
      setLocaleState(next);
      return;
    }
    const { pathname, search, hash } = window.location;
    const newPath = pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${next}`);
    const targetPath = newPath.startsWith(`/${next}`) ? newPath : `/${next}`;

    window.history.pushState({}, '', `${targetPath}${search}${hash}`);
    document.documentElement.lang = next;

    const apply = () => setLocaleState(next);
    type DocumentWithVT = Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    const doc = document as DocumentWithVT;
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const m = /^\/(vi|en)(?=\/|$)/.exec(window.location.pathname);
      if (m && isLocale(m[1])) {
        setLocaleState(m[1]);
        document.documentElement.lang = m[1];
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const dict = dicts[locale];
    document.title = dict.meta.title;
  }, [locale]);

  const value = useMemo<Ctx>(
    () => ({ locale, dict: dicts[locale], setLocale }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleCtx(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocaleCtx must be used inside <LocaleProvider>');
  return ctx;
}

export function useDict(): Dict {
  return useLocaleCtx().dict;
}

export function useLocale(): Locale {
  return useLocaleCtx().locale;
}

export function useChangeLocale(): (next: Locale) => void {
  return useLocaleCtx().setLocale;
}
