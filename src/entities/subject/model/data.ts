import type { Semester, Subject } from "./types";

// Taken in more than one semester.
const english: Subject = {
  placementTest: true,
  code: "LAN1194–1199",
  name: { en: "Foreign Language (English A0–C1)", ru: "Иностранный язык (английский A0–C1)", kk: "Шетел тілі (ағылшын A0–C1)" },
  credits: 5,
  description: {
    en: "Academic English: reading, writing, listening and speaking.",
    ru: "Академический английский: чтение, письмо, аудирование и говорение.",
    kk: "Академиялық ағылшын тілі: оқылым, жазылым, тыңдалым және айтылым.",
  },
};
const kazakh: Subject = {
  placementTest: true,
  code: "LAN1115…",
  name: { en: "Kazakh (Russian) Language", ru: "Казахский (русский) язык", kk: "Қазақ (орыс) тілі" },
  credits: 5,
  description: {
    en: "Kazakh for everyday and professional communication.",
    ru: "Казахский язык для повседневного и профессионального общения.",
    kk: "Күнделікті және кәсіби қарым-қатынасқа арналған қазақ тілі.",
  },
};
const pe: Subject = {
  code: "PHE108",
  name: { en: "Physical Education", ru: "Физическая культура", kk: "Дене шынықтыру" },
  credits: 4,
  description: {
    en: "Physical training and sports.",
    ru: "Физическая подготовка и спорт.",
    kk: "Дене дайындығы және спорт.",
  },
};

const elective = (n: number, credits = 5): Subject => ({
  code: null,
  name: { en: `Elective ${n}`, ru: `Элективный курс ${n}`, kk: `Элективті пән ${n}` },
  credits,
  description: {
    en: "Elective course, not chosen yet.",
    ru: "Курс по выбору, ещё не выбран.",
    kk: "Таңдау бойынша пән, әлі таңдалмаған.",
  },
});

