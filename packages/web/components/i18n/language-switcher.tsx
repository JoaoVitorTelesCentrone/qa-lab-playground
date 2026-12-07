"use client";

import { Languages } from "lucide-react";
import { useT } from "./language-provider";
import { isLocale, LOCALE_COOKIE } from "@/lib/i18n/shared";

export function LanguageSwitcher() {
  const t = useT();
  return <label className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md border border-border px-2 text-sm text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring">
    <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
    <span className="sr-only">{t("Idioma do site")}</span>
    <select aria-label={t("Idioma do site")} value={t.locale} className="min-h-11 cursor-pointer bg-background text-xs font-semibold outline-none sm:text-sm" onChange={(event) => {
      const locale = event.target.value;
      if (!isLocale(locale)) return;
      document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      // A navigation reload synchronizes server content, metadata and client UI.
      const url = new URL(window.location.href);
      url.pathname = url.pathname.replace(/^(\/blog\/[^/]+)\/(pt|en)$/, "$1");
      window.location.assign(url.toString());
    }}>
      <option value="pt" lang="pt-BR">Português</option>
      <option value="en" lang="en">English</option>
    </select>
  </label>;
}
