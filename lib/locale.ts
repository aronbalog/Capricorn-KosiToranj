export type Locale = "hr" | "en";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export function parseLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "hr";
}
