import { expect, test } from "vitest";
import { months } from "@/entities/experience";
import { normalize } from "@/features/course-search/lib/normalize";
import { fill } from "@/shared/lib";

test("course search ignores case, diacritics, Kazakh letters and dashes (AC-19)", () => {
  expect(normalize("Базы Данных")).toBe(normalize("базы данных"));
  expect(normalize("Қазақ тілі")).toBe(normalize("казак тили"));
  expect(normalize("Ёж")).toBe(normalize("еж"));
  expect(normalize("FUN1101–1106")).toBe("fun11011106");
  expect(normalize("Café")).toBe("cafe");
});

test("fill replaces known placeholders and keeps unknown ones", () => {
  expect(fill("{n} of {total}", { n: 3, total: 8 })).toBe("3 of 8");
  expect(fill("{missing} left", {})).toBe("{missing} left");
});

test("months counts both ends and handles ongoing jobs", () => {
  expect(months({ start: "2024-02", end: "2025-11" })).toBe(22);
  expect(months({ start: "2026-09", end: "2026-09" })).toBe(1);
  expect(months({ start: "2026-09", end: null }, new Date(Date.UTC(2026, 11, 3)))).toBe(4);
});
