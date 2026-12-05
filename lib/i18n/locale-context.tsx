"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";
import { dictionaries, type Dictionary } from "./dictionaries";

const LOCALE_KEY = "mari-locale";
export const LOCALE_CHOSEN_EVENT = "mari:locale-chosen";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  hydrated: boolean;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCALE_KEY);
      if (isLocale(stored)) setLocaleState(stored);
    } catch {
      // ignore unavailable storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // ignore unavailable storage
    }
    window.dispatchEvent(new Event(LOCALE_CHOSEN_EVENT));
  }, []);

  const value: LocaleContextValue = {
    locale,
    setLocale,
    hydrated,
    t: dictionaries[locale],
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
