export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const LOCALE_COOKIE = "qa-lab-locale";
export const localeTag = (locale: Locale) => locale === "en" ? "en-US" : "pt-BR";
export const isLocale = (value: unknown): value is Locale => value === "pt" || value === "en";

export function preferredLocale(cookie?: string, acceptLanguage = ""): Locale {
  if (isLocale(cookie)) return cookie;
  const languages = acceptLanguage.split(",").map((part) => {
    const [tag, quality] = part.trim().toLowerCase().split(";q=");
    return { language: tag.split("-")[0], quality: quality === undefined ? 1 : Number(quality) };
  }).filter((item) => item.quality > 0).sort((a, b) => b.quality - a.quality);
  return languages.find((item) => isLocale(item.language))?.language as Locale | undefined ?? "pt";
}
