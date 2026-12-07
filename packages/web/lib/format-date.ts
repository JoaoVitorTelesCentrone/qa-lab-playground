const longDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortMonths = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

function parseDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

/** Data editorial longa, usada no artigo: "28 de outubro de 2026". */
export function formatDate(date: string, locale: "pt" | "en" = "pt") {
  if (locale === "en") return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(parseDate(date));
  return longDateFormatter.format(parseDate(date));
}

/**
 * Data curta para cards: "28 out 2026". Formatação manual para o mesmo texto
 * sair no servidor e no cliente — o card é um componente de cliente e não pode
 * depender de diferenças de ICU entre Node e navegador.
 */
export function formatShortDate(date: string, locale: "pt" | "en" = "pt") {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!match) return date;
  const [, year, month, day] = match;
  return `${day} ${(locale === "en" ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : shortMonths)[Number(month) - 1] ?? month} ${year}`;
}
