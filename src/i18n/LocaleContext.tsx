"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "zh" | "en";

export const LOCALE_STORAGE_KEY = "faelan_portfolio_locale";

interface LocaleContextValue {
  locale: Locale;
  isEn: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "zh",
  isEn: false,
  setLocale: () => {},
  toggleLocale: () => {},
});

function applyDomLocale(next: Locale) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-locale", next);
  root.setAttribute("lang", next === "en" ? "en" : "zh-CN");
}

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>("zh");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "en" || saved === "zh") {
        setLocaleState(saved);
        applyDomLocale(saved);
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }
    applyDomLocale("zh");
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    applyDomLocale(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write restrictions
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "zh" ? "en" : "zh";
      applyDomLocale(next);
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Ignore storage write restrictions
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      locale,
      isEn: locale === "en",
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = () => useContext(LocaleContext);
