import type { Localized } from "@/shared/i18n";

export type Project = {
  name: string;
  description: Localized<string>;
  type: Localized<string>;
  /** Architecture from top (user-facing) to bottom; drawn as an exploded stack, max 5. */
  layers: { name: Localized<string>; stack: string[] }[];
  /** Public source code only. */
  repo?: string;
  /** Registered in docs/design/IMAGES.md; shown as ImagePlaceholder until the file exists. */
  image?: { id: string; alt: Localized<string> };
};

export const projects: Project[] = [
  {
    name: "HabitFlow",
    description: {
      en: "Fullstack habit tracker and to-do planner: full CRUD, a REST API, JWT authentication and frontend integration.",
      ru: "Fullstack-трекер привычек и планировщик задач: полный CRUD, REST API, JWT-аутентификация и интеграция с фронтендом.",
      kk: "Әдеттерді бақылау және тапсырмаларды жоспарлау үшін fullstack-қосымша: толық CRUD, REST API, JWT аутентификациясы және фронтендпен интеграция.",
    },
    type: { en: "Fullstack web app", ru: "Fullstack веб-приложение", kk: "Fullstack веб-қосымша" },
    layers: [
      { name: { en: "Interface", ru: "Интерфейс", kk: "Интерфейс" }, stack: ["Angular", "Tailwind CSS"] },
      { name: { en: "Client services", ru: "Клиентские сервисы", kk: "Клиент сервистері" }, stack: ["RxJS", "HttpClient"] },
      { name: { en: "REST API", ru: "REST API", kk: "REST API" }, stack: ["Django REST Framework"] },
      { name: { en: "Auth", ru: "Аутентификация", kk: "Аутентификация" }, stack: ["SimpleJWT", "CORS"] },
      { name: { en: "Data", ru: "Данные", kk: "Деректер" }, stack: ["Django ORM", "SQLite"] },
    ],
    repo: "https://github.com/bzrcerk/HabitTracker-FullStack",
    image: {
      id: "IMG-03",
      alt: {
        en: "HabitFlow interface with the habit list and to-do planner",
        ru: "Интерфейс HabitFlow со списком привычек и планировщиком задач",
        kk: "Әдеттер тізімі мен тапсырмалар жоспарлаушысы бар HabitFlow интерфейсі",
      },
    },
  },
  {
    name: "University Management System",
    description: {
      en: "Team console application that models a university and demonstrates OOP principles.",
      ru: "Командное консольное приложение, моделирующее университет и демонстрирующее принципы ООП.",
      kk: "Университетті модельдейтін және ОБП қағидаларын көрсететін командалық консольдік қосымша.",
    },
    type: { en: "Team console app", ru: "Командное консольное приложение", kk: "Командалық консольдік қосымша" },
    layers: [
      { name: { en: "Console menus", ru: "Консольные меню", kk: "Консольдік мәзірлер" }, stack: ["Java", "i18n"] },
      { name: { en: "Services", ru: "Сервисы", kk: "Сервистер" }, stack: ["Auth", "Factory"] },
      { name: { en: "Domain model", ru: "Доменная модель", kk: "Домендік модель" }, stack: ["OOP", "Enums"] },
      { name: { en: "Storage", ru: "Хранилище", kk: "Сақтау қабаты" }, stack: ["File storage"] },
    ],
    repo: "https://github.com/llifwx/OOP-Final",
  },
  {
    name: "Personal website",
    description: {
      en: "This site: static, in three languages, structured with Feature-Sliced Design.",
      ru: "Этот сайт: статический, на трёх языках, с архитектурой Feature-Sliced Design.",
      kk: "Осы сайт: статикалық, үш тілде, Feature-Sliced Design архитектурасымен құрылған.",
    },
    type: { en: "Static website", ru: "Статический сайт", kk: "Статикалық сайт" },
    layers: [
      { name: { en: "Routes", ru: "Маршруты", kk: "Маршруттар" }, stack: ["Next.js", "App Router"] },
      { name: { en: "FSD slices", ru: "FSD-слайсы", kk: "FSD слайстары" }, stack: ["React", "TypeScript"] },
      { name: { en: "Translations", ru: "Переводы", kk: "Аудармалар" }, stack: ["kk", "ru", "en"] },
      { name: { en: "Design tokens", ru: "Дизайн-токены", kk: "Дизайн токендері" }, stack: ["Tailwind CSS"] },
      { name: { en: "Static export", ru: "Статический экспорт", kk: "Статикалық экспорт" }, stack: ["Apache", "HTTPS"] },
    ],
    image: {
      id: "IMG-04",
      alt: {
        en: "Home page of this website",
        ru: "Главная страница этого сайта",
        kk: "Осы сайттың басты беті",
      },
    },
    // repo: add once the GitHub repo is public
  },
];
