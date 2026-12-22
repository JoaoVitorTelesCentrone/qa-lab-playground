"use client";

import { useT } from "./language-provider";
import { isLocale, LOCALE_COOKIE } from "@/lib/i18n/shared";

const OPTIONS = [
  { locale: "pt", short: "PT", name: "Português", lang: "pt-BR" },
  { locale: "en", short: "EN", name: "English", lang: "en" },
] as const;

export function LanguageSwitcher() {
  const t = useT();
  function change(locale: string) {
    if (!isLocale(locale)) return;
    document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    // A navigation reload synchronizes server content, metadata and client UI.
    const url = new URL(window.location.href);
    url.pathname = url.pathname.replace(/^(\/blog\/[^/]+)\/(pt|en)$/, "$1");
    window.location.assign(url.toString());
  }

  return <div role="group" aria-label={t("Idioma do site")} className="flex shrink-0 overflow-hidden rounded border-2 border-border">
    {OPTIONS.map(({ locale, short, name, lang }) => <button key={locale} type="button" lang={lang} aria-label={name} aria-pressed={t.locale === locale} onClick={() => { if (t.locale !== locale) change(locale); }}
      className="h-10 min-w-10 cursor-pointer px-2 font-display text-lg uppercase text-foreground hover:text-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring">{short}</button>)}
  </div>;
}
