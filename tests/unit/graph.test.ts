import { expect, test } from "vitest";
import { getAncestors, getDescendants, getDirect, semesters } from "@/entities/subject";

const sorted = (set: Set<string>) => [...set].sort();

test("AC-17: prerequisites of CSCI2105", () => {
  expect(sorted(getAncestors("CSCI2105"))).toEqual(["CSCI1102", "CSCI1103"]);
});

test("AC-18: CSCI1102 unlocks", () => {
  expect(sorted(getDescendants("CSCI1102"))).toEqual(["CSCI2104", "CSCI2105", "CSCI2106", "INFT2205", "STAT2201"]);
});

test("transitive chains", () => {
  expect(sorted(getAncestors("MATH2111"))).toEqual(["MAT1245", "MAT1246"]);
  expect(sorted(getDescendants("MAT1245"))).toEqual(["ACEN3134", "CEEN2101", "CEEN2215", "MAT1246", "MATH2111"]);
});

test("direct links", () => {
  expect(getDirect("CSCI2104")).toEqual({ prerequisites: ["CSCI1102"], unlocks: ["INFT2205", "CSCI2106"] });
  expect(getDirect("UNKNOWN")).toEqual({ prerequisites: [], unlocks: [] });
});

test("every prerequisite points to a course in the plan", () => {
  const all = semesters.flatMap((s) => s.subjects);
  const codes = new Set(all.map((s) => s.code));
  for (const s of all) for (const p of s.prerequisites ?? []) expect(codes.has(p), `${s.code} → ${p}`).toBe(true);
});

test("cycles terminate and exclude the start course", () => {
  const list = [
    { number: 1, status: "completed" as const, subjects: [
      { code: "A", prerequisites: ["B"], name: { en: "", ru: "", kk: "" }, credits: 1, description: { en: "", ru: "", kk: "" } },
      { code: "B", prerequisites: ["A"], name: { en: "", ru: "", kk: "" }, credits: 1, description: { en: "", ru: "", kk: "" } },
    ] },
  ];
  expect(sorted(getAncestors("A", list))).toEqual(["B"]);
});

test("ECTS per semester match the KBTU study plan (240 in total)", () => {
  expect(semesters.map((s) => s.subjects.reduce((sum, x) => sum + x.credits, 0))).toEqual([34, 26, 29, 31, 29, 31, 34, 26]);
});

test("course codes are unique", () => {
  const codes = semesters.flatMap((s) => s.subjects.map((x) => x.code)).filter((c) => c !== null);
  const repeated = ["LAN1194–1199", "LAN1115…", "PHE108"]; // English, Kazakh and PE run over several semesters
  const once = codes.filter((c) => !repeated.includes(c));
  expect(new Set(once).size).toBe(once.length);
});
