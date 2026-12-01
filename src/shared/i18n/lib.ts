import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { ru } from "./dictionaries/ru";
import { kk } from "./dictionaries/kk";

const dictionaries: Record<Locale, Dictionary> = { en, ru, kk };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Narrows the `[lang]` route param; anything else is a 404. */
export function toLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export type PageKey = keyof Dictionary["meta"]["pages"];

export function pagePath(locale: Locale, page: PageKey): string {
  return page === "home" ? `/${locale}/` : `/${locale}/${page}/`;
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = getDictionary(locale).meta.pages[page];
  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: pagePath(locale, page),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, pagePath(l, page)])),
        "x-default": "/",
      },
    },
  };
}
