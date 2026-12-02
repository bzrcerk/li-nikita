import { expect, test } from "@playwright/test";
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
  expect(sorted(getDescendants("MAT1245"))).toEqual(["CEEN2101", "CEEN2215", "MAT1246", "MATH2111"]);
});

test("direct links", () => {
  expect(getDirect("CSCI2104")).toEqual({ prerequisites: ["CSCI1102"], unlocks: ["INFT2205", "CSCI2106"] });
  expect(getDirect("UNKNOWN")).toEqual({ prerequisites: [], unlocks: [] });
});

test("every prerequisite points to a course in the plan", () => {
  const all = semesters.flatMap((s) => s.subjects);
  const codes = new Set(all.map((s) => s.code));
  for (const s of all) for (const p of s.prerequisites ?? []) expect(codes, `${s.code} → ${p}`).toContain(p);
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