export const semesters: Semester[] = [
  {
    number: 1,
    status: "completed",
    subjects: [
      {
        code: "CSCI1103",
        name: { en: "Programming Principles 1", ru: "Принципы программирования 1", kk: "Бағдарламалау негіздері 1" },
        credits: 6,
        description: {
          en: "Programming fundamentals: variables, control flow, functions and arrays.",
          ru: "Основы программирования: переменные, ветвления и циклы, функции, массивы.",
          kk: "Бағдарламалау негіздері: айнымалылар, шарттар мен циклдар, функциялар, массивтер.",
        },
      },
      {
        code: "MAT1245",
        name: { en: "Calculus 1", ru: "Математический анализ 1", kk: "Математикалық талдау 1" },
        credits: 5,
        description: {
          en: "Limits, derivatives and their applications, introduction to integrals.",
          ru: "Пределы, производные и их применение, введение в интегралы.",
          kk: "Шектер, туындылар және олардың қолданылуы, интегралдарға кіріспе.",
        },
      },
      english,
      {
        code: "HUM1141",
        name: {
          en: "Socio-political Knowledge Module",
          ru: "Модуль социально-политических знаний",
          kk: "Әлеуметтік-саяси білім модулі",
        },
        credits: 8,
        description: {
          en: "Political science, sociology, cultural studies and psychology.",
          ru: "Политология, социология, культурология и психология.",
          kk: "Саясаттану, әлеуметтану, мәдениеттану және психология.",
        },
      },
      {
        code: "MATH1203",
        name: {
          en: "Linear Algebra for Engineers",
          ru: "Линейная алгебра для инженеров",
          kk: "Инженерлерге арналған сызықтық алгебра",
        },
        credits: 5,
        description: {
          en: "Matrices, determinants, systems of linear equations and vector spaces.",
          ru: "Матрицы, определители, системы линейных уравнений и векторные пространства.",
          kk: "Матрицалар, анықтауыштар, сызықтық теңдеулер жүйелері және векторлық кеңістіктер.",
        },
      },
      {
        code: "INFT1101",
        name: {
          en: "Information and Communication Technology",
          ru: "Информационно-коммуникационные технологии",
          kk: "Ақпараттық-коммуникациялық технологиялар",
        },
        credits: 5,
        description: {
          en: "How computers, networks and the internet work, and everyday digital tools.",
          ru: "Как устроены компьютеры, сети и интернет; базовые цифровые инструменты.",
          kk: "Компьютерлер, желілер мен интернет қалай жұмыс істейді; негізгі цифрлық құралдар.",
        },
      },
    ],
  },
  {
    number: 2,
    status: "completed",
    subjects: [
      {
        code: "CSCI1204",
        prerequisites: ["CSCI1103"],
        name: { en: "Programming Principles 2", ru: "Принципы программирования 2", kk: "Бағдарламалау негіздері 2" },
        credits: 6,
        description: {
          en: "Further programming: modules, files, data processing and small applications.",
          ru: "Продолжение программирования: модули, работа с файлами, обработка данных и небольшие приложения.",
          kk: "Бағдарламалаудың жалғасы: модульдер, файлдармен жұмыс, деректерді өңдеу және шағын қосымшалар.",
        },
      },
      {
        code: "MAT1246",
        prerequisites: ["MAT1245"],
        name: { en: "Calculus 2", ru: "Математический анализ 2", kk: "Математикалық талдау 2" },
        credits: 5,
        description: {
          en: "Integration techniques, series and functions of several variables.",
          ru: "Методы интегрирования, ряды и функции нескольких переменных.",
          kk: "Интегралдау әдістері, қатарлар және көп айнымалы функциялар.",
        },
      },
      english,
      {
        code: "HUM1101",
        name: { en: "History of Kazakhstan", ru: "История Казахстана", kk: "Қазақстан тарихы" },
        credits: 5,
        description: {
          en: "History of Kazakhstan from ancient times to independence.",
          ru: "История Казахстана с древних времён до независимости.",
          kk: "Ежелгі дәуірден тәуелсіздікке дейінгі Қазақстан тарихы.",
        },
      },
      {
        code: "CSCI1102",
        name: { en: "Discrete Structures", ru: "Дискретные структуры", kk: "Дискретті құрылымдар" },
        credits: 5,
        description: {
          en: "Logic, sets, combinatorics, graphs and proofs.",
          ru: "Логика, множества, комбинаторика, графы и доказательства.",
          kk: "Логика, жиындар, комбинаторика, графтар және дәлелдеулер.",
        },
      },
    ],
  },
  {
    number: 3,
    status: "completed",
    subjects: [
      {
        code: "STAT2201",
        prerequisites: ["CSCI1102"],
        name: { en: "Statistics", ru: "Статистика", kk: "Статистика" },
        credits: 5,
        description: {
          en: "Probability, distributions, estimation and hypothesis testing.",
          ru: "Вероятность, распределения, оценивание и проверка гипотез.",
          kk: "Ықтималдық, үлестірімдер, бағалау және гипотезаларды тексеру.",
        },
      },
      {
        code: "CSCI2104",
        prerequisites: ["CSCI1102"],
        name: { en: "Databases", ru: "Базы данных", kk: "Деректер қоры" },
        credits: 5,
        description: {
          en: "Relational model, SQL, normalization and transactions.",
          ru: "Реляционная модель, SQL, нормализация и транзакции.",
          kk: "Реляциялық модель, SQL, қалыпқа келтіру және транзакциялар.",
        },
      },
      {
        code: "CSCI2105",
        prerequisites: ["CSCI1103", "CSCI1102"],
        name: {
          en: "Algorithms and Data Structures",
          ru: "Алгоритмы и структуры данных",
          kk: "Алгоритмдер және деректер құрылымдары",
        },
        credits: 5,
        description: {
          en: "Sorting, searching, trees, graphs and complexity analysis.",
          ru: "Сортировка, поиск, деревья, графы и анализ сложности.",
          kk: "Сұрыптау, іздеу, ағаштар, графтар және күрделілікті талдау.",
        },
      },
      {
        code: "FUN1101–1106",
        name: { en: "Physics 1", ru: "Физика 1", kk: "Физика 1" },
        credits: 5,
        description: {
          en: "Classical mechanics: motion, forces, energy and momentum.",
          ru: "Классическая механика: движение, силы, энергия и импульс.",
          kk: "Классикалық механика: қозғалыс, күштер, энергия және импульс.",
        },
      },
      kazakh,
      pe,
    ],
  },
  {
    number: 4,
    status: "completed",
    subjects: [
      {
        code: "INFT2205",
        prerequisites: ["CSCI2104"],
        name: { en: "Web Development", ru: "Веб-разработка", kk: "Веб-әзірлеу" },
        credits: 6,
        description: {
          en: "HTML, CSS, JavaScript, a frontend framework and REST APIs.",
          ru: "HTML, CSS, JavaScript, фронтенд-фреймворк и REST API.",
          kk: "HTML, CSS, JavaScript, фронтенд-фреймворк және REST API.",
        },
      },
      {
        code: "CSCI3114",
        name: {
          en: "Operating Systems and System Programming",
          ru: "Операционные системы и системное программирование",
          kk: "Операциялық жүйелер және жүйелік бағдарламалау",
        },
        credits: 6,
        description: {
          en: "Processes, threads, memory, file systems and system calls.",
          ru: "Процессы, потоки, память, файловые системы и системные вызовы.",
          kk: "Процестер, ағындар, жад, файлдық жүйелер және жүйелік шақырулар.",
        },
      },
      {
        code: "CSCI2106",
        prerequisites: ["CSCI2104"],
        name: {
          en: "Object-Oriented Programming and Design",
          ru: "Объектно-ориентированное программирование и проектирование",
          kk: "Объектіге бағытталған бағдарламалау және жобалау",
        },
        credits: 5,
        description: {
          en: "OOP principles, SOLID and design patterns.",
          ru: "Принципы ООП, SOLID и паттерны проектирования.",
          kk: "ОБП қағидалары, SOLID және жобалау үлгілері.",
        },
      },
      {
        code: "INFS1203",
        name: { en: "Ethical Digital Design", ru: "Этичный цифровой дизайн", kk: "Этикалық цифрлық дизайн" },
        credits: 5,
        description: {
          en: "Elective: designing digital products with accessibility, privacy and user wellbeing in mind.",
          ru: "Элективный курс: проектирование цифровых продуктов с учётом доступности, приватности и благополучия пользователей.",
          kk: "Элективті пән: қолжетімділікті, құпиялылықты және пайдаланушылардың әл-ауқатын ескеріп цифрлық өнімдерді жобалау.",
        },
      },
      kazakh,
      pe,
    ],
  },
  {
    number: 5,
    status: "inProgress",
    subjects: [
      {
        code: "HUM1102",
        name: { en: "Philosophy", ru: "Философия", kk: "Философия" },
        credits: 5,
        description: {
          en: "Main philosophical traditions, ethics and critical thinking.",
          ru: "Основные философские традиции, этика и критическое мышление.",
          kk: "Негізгі философиялық дәстүрлер, этика және сыни ойлау.",
        },
      },
      {
        code: "MATH2111",
        prerequisites: ["MAT1246"],
        name: { en: "Differential Equations", ru: "Дифференциальные уравнения", kk: "Дифференциалдық теңдеулер" },
        credits: 4,
        description: {
          en: "Ordinary differential equations and methods for solving them.",
          ru: "Обыкновенные дифференциальные уравнения и методы их решения.",
          kk: "Жай дифференциалдық теңдеулер және оларды шешу әдістері.",
        },
      },
      {
        code: "CSCI2208",
        name: { en: "Software Engineering", ru: "Программная инженерия", kk: "Бағдарламалық инженерия" },
        credits: 5,
        description: {
          en: "Requirements, design, testing and teamwork in software projects.",
          ru: "Требования, проектирование, тестирование и командная работа в программных проектах.",
          kk: "Бағдарламалық жобалардағы талаптар, жобалау, тестілеу және командалық жұмыс.",
        },
      },
      {
        code: "INFT1307",
        name: {
          en: "Mobile App Development with Flutter 1",
          ru: "Разработка мобильных приложений на Flutter 1",
          kk: "Flutter-де мобильді қосымшалар әзірлеу 1",
        },
        credits: 5,
        description: {
          en: "Elective: cross-platform mobile apps with Flutter and Dart — widgets, state and navigation.",
          ru: "Элективный курс: кроссплатформенные мобильные приложения на Flutter и Dart — виджеты, состояние, навигация.",
          kk: "Элективті пән: Flutter және Dart-та кроссплатформалық мобильді қосымшалар — виджеттер, күй, навигация.",
        },
      },
      {
        code: "CEEN2101",
        prerequisites: ["MAT1245", "FUN1101–1106"],
        name: {
          en: "Foundations of Electrical Engineering 1",
          ru: "Основы электротехники 1",
          kk: "Электротехника негіздері 1",
        },
        credits: 5,
        description: {
          en: "Electric circuits, Ohm's and Kirchhoff's laws and basic circuit analysis.",
          ru: "Электрические цепи, законы Ома и Кирхгофа, базовый анализ цепей.",
          kk: "Электр тізбектері, Ом және Кирхгоф заңдары, тізбектерді негізгі талдау.",
        },
      },
      {
        code: "CSCI3115",
        name: { en: "Computer Architecture", ru: "Архитектура компьютера", kk: "Компьютер архитектурасы" },
        credits: 5,
        description: {
          en: "Processor design, instruction sets and the memory hierarchy.",
          ru: "Устройство процессора, системы команд и иерархия памяти.",
          kk: "Процессор құрылымы, нұсқаулар жиыны және жад иерархиясы.",
        },
      },
    ],
  },
  {
    number: 6,
    status: "planned",
    subjects: [
      elective(3),
      {
        code: "INFT2102",
        prerequisites: ["CSCI3115"],
        name: {
          en: "IT Infrastructure and Computer Networks",
          ru: "ИТ-инфраструктура и компьютерные сети",
          kk: "АТ инфрақұрылымы және компьютерлік желілер",
        },
        credits: 6,
        description: {
          en: "Network models, TCP/IP, routing and the infrastructure behind IT services.",
          ru: "Сетевые модели, TCP/IP, маршрутизация и инфраструктура ИТ-сервисов.",
          kk: "Желілік модельдер, TCP/IP, маршруттау және АТ қызметтерінің инфрақұрылымы.",
        },
      },
      elective(4),
      elective(5),
      {
        code: "CEEN2215",
        prerequisites: ["CEEN2101"],
        name: {
          en: "Electronics and Digital Design",
          ru: "Электроника и цифровое проектирование",
          kk: "Электроника және цифрлық жобалау",
        },
        credits: 5,
        description: {
          en: "Semiconductor devices, logic gates and the design of digital circuits.",
          ru: "Полупроводниковые приборы, логические элементы и проектирование цифровых схем.",
          kk: "Жартылай өткізгіш құралдар, логикалық элементтер және цифрлық схемаларды жобалау.",
        },
      },
      elective(6),
    ],
  },
  {
    number: 7,
    status: "planned",
    subjects: [
      {
        code: "INFT3105",
        prerequisites: ["INFT2102"],
        name: { en: "Cybersecurity Fundamentals", ru: "Основы кибербезопасности", kk: "Киберқауіпсіздік негіздері" },
        credits: 5,
        description: {
          en: "Threats, cryptography basics, network security and secure development.",
          ru: "Угрозы, основы криптографии, сетевая безопасность и безопасная разработка.",
          kk: "Қауіптер, криптография негіздері, желілік қауіпсіздік және қауіпсіз әзірлеу.",
        },
      },
      elective(7, 4),
      elective(8),
      {
        code: "ACEN3134",
        prerequisites: ["CEEN2101"],
        name: { en: "IoT and Embedded Systems", ru: "IoT и встроенные системы", kk: "IoT және кірістірілген жүйелер" },
        credits: 5,
        description: {
          en: "Microcontrollers, sensors and connected devices.",
          ru: "Микроконтроллеры, датчики и подключённые устройства.",
          kk: "Микроконтроллерлер, датчиктер және желіге қосылған құрылғылар.",
        },
      },
      elective(9),
      elective(10),
      {
        code: "PRA334",
        name: { en: "Industrial Internship", ru: "Производственная практика", kk: "Өндірістік практика" },
        credits: 5,
        description: {
          en: "Work placement at a company.",
          ru: "Практика в компании.",
          kk: "Компаниядағы практика.",
        },
      },
    ],
  },
  {
    number: 8,
    status: "planned",
    subjects: [
      elective(11),
      {
        code: "PRA437",
        name: { en: "Pre-diploma Internship", ru: "Преддипломная практика", kk: "Дипломалды практика" },
        credits: 8,
        description: {
          en: "Internship focused on the diploma project.",
          ru: "Практика, посвящённая дипломному проекту.",
          kk: "Дипломдық жобаға арналған практика.",
        },
      },
      elective(12),
      {
        code: "IA1504",
        name: { en: "Final Attestation", ru: "Итоговая аттестация", kk: "Қорытынды аттестаттау" },
        credits: 8,
        description: {
          en: "Diploma project defence.",
          ru: "Защита дипломного проекта.",
          kk: "Дипломдық жобаны қорғау.",
        },
      },
    ],
  },
];
