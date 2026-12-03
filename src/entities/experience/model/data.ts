import type { Localized } from "@/shared/i18n";

export type Experience = {
  /** Anchor id on the page. */
  id: string;
  /** "YYYY-MM"; `end: null` means ongoing. */
  start: string;
  end: string | null;
  organization: string;
  location?: Localized<string>;
  role: Localized<string>;
  description: Localized<string>;
};

const almaty: Localized<string> = { en: "Almaty", ru: "Алматы", kk: "Алматы" };
const teacher: Localized<string> = { en: "Teacher", ru: "Преподаватель", kk: "Оқытушы" };
const teaching: Localized<string> = {
  en: "Taught informatics and mathematics for UNT preparation, programming and competitive programming (Python, JavaScript, C++).",
  ru: "Преподавал информатику и математику для подготовки к ЕНТ, программирование и спортивное программирование (Python, JavaScript, C++).",
  kk: "ҰБТ-ға дайындық бойынша информатика мен математиканы, бағдарламалау мен спорттық бағдарламалауды (Python, JavaScript, C++) оқыттым.",
};

/** Newest first. */
export const experience: Experience[] = [
  {
    id: "hft",
    start: "2026-09",
    end: null,
    organization: "HFT Limited",
    location: almaty,
    role: { en: "Fullstack developer", ru: "Fullstack-разработчик", kk: "Fullstack-әзірлеуші" },
    description: {
      en: "HFT is a mobile app for hunting, fishing and travel in Kazakhstan (electronic permits, estate catalog, maps and routes). Fullstack work across the whole product: backend, the mobile app, frontend and CI/CD. Built the company landing page from scratch and implemented it end to end. Teamwork in Jira, Notion and Google Docs/Sheets.",
      ru: "HFT — мобильное приложение для охоты, рыбалки и путешествий по Казахстану (электронные путёвки, каталог хозяйств, карты и маршруты). Fullstack-работа по всему продукту: бэкенд, мобильное приложение, фронтенд и CI/CD. С нуля сделал лендинг компании и полностью его реализовал. Командная работа в Jira, Notion и Google Docs/Sheets.",
      kk: "HFT — Қазақстандағы аң аулау, балық аулау және саяхатқа арналған мобильді қосымша (электрондық жолдамалар, шаруашылықтар каталогы, карталар мен маршруттар). Бүкіл өнім бойынша fullstack жұмыс: бэкенд, мобильді қосымша, фронтенд және CI/CD. Компанияның лендингін нөлден бастап жасап, толықтай іске асырдым. Командалық жұмыс Jira, Notion және Google Docs/Sheets-те.",
    },
  },
  { id: "samgau", start: "2025-11", end: "2026-06", organization: "Samgau Academy", role: teacher, description: teaching },
  { id: "tesla", start: "2024-02", end: "2025-11", organization: "Tesla Education", location: almaty, role: teacher, description: teaching },
];

/** Teaching results across both schools (approximate, stated by Nikita 2026-12-02). Max UNT score is 140. */
export const teachingResults = { students: 70, grants: 40, minScore: 100, maxScore: 140 };

/** Whole months from start to end (or `now`), counting both ends. */
export function months({ start, end }: Pick<Experience, "start" | "end">, now = new Date()) {
  const [sy = 0, sm = 0] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  return (ey ?? sy) * 12 + (em ?? sm) - (sy * 12 + sm) + 1;
}
