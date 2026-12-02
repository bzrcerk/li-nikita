import { semesters } from "../model/data";

const completed = semesters.filter((s) => s.status === "completed");

/** Current semester number plus ECTS and course count of completed semesters. */
export const progress = {
  current: semesters.find((s) => s.status === "inProgress")?.number ?? completed.length,
  ects: completed.flatMap((s) => s.subjects).reduce((sum, s) => sum + s.credits, 0),
  courses: completed.reduce((sum, s) => sum + s.subjects.length, 0),
};
