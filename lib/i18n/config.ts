export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookieName = "lop_locale";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};

export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  fr: "fr",
};

export function toLocale(value?: string | null): Locale {
  return locales.includes(value as Locale) ? (value as Locale) : defaultLocale;
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
