"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { createTranslator } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/shared";

const LanguageContext = createContext<Locale>("pt");

export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LanguageContext.Provider value={locale}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const locale = useContext(LanguageContext);
  return useMemo(() => createTranslator(locale), [locale]);
}
