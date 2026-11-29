import type { Language } from "@/shared/types";

/** Writes the date of a work: a year as it is, a month with its name in the language of the page. */
export function formatDetailDate(value: string, language: Language): string {
  if (!/^\d{4}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat(language, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
}
