import { CLINIC } from "./clinic";
import { SERVICES } from "./services";
import { STATIC_ROUTES } from "./siteConfig";
import { localizePath } from "../utils/language";

export { STATIC_ROUTES };

const ALIAS_PATH_MAP = {
  "/services": "/xizmatlar",
  "/doctors": "/shifokorlar",
  "/about": "/biz-haqimizda",
  "/gallery": "/galereya",
  "/contact": "/aloqa",
  "/booking": "/qabul",
  "/review": "/baho",
};

export const PAGE_SEO = {
  "/": {
    title: {
      uz: "Aura Smile — Jizzaxda 24/7 Stomatologiya Klinikasi | Implant, Breket, Vinirlar",
      ru: "Aura Smile — Круглосуточная стоматология 24/7 в Джизаке | Импланты, брекеты, виниры",
      en: "Aura Smile — 24/7 Dental Clinic in Jizzakh | Implants, Braces & Veneers",
    },
    description: {
      uz: "Aura Smile — Jizzaxda 24/7 stomatologiya: Toshkentda ishlagan mutaxassislar, har bir ishda mas'uliyat va sifat nazorati. Implant, breket, vinir. Gavhar ko'chasi 85.",
      ru: "Aura Smile — стоматология 24/7 в Джизаке: врачи с опытом работы в Ташкенте, ответственность и контроль качества в каждой работе. Импланты, брекеты, виниры. ул. Гавхар, 85.",
      en: "Aura Smile — 24/7 dental clinic in Jizzakh: Tashkent-experienced specialists, responsibility and quality control in every case. Implants, braces, veneers. 85 Gavhar St.",
    },
    keywords: {
      uz: "Aura Smile Jizzax, Toshkent shifokorlari Jizzax stomatologiya, ishonchli stomatologiya sifat nazorati, Toshloq MFY Gavhar 85, Markaziy apteka Jizzax, tish implanti breket vinirlar chistka",
      ru: "Aura Smile Джизак, врачи из Ташкента Джизак, надёжная стоматология контроль качества, махалля Ташлак Гавхар 85, Центральная аптека Джизак, импланты брекеты виниры",
      en: "Aura Smile Jizzakh, Tashkent dentists Jizzakh, quality controlled dentistry Uzbekistan, 24/7 dental clinic Gavhar 85",
    },
  },
  "/xizmatlar": {
    title: {
      uz: "Xizmatlar — Implant, Breket, Tish Davolash, Vinirlar | Aura Smile Jizzax",
      ru: "Услуги клиники Aura Smile в Джизаке — Импланты, брекеты, лечение, виниры",
      en: "Dental Services in Jizzakh — Implants, Braces, Therapy & Hygiene | Aura Smile",
    },
    description: {
      uz: "Aura Smile klinikasining 8 ta asosiy stomatologik yo'nalishi: implantatsiya, breket va elaynerlar, tish davolash, plomba, sirkon va metalkeramika tojlar, vinirlar, oqartirish va chistka. Har bir xizmatni kim bajarishini ko'ring.",
      ru: "8 ключевых направлений стоматологии Aura Smile в Джизаке: имплантация, брекеты, лечение под увеличением, реставрация, цирконий и металлокерамика, виниры, отбеливание и AirFlow.",
      en: "All 8 treatments at Aura Smile Jizzakh: implants, braces and aligners, fillings and root canals, crowns, veneers, whitening and cleaning — and which doctor does each.",
    },
    keywords: {
      uz: "stomatologiya xizmatlari Jizzax, tish davolash narxlari, implantatsiya breket vinirlar Aura Smile",
      ru: "услуги стоматологии Джизак, имплантация зубов, реставрация, AirFlow Aura Smile",
      en: "dental services Jizzakh, implants braces veneers crowns Aura Smile Uzbekistan",
    },
  },
  "/shifokorlar": {
    title: {
      uz: "Shifokorlar — Ortodont, Implantolog, Terapevt | Aura Smile Jizzax",
      ru: "Врачи Aura Smile в Джизаке — ортодонт, имплантолог, терапевт",
      en: "Our Dentists — Orthodontist, Implantologist, Hygienist | Aura Smile Jizzakh",
    },
    description: {
      uz: "Aura Smile shifokorlari: Abrorbek Usarov (ortoped-ortodont), Sardor Sharafiddinov (implantolog), Malika Abduraximova (gigienist), Samandar Xolmirzayev va Ma'ruf Abdusamadov. Ta'lim, tajriba va xizmatlar.",
      ru: "Врачи Aura Smile: Аброрбек Усаров (ортопед-ортодонт), Сардор Шарафиддинов (имплантолог), Малика Абдурахимова (гигиенист), Самандар Холмирзаев и Маъруф Абдусамадов. Образование, опыт, услуги.",
      en: "Meet Aura Smile's dentists: Abrorbek Usarov (orthodontist), Sardor Sharafiddinov (implantologist), Malika Abduraximova (hygienist), Samandar Xolmirzayev and Ma'ruf Abdusamadov.",
    },
    keywords: {
      uz: "Aura Smile shifokorlari, Abrorbek Usarov ortodont, Sardor Sharafiddinov implant, Malika Abduraximova gigienist, Jizzax stomatolog",
      ru: "врачи Aura Smile, Аброрбек Усаров ортодонт, Сардор Шарафиддинов имплантолог, стоматолог Джизак",
      en: "Aura Smile dentists, Abrorbek Usarov orthodontist, Sardor Sharafiddinov implantologist, dentist Jizzakh",
    },
  },
  "/biz-haqimizda": {
    title: {
      uz: "Klinika haqida va sifat standartlari — Aura Smile Jizzax",
      ru: "О клинике Aura Smile и стандартах качества — Джизак 24/7",
      en: "About Aura Smile — Clinical Standards, Sterility & Contract Warranty",
    },
    description: {
      uz: "Toshkentda ishlagan tor yo'nalishdagi mutaxassislar, shaxsiy steril paket, 2.5x/3.5x binokulyar sifat nazorati, fotohisobot hamda «AURA SMILE» MChJ rasmiy shartnoma kafolati.",
      ru: "Специалисты с практикой в Ташкенте, строгий контроль качества, стерильный пакет, бинокуляры 2.5x/3.5x, фотопротокол и официальный договор гарантии.",
      en: "Tashkent-experienced specialists delivering reliable care through strict quality control, sealed sterility, 2.5x/3.5x loupes, photo archiving, and legal warranty protection.",
    },
    keywords: {
      uz: "Aura Smile haqida, raqamli fotohisobot, shartnoma kafolati, steril stomatologiya Jizzax",
      ru: "о клинике Aura Smile, стерильность инструментов, гарантия по договору Джизак",
      en: "about Aura Smile Jizzakh, sterile dental clinic, contract warranty dentistry",
    },
  },
  "/galereya": {
    title: {
      uz: "Klinika fotogalereyasi va klinik protokollar — Aura Smile Jizzax",
      ru: "Фотогалерея клиники и клинические стандарты — Aura Smile Джизак",
      en: "Clinic Interior Gallery & Visual Protocols — Aura Smile Jizzakh",
    },
    description: {
      uz: "Aura Smile klinikasining Jizzaxdagi zamonaviy kabinetlari, kutish hududi va har bir stomatologik muolaja uchun klinik sifat plakatlari.",
      ru: "Реальные фото кабинетов, зоны ожидания в Джизаке и подробные клинические протоколы безопасности и диагностики Aura Smile.",
      en: "Tour our actual Jizzakh dental suites and review Aura Smile's illustrated clinical safety, diagnostics, and treatment quality posters.",
    },
    keywords: {
      uz: "Aura Smile rasmlari, stomatologiya kabinetlari Jizzax, sifat nazorati plakatlari",
      ru: "фото клиники Aura Smile Джизак, кабинеты стоматологии",
      en: "Aura Smile clinic photos, dental suites Jizzakh",
    },
  },
  "/aloqa": {
    title: {
      uz: "Manzil, Yandex Xarita va 24/7 aloqa — Aura Smile Jizzax",
      ru: "Контакты, адрес и карта 24/7 — Aura Smile Джизак",
      en: "Contact, Yandex Map & 24/7 Directions — Aura Smile Jizzakh",
    },
    description: {
      uz: "Jizzax shahri, Toshloq MFY, Gavhar ko'chasi, 85-uy. Tunu-kun 24/7 telefonlar: +998 (95) 338-99-88, +998 (97) 646-93-03. Telegram @Jizzaxstoma va Instagram @aura_smile.uz.",
      ru: "г. Джизак, махалля Ташлак, ул. Гавхар, 85. Круглосуточные телефоны: +998 (95) 338-99-88 и +998 (97) 646-93-03. Карта проезда, Telegram и Instagram.",
      en: "85 Gavhar St, Tashlak MFY, Jizzakh. 24/7 reception lines +998 (95) 338-99-88 & +998 (97) 646-93-03, interactive Yandex Map, Telegram & Instagram.",
    },
    keywords: {
      uz: "Aura Smile manzil, Gavhar ko'chasi 85, Jizzax stomatologiya telefoni, Yandex xarita",
      ru: "адрес Aura Smile Джизак, ул Гавхар 85, телефон стоматологии Джизак",
      en: "Aura Smile address, 85 Gavhar Street Jizzakh, dental phone 24/7",
    },
  },
  "/qabul": {
    title: {
      uz: "Onlayn qabulga yozilish 24/7 — Aura Smile Jizzax",
      ru: "Онлайн-запись на приём 24/7 — Aura Smile Джизак",
      en: "Book Dental Appointment 24/7 — Aura Smile Jizzakh",
    },
    description: {
      uz: "O'zingizga qulay sana, soat va stomatologik xizmatni tanlab Aura Smile klinikasiga onlayn navbat band qiling yoki 24/7 shoshilinch qo'ng'iroq qiling.",
      ru: "Выберите услугу, дату и время для онлайн-записи в Aura Smile Джизак или свяжитесь с дежурным врачом 24/7.",
      en: "Schedule your visit online at Aura Smile Jizzakh across all 8 dental specialties or call our 24/7 duty desk immediately.",
    },
    keywords: {
      uz: "stomatologga yozilish Jizzax, onlayn qabul Aura Smile, tish shifokori navbat 24/7",
      ru: "запись к стоматологу Джизак, онлайн приём Aura Smile",
      en: "book dentist Jizzakh, online appointment Aura Smile",
    },
  },
  "/baho": {
    title: {
      uz: "Bemorlar fikri va Yandex sharhlari — Aura Smile Jizzax",
      ru: "Отзывы пациентов и оценка сервиса — Aura Smile Джизак",
      en: "Patient Feedback & Yandex Maps Reviews — Aura Smile Jizzakh",
    },
    description: {
      uz: "Aura Smile xizmat sifatini baholang yoki Yandex Maps va Telegram orqali klinika haqida fikringizni ulashing.",
      ru: "Оцените качество приёма в Aura Smile или оставьте честный отзыв на Яндекс Картах и в Telegram.",
      en: "Share your experience at Aura Smile Jizzakh directly with our care team or leave a review on Yandex Maps.",
    },
    keywords: {
      uz: "Aura Smile sharhlar, Yandex Maps Jizzax stomatologiya fikrlar",
      ru: "отзывы Aura Smile Джизак, Яндекс Карты стоматология",
      en: "Aura Smile reviews Jizzakh, patient feedback Yandex Maps",
    },
  },
};

export const getSeoMeta = (cleanPathname = "/", lang = "uz") => {
  if (cleanPathname.startsWith("/xizmatlar/") || cleanPathname.startsWith("/services/")) {
    const slug = cleanPathname.split("/").filter(Boolean)[1];
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: `${svc.title[lang] || svc.title.uz} — Aura Smile (${CLINIC.city[lang] || CLINIC.city.uz})`,
        description: svc.shortDesc[lang] || svc.shortDesc.uz,
        keywords: `${svc.title[lang] || svc.title.uz}, Aura Smile, ${CLINIC.city[lang] || "Jizzax"}`,
        canonicalPath: localizePath(`/xizmatlar/${svc.slug}`, lang),
        service: svc,
      };
    }
  }

  const normalized = ALIAS_PATH_MAP[cleanPathname] || cleanPathname;
  const entry = PAGE_SEO[normalized] || PAGE_SEO["/"];
  return {
    title: entry.title[lang] || entry.title.uz,
    description: entry.description[lang] || entry.description.uz,
    keywords: entry.keywords[lang] || entry.keywords.uz,
    canonicalPath: localizePath(normalized, lang),
    service: null,
  };
};
