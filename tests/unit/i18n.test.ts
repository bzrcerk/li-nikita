import { describe, expect, test } from "vitest";
import { isLocale, locales, matchLocale, pagePath } from "@/shared/i18n";
import { en } from "@/shared/i18n/dictionaries/en";
import { kk } from "@/shared/i18n/dictionaries/kk";
import { ru } from "@/shared/i18n/dictionaries/ru";

describe("locale matching (FR-10, AC-05/06)", () => {
  test("isLocale accepts only kk/ru/en", () => {
    expect(locales.every(isLocale)).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  test("saved choice wins, then browser languages, then the default", () => {
    expect(matchLocale(["kk", "ru-RU"])).toBe("kk");
    expect(matchLocale([null, "ru-RU", "en-US"])).toBe("ru");
    expect(matchLocale([undefined, "EN-gb"])).toBe("en");
    expect(matchLocale(["de-DE", "fr"])).toBe("en");
    expect(matchLocale([])).toBe("en");
  });

  test("page paths keep the trailing slash for static hosting", () => {
    expect(pagePath("ru", "home")).toBe("/ru/");
    expect(pagePath("kk", "education")).toBe("/kk/education/");
  });
});

/** Flattens a dictionary to "a.b.c" → string. */
function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [];
}

describe("dictionaries (NFR-07)", () => {
  const keys = (d: unknown) => leaves(d).map(([k]) => k);

  test.each([["ru", ru], ["kk", kk]])("%s has exactly the keys of en", (_, dict) => {
    expect(keys(dict)).toEqual(keys(en));
  });

  test.each([["en", en], ["ru", ru], ["kk", kk]])("%s has no empty strings or placeholders", (_, dict) => {
    for (const [key, text] of leaves(dict)) {
      expect(text.trim(), key).not.toBe("");
      expect(text, key).not.toMatch(/TODO_CONTENT|lorem/i);
    }
  });

  test("Kazakh dictionary uses Kazakh-specific letters", () => {
    const text = leaves(kk).map(([, t]) => t).join(" ");
    expect(text).toMatch(/[әғқңөұүһі]/);
  });
});
