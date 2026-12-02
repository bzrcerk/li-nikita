import type { Localized } from "@/shared/i18n";

export const university = {
  name: {
    en: "Kazakh-British Technical University (KBTU), Almaty",
    ru: "Казахстанско-Британский технический университет (КБТУ), Алматы",
    kk: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
  },
  degree: {
    en: "Bachelor of Science in Information and Communication Technologies",
    ru: "Бакалавр в области информационно-коммуникационных технологий",
    kk: "Ақпараттық-коммуникациялық технологиялар бакалавры",
  },
  program: {
    en: "6B06102 Computer Technology and Software",
    ru: "6B06102 Вычислительная техника и программное обеспечение",
    kk: "6B06102 Есептеу техникасы және бағдарламалық қамтамасыз ету",
  },
  years: {
    en: "2024 – 2028 (expected), 3rd year",
    ru: "2024 – 2028 (ожидается), 3 курс",
    kk: "2024 – 2028 (күтілуде), 3-курс",
  },
} satisfies Record<string, Localized<string>>;

/** 4-year bachelor's programme, 2024–2028. */
export const totalSemesters = 8;
export const studyYears = { start: 2024, end: 2028 };

// Grades are omitted on purpose (TSIS privacy rule, docs/CONTENT.md).
export const highSchool: { name: Localized<string>; activities: Localized<string>[] } = {
  name: { en: "Gymnasium No. 8", ru: "Гимназия №8", kk: "№8 гимназия" },
  activities: [
    {
      en: "Member of the school parliament",
      ru: "Член школьного парламента",
      kk: "Мектеп парламентінің мүшесі",
    },
  ],
};

/** Level on a 0–6 scale (A1…C2, native = 6), for the level meter. */
export type SpokenLanguage = { name: Localized<string>; level: Localized<string>; scale: number };

export const spokenLanguages: SpokenLanguage[] = [
  { name: { en: "Russian", ru: "Русский", kk: "Орыс тілі" }, level: { en: "Native", ru: "Родной", kk: "Ана тілі" }, scale: 6 },
  { name: { en: "English", ru: "Английский", kk: "Ағылшын тілі" }, level: { en: "C1", ru: "C1", kk: "C1" }, scale: 5 },
  { name: { en: "Kazakh", ru: "Казахский", kk: "Қазақ тілі" }, level: { en: "A2", ru: "A2", kk: "A2" }, scale: 2 },
  { name: { en: "Korean", ru: "Корейский", kk: "Корей тілі" }, level: { en: "A2", ru: "A2", kk: "A2" }, scale: 2 },
];
