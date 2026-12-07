import { cache } from "react";
import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE, preferredLocale } from "./shared";
import { createTranslator } from "./translate";

export const getLocale = cache(async () => {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  return preferredLocale(cookieStore.get(LOCALE_COOKIE)?.value, headerStore.get("accept-language") ?? "");
});

export const getT = cache(async () => createTranslator(await getLocale()));
