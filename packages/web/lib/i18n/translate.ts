import english from "@/content/i18n/en.json";
import { localeTag, type Locale } from "./shared";

const dictionary: Record<string, string> = english;
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns = Object.entries(dictionary).filter(([key]) => /\{\d+\}/.test(key)).map(([key, translation]) => {
  const indices: number[] = [];
  const parts = key.split(/(\{\d+\})/g).map((part) => {
    const match = /^\{(\d+)\}$/.exec(part);
    if (!match) return escapeRegex(part);
    indices.push(Number(match[1]));
    return "([\\s\\S]*?)";
  });
  return { regex: new RegExp(`^${parts.join("")}$`), indices, translation };
});
export type Translator = {
  <T>(value: T): T;
  locale: Locale;
  tag: string;
};

/** Only application copy is translated. IDs, URLs and user input stay intact. */
export function createTranslator(locale: Locale): Translator {
  const translate = <T>(value: T): T => {
    if (typeof value !== "string" || locale === "pt") return value;
    const trimmed = value.trim();
    const key = trimmed.replace(/\s+/g, " ");
    let translated = dictionary[key];
    if (translated === undefined) {
      for (const pattern of patterns) {
        const match = pattern.regex.exec(key);
        if (!match) continue;
        translated = pattern.translation.replace(/\{(\d+)\}/g, (_, index: string) => {
          const captured = match[pattern.indices.indexOf(Number(index)) + 1] ?? "";
          return dictionary[captured] ?? captured;
        });
        break;
      }
    }
    return (translated === undefined ? value : value.replace(trimmed, translated)) as T;
  };
  return Object.assign(translate, { locale, tag: localeTag(locale) });
}

export function message(t: Translator, key: string, ...values: unknown[]): string {
  return t(key).replace(/\{(\d+)\}/g, (_, index: string) => String(values[Number(index)] ?? ""));
}

export function translateMetadata<T>(value: T, t: Translator): T {
  if (typeof value === "string") return t(value);
  if (Array.isArray(value)) return value.map((item) => translateMetadata(item, t)) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === "locale" && item === "pt_BR" ? (t.locale === "en" ? "en_US" : "pt_BR") : translateMetadata(item, t)])) as T;
  }
  return value;
}
