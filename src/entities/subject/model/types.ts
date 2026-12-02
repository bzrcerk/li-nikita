import type { Localized } from "@/shared/i18n";

export type Subject = {
  code: string | null;
  name: Localized<string>;
  credits: number;
  description: Localized<string>;
  /** Codes of required courses, only as listed in the study plan (docs/CONTENT.md → Prerequisites). */
  prerequisites?: string[];
  /** Admission is by a diagnostic test, which is not a course. */
  placementTest?: true;
};

export type Semester = {
  number: number;
  status: "completed" | "inProgress" | "planned";
  subjects: Subject[];
};
