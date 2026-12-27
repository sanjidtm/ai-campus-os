"use client";

import * as React from "react";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { enDictionary, type Dictionary, type TranslationKey } from "@/i18n/dictionaries/en";
import { mlDictionary } from "@/i18n/dictionaries/ml";
import { readStoredLocale, writeStoredLocale } from "@/services/demo-storage";
import type { Locale } from "@/types";

const DICTIONARIES: Record<Locale, Dictionary> = {
  en: enDictionary,
  ml: mlDictionary,
};

export type TemplateVars = Record<string, string | number>;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
  tf: (key: TranslationKey, vars: TemplateVars) => string;
}

const LocaleContext = React.createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(DEFAULT_LOCALE);

  React.useEffect(() => {
    const saved = readStoredLocale();
    if (saved) {
      setLocaleState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    writeStoredLocale(next);
  }, []);

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === "en" ? "ml" : "en");
  }, [locale, setLocale]);

  const t = React.useCallback(
    (key: TranslationKey): string => DICTIONARIES[locale][key] ?? enDictionary[key],
    [locale]
  );

  const tf = React.useCallback(
    (key: TranslationKey, vars: TemplateVars): string => {
      const template = DICTIONARIES[locale][key] ?? enDictionary[key];
      return template.replace(/\{(\w+)\}/g, (_, token: string) =>
        Object.prototype.hasOwnProperty.call(vars, token) ? String(vars[token]) : `{${token}}`
      );
    },
    [locale]
  );

  const value = React.useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, toggleLocale, t, tf }),
    [locale, setLocale, toggleLocale, t, tf]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = React.useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return context;
}
