import type { Localized } from "@/shared/i18n";
import type { IconName } from "@/shared/ui";

export type Activity = {
  title: Localized<string>;
  description?: Localized<string>;
  icon?: IconName;
  /** Alternative long-term routes; the plans roadmap draws them as a fork. */
  fork?: boolean;
};

export type Offer = {
  short: Localized<string>;
  name: Localized<string>;
  city: Localized<string>;
  /** Share of tuition covered: 100 = fully state-funded place. */
  percent: number;
};

const moscow = { en: "Moscow", ru: "Москва", kk: "Мәскеу" };
const tomsk = { en: "Tomsk", ru: "Томск", kk: "Томск" };

/** University offers (docs/CONTENT.md → Beyond code). */
export const offers: Offer[] = [
  {
    short: { en: "MIET", ru: "МИЭТ", kk: "МИЭТ" },
    name: {
      en: "National Research University of Electronic Technology",
      ru: "Национальный исследовательский университет «МИЭТ»",
      kk: "«МИЭТ» ұлттық зерттеу университеті",
    },
    city: moscow,
    percent: 100,
  },
  {
    short: { en: "TSU", ru: "ТГУ", kk: "ТМУ" },
    name: { en: "Tomsk State University", ru: "Томский государственный университет", kk: "Томск мемлекеттік университеті" },
    city: tomsk,
    percent: 100,
  },
  {
    short: { en: "TPU", ru: "ТПУ", kk: "ТПУ" },
    name: {
      en: "Tomsk Polytechnic University",
      ru: "Томский политехнический университет",
      kk: "Томск политехникалық университеті",
    },
    city: tomsk,
    percent: 100,
  },
  {
    short: { en: "HSE", ru: "ВШЭ", kk: "ЖЭМ" },
    name: { en: "HSE University", ru: "НИУ «Высшая школа экономики»", kk: "Жоғары экономика мектебі" },
    city: moscow,
    percent: 80,
  },
];

export type ActivityKind = "hobbies" | "achievements" | "extracurricular";
export type PlanHorizon = "shortTerm" | "longTerm";

export const activities: Record<ActivityKind, Activity[]> = {
  hobbies: [
    { title: { en: "Billiards", ru: "Бильярд", kk: "Бильярд" }, icon: "billiards" },
    { title: { en: "Basketball", ru: "Баскетбол", kk: "Баскетбол" }, icon: "basketball" },
    { title: { en: "Gym", ru: "Тренажёрный зал", kk: "Жаттығу залы" }, icon: "gym" },
  ],
  achievements: [
    {
      title: {
        en: "School and Russian olympiads",
        ru: "Школьные и российские олимпиады",
        kk: "Мектеп және Ресей олимпиадалары",
      },
      icon: "trophy",
    },
  ],
  extracurricular: [
    {
      title: {
        en: "Teaching competitive programming",
        ru: "Преподавание спортивного программирования",
        kk: "Спорттық бағдарламалауды оқыту",
      },
      description: {
        en: "Preparing school students for programming contests in Python, JavaScript and C++.",
        ru: "Готовлю школьников к олимпиадам по программированию на Python, JavaScript и C++.",
        kk: "Мектеп оқушыларын Python, JavaScript және C++ тілдері бойынша бағдарламалау олимпиадаларына дайындаймын.",
      },
      icon: "teaching",
    },
    {
      title: { en: "School parliament", ru: "Школьный парламент", kk: "Мектеп парламенті" },
      description: {
        en: "Member of the student parliament at Gymnasium No. 8.",
        ru: "Член ученического парламента в гимназии №8.",
        kk: "№8 гимназиядағы оқушылар парламентінің мүшесі.",
      },
      icon: "parliament",
    },
  ],
};

export const plans: Record<PlanHorizon, Activity[]> = {
  shortTerm: [
    {
      title: {
        en: "Grow as a fullstack developer",
        ru: "Расти как fullstack-разработчик",
        kk: "Fullstack-әзірлеуші ретінде өсу",
      },
      description: {
        en: "Go deeper into clean architecture, clean code, backend and frontend development, and API design.",
        ru: "Глубже освоить чистую архитектуру, чистый код, backend- и frontend-разработку и проектирование API.",
        kk: "Таза архитектураны, таза кодты, backend пен frontend әзірлеуді және API жобалауды тереңірек меңгеру.",
      },
      icon: "rocket",
    },
    {
      title: {
        en: "Qualify in DevOps, analytics and product management",
        ru: "Получить квалификацию DevOps-инженера, аналитика и продакт-менеджера",
        kk: "DevOps-инженер, аналитик және продакт-менеджер біліктілігін алу",
      },
      description: {
        en: "Understand the whole product cycle: from infrastructure and data to product decisions.",
        ru: "Понимать весь цикл продукта: от инфраструктуры и данных до продуктовых решений.",
        kk: "Өнімнің толық циклін түсіну: инфрақұрылым мен деректерден өнімдік шешімдерге дейін.",
      },
      icon: "workflow",
    },
  ],
  longTerm: [
    {
      title: {
        en: "Graduate from KBTU in 2028",
        ru: "Окончить КБТУ в 2028 году",
        kk: "2028 жылы ҚБТУ-ды бітіру",
      },
      description: {
        en: "Bachelor's degree in Computer Technology and Software.",
        ru: "Степень бакалавра по программе «Вычислительная техника и программное обеспечение».",
        kk: "«Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасы бойынша бакалавр дәрежесі.",
      },
      icon: "study",
    },
    {
      title: {
        en: "Succeed in Kazakhstan's big tech or fintech",
        ru: "Добиться успеха в крупной бигтех- или финтех-компании Казахстана",
        kk: "Қазақстанның ірі бигтех немесе финтех компаниясында табысқа жету",
      },
      fork: true,
      description: {
        en: "Companies such as Kaspi.kz, Halyk Bank, Freedom Holding or Kolesa Group.",
        ru: "Например, Kaspi.kz, Halyk Bank, Freedom Holding или Kolesa Group.",
        kk: "Мысалы, Kaspi.kz, Halyk Bank, Freedom Holding немесе Kolesa Group.",
      },
      icon: "trophy",
    },
    {
      title: {
        en: "Or move to Korean big tech",
        ru: "Или перейти в корейскую бигтех-компанию",
        kk: "Немесе корей бигтех компаниясына ауысу",
      },
      fork: true,
      description: {
        en: "Companies such as Naver, Kakao, Samsung or Coupang.",
        ru: "Например, Naver, Kakao, Samsung или Coupang.",
        kk: "Мысалы, Naver, Kakao, Samsung немесе Coupang.",
      },
      icon: "rocket",
    },
  ],
};
