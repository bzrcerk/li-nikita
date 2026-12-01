export const locales = ["kk", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Content that must exist in every language; a missing one is a compile error. */
export type Localized<T> = Record<Locale, T>;

export const localeNames: Localized<string> = { kk: "Қазақша", ru: "Русский", en: "English" };
export const localeShort: Localized<string> = { kk: "ҚАЗ", ru: "РУС", en: "ENG" };

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

/** First candidate whose primary subtag is a supported locale ("ru-RU" → "ru"), else the default. */
export function matchLocale(candidates: readonly (string | null | undefined)[]): Locale {
  for (const candidate of candidates) {
    const base = candidate?.toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
