import { CLINIC } from "./clinic";
import { SERVICES } from "./services";
import { getProblemBySlug, PROBLEMS_HUB } from "./problems";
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
      uz: "Aura Smile — Jizzax 24/7 Stomatologiya | Implant, Breket, Vinir",
      ru: "Aura Smile — Стоматология 24/7 в Джизаке | Импланты, брекеты",
      en: "Aura Smile — 24/7 Dental Clinic in Jizzakh | Implants & Braces",
    },
    description: {
      uz: "Jizzaxdagi 24/7 stomatologiya: tish og'rig'i, implant, breket, vinir, chistka. Toshkentda ishlagan shifokorlar, ayol shifokor ham bor. Gavhar ko'chasi 85.",
      ru: "Стоматология 24/7 в Джизаке: острая боль, импланты, брекеты, виниры, чистка. Врачи с опытом в Ташкенте, есть женщина-врач. ул. Гавхар, 85.",
      en: "24/7 dental clinic in Jizzakh, Uzbekistan: toothache, implants, braces, veneers, cleaning. Tashkent-trained dentists, including a female dentist. 85 Gavhar St.",
    },
    keywords: {
      uz: "stomatologiya Jizzax, jizzax stomatologiya, tish shifokori Jizzax, bolalar stomatologi Jizzax, 24/7 stomatolog, tunda tish og'rig'i, tishim ogriyapti, tish ogriq, tish davolash, kanal davolash, plomba, tish implanti, breket, elayner, vinir, sirkon toj, tish oqartirish Jizzax, chistka, ayol stomatolog Jizzax, Aura Smile, жиззах стоматология, тиш шифокори жиззах, тишим оғрияпти, болалар стоматологи жиззах, аёл стоматолог жиззах, Toshkent Samarqand Sirdaryo stomatologiya",
      ru: "стоматология Джизак, круглосуточная стоматология Джизак, детская стоматология Джизак, стоматолог Джизак 24/7, болит зуб ночью Джизак, лечение зубов Джизак, лечение каналов, пломба, имплант зуба Джизак, брекеты Джизак, элайнеры, виниры Джизак, циркониевые коронки, отбеливание зубов Джизак, чистка зубов AirFlow Джизак, женщина стоматолог Джизак, Aura Smile, Аура Смайл Джизак",
      en: "dentist Jizzakh, 24/7 emergency dentist Jizzakh, children's dentist Jizzakh, dental clinic Uzbekistan, toothache, root canal, fillings, dental implants Jizzakh, braces Jizzakh, aligners, veneers, zirconia crowns, teeth whitening Jizzakh, teeth cleaning AirFlow, female dentist Jizzakh, Aura Smile",
    },
  },
  "/xizmatlar": {
    title: {
      uz: "Xizmatlar — Implant, Breket, Tish Davolash, Vinirlar | Aura Smile Jizzax",
      ru: "Услуги клиники Aura Smile в Джизаке — Импланты, брекеты, лечение, виниры",
      en: "Dental Services in Jizzakh — Implants, Braces, Therapy & Hygiene | Aura Smile",
    },
    description: {
      uz: "Aura Smile klinikasining 9 ta asosiy stomatologik yo'nalishi: implantatsiya, breket va elaynerlar, tish davolash, bolalar stomatologiyasi, plomba, sirkon va metalkeramika tojlar, vinirlar, oqartirish va chistka. Har bir xizmatni kim bajarishini ko'ring.",
      ru: "9 направлений стоматологии Aura Smile в Джизаке: имплантация, брекеты и элайнеры, лечение и пломбы, детская стоматология, коронки, виниры, отбеливание и чистка — и кто из врачей это делает.",
      en: "All 9 treatments at Aura Smile Jizzakh: implants, braces and aligners, fillings and root canals, children's dentistry, crowns, veneers, whitening and cleaning — and which doctor does each.",
    },
    keywords: {
      uz: "stomatologiya xizmatlari Jizzax, bolalar stomatologiyasi, tish og'rig'i davolash, kanal davolash, plomba, implant, breket, vinir, sirkon toj, metalkeramika, oqartirish, chistka, milk qonashi, tish toshi",
      ru: "услуги стоматологии Джизак, детская стоматология, лечение зубов, лечение каналов, пломбы, имплантация, брекеты, виниры, коронки цирконий, металлокерамика, отбеливание, чистка, кровоточат дёсны",
      en: "dental services Jizzakh, toothache treatment, root canal, fillings, implants, braces, veneers, zirconia crowns, whitening, teeth cleaning, bleeding gums",
    },
  },
  "/shifokorlar": {
    title: {
      uz: "Shifokorlar — Ortodont, Implantolog, Terapevt | Aura Smile Jizzax",
      ru: "Врачи Aura Smile в Джизаке — ортодонт, имплантолог, терапевт",
      en: "Our Dentists — Orthodontist, Implantologist, Hygienist | Aura Smile Jizzakh",
    },
    description: {
      uz: "Aura Smile shifokorlari: Abrorbek Usarov (ortoped-ortodont), Sardor Sharafiddinov (implantolog), ayol shifokor Malika Abduraximova (gigienist) va boshqalar. Ta'lim, tajriba, sertifikatlar.",
      ru: "Врачи Aura Smile: Аброрбек Усаров (ортопед-ортодонт), Сардор Шарафиддинов (имплантолог), женщина-врач Малика Абдурахимова (гигиенист) и другие. Образование, опыт, сертификаты.",
      en: "Meet Aura Smile's dentists: Abrorbek Usarov (orthodontist), Sardor Sharafiddinov (implantologist), female dentist Malika Abduraximova and more. Training and certificates.",
    },
    keywords: {
      uz: "Aura Smile shifokorlari, Abrorbek Usarov ortodont, Sardor Sharafiddinov implantolog, Malika Abduraximova ayol stomatolog, ayol tish shifokori Jizzax, Jizzax ortodont, Jizzax implantolog, jarroh stomatolog Jizzax, ortoped stomatolog, terapevt stomatolog, gigienist, Jizzax stomatolog sertifikat",
      ru: "врачи Aura Smile, Аброрбек Усаров ортодонт, Сардор Шарафиддинов имплантолог, Малика Абдурахимова женщина стоматолог, женщина-врач стоматолог Джизак, ортодонт Джизак, имплантолог Джизак, хирург-стоматолог Джизак, ортопед, терапевт, гигиенист",
      en: "Aura Smile dentists, Abrorbek Usarov orthodontist, Sardor Sharafiddinov implantologist, Malika Abduraximova female dentist, female dentist Jizzakh, woman dentist Uzbekistan, orthodontist Jizzakh, implantologist Jizzakh, oral surgeon Jizzakh, dental hygienist",
    },
  },
  "/biz-haqimizda": {
    title: {
      uz: "Klinika haqida — Aura Smile, Jizzax stomatologiyasi 24/7",
      ru: "О клинике Aura Smile — стоматология 24/7 в Джизаке",
      en: "About Aura Smile — 24/7 Dental Clinic in Jizzakh, Uzbekistan",
    },
    description: {
      uz: "Aura Smile qanday ishlaydi: avval ko'rik va rentgen, keyin aniq reja va narx, so'ng shartnoma asosida davolash. Har bir bemorga alohida steril paket, ayol shifokor ham bor.",
      ru: "Как работает Aura Smile: сначала осмотр и снимок, затем понятный план и цена, потом лечение по договору. Отдельный стерильный пакет для каждого, есть женщина-врач.",
      en: "How Aura Smile works: exam and X-ray first, then a clear plan and price, then treatment under a written contract. A sealed sterile pack for everyone, and a female dentist.",
    },
    keywords: {
      uz: "Aura Smile haqida, Jizzax stomatologiya klinikasi, shartnoma kafolati, steril asboblar, ayol shifokor",
      ru: "о клинике Aura Smile, стоматология Джизак, гарантия по договору, стерильные инструменты, женщина-врач",
      en: "about Aura Smile Jizzakh, dental clinic Uzbekistan, contract warranty, sterile instruments, female dentist",
    },
  },
  "/galereya": {
    title: {
      uz: "Klinika rasmlari va shifokorlar sertifikatlari — Aura Smile Jizzax",
      ru: "Фото клиники и сертификаты врачей — Aura Smile Джизак",
      en: "Clinic Photos & Doctors' Certificates — Aura Smile Jizzakh",
    },
    description: {
      uz: "Aura Smile klinikasining haqiqiy suratlari: qabulxona, kabinetlar, kutish xonasi. Shifokorlar sertifikatlari va bemorlar uchun ma'lumot varaqalari.",
      ru: "Настоящие фото Aura Smile в Джизаке: ресепшн, кабинеты, зона ожидания. Сертификаты врачей и памятки для пациентов.",
      en: "Real photos of Aura Smile in Jizzakh: reception, treatment rooms and waiting area, plus our doctors' certificates and patient info sheets.",
    },
    keywords: {
      uz: "Aura Smile rasmlari, stomatologiya kabinetlari Jizzax, shifokor sertifikatlari",
      ru: "фото клиники Aura Smile Джизак, кабинеты стоматологии, сертификаты врачей",
      en: "Aura Smile clinic photos, dental rooms Jizzakh, dentist certificates",
    },
  },
  "/aloqa": {
    title: {
      uz: "Manzil, Yandex Xarita va 24/7 aloqa — Aura Smile Jizzax",
      ru: "Контакты, адрес и карта 24/7 — Aura Smile Джизак",
      en: "Contact, Yandex Map & 24/7 Directions — Aura Smile Jizzakh",
    },
    description: {
      uz: "Jizzax shahri, Toshloq MFY, Gavhar ko'chasi, 85-uy. Telefon (24/7): +998 (95) 338-99-88. Telegram @Jizzaxstoma va Instagram @aura_smile.uz.",
      ru: "г. Джизак, махалля Ташлак, ул. Гавхар, 85. Телефон 24/7: +998 (95) 338-99-88. Карта проезда, Telegram и Instagram.",
      en: "85 Gavhar St, Tashlak MFY, Jizzakh. Phone 24/7: +998 (95) 338-99-88. Yandex map, Telegram and Instagram.",
    },
    keywords: {
      uz: "Aura Smile manzil, Gavhar ko'chasi 85, Jizzax stomatologiya telefoni, Yandex xarita, Toshkentdan Jizzaxga, Andijondan Jizzaxga",
      ru: "адрес Aura Smile Джизак, ул Гавхар 85, телефон стоматологии Джизак, как доехать до Джизака",
      en: "Aura Smile address, 85 Gavhar Street Jizzakh, dental phone 24/7, how to get to Jizzakh",
    },
  },
  "/qabul": {
    title: {
      uz: "Onlayn qabulga yozilish 24/7 — Aura Smile Jizzax",
      ru: "Онлайн-запись на приём 24/7 — Aura Smile Джизак",
      en: "Book Dental Appointment 24/7 — Aura Smile Jizzakh",
    },
    description: {
      uz: "Qulay kun, soat va xizmatni tanlab Aura Smile klinikasiga onlayn yoziling. Tish qattiq og'risa, 24/7 qo'ng'iroq qiling: +998 (95) 338-99-88.",
      ru: "Выберите услугу, дату и время для онлайн-записи в Aura Smile Джизак или свяжитесь с дежурным врачом 24/7.",
      en: "Schedule your visit online at Aura Smile Jizzakh across all 9 treatments or call our 24/7 duty desk immediately.",
    },
    keywords: {
      uz: "stomatologga yozilish Jizzax, onlayn qabul Aura Smile, tish shifokori navbat 24/7",
      ru: "запись к стоматологу Джизак, онлайн приём Aura Smile",
      en: "book dentist Jizzakh, online appointment Aura Smile",
    },
  },
  "/baho": {
    title: {
      uz: "Bemorlar fikri — Yandex va Google sharhlari | Aura Smile",
      ru: "Отзывы пациентов — Яндекс и Google Карты | Aura Smile",
      en: "Patient Reviews — Yandex & Google Maps | Aura Smile",
    },
    description: {
      uz: "Aura Smile xizmat sifatini baholang yoki Yandex Maps va Google Maps orqali klinika haqida fikringizni ulashing.",
      ru: "Оцените качество приёма в Aura Smile или оставьте честный отзыв на Яндекс Картах и в Google Maps.",
      en: "Share your experience at Aura Smile Jizzakh directly with our care team or leave a review on Yandex or Google Maps.",
    },
    keywords: {
      uz: "Aura Smile sharhlar, Yandex Maps Jizzax stomatologiya fikrlar, Google Maps Aura Smile Jizzax",
      ru: "отзывы Aura Smile Джизак, Яндекс Карты стоматология, Google Карты отзывы",
      en: "Aura Smile reviews Jizzakh, patient feedback Yandex Maps, Google Maps reviews",
    },
  },
};

const SERVICE_KEYWORDS = {
  "implantatsiya": {
    uz: "tish implanti Jizzax, implant qo'yish Jizzax, implantatsiya narxi Jizzax, yo'q tish o'rniga implant, titan implant, implantolog Jizzax, Sardor Sharafiddinov",
    ru: "имплантация зубов Джизак, имплант зуба Джизак, цена импланта Джизак, имплантолог Джизак, вставить зуб Джизак",
    en: "dental implants Jizzakh, tooth implant Uzbekistan, implantologist Jizzakh, missing tooth replacement",
  },
  "breketlar": {
    uz: "breket Jizzax, breket qo'yish narxi Jizzax, ortodont Jizzax, qiyshiq tishlarni to'g'rilash, prikus to'g'rilash, elaynerlar, kapa, Abrorbek Usarov",
    ru: "брекеты Джизак, ортодонт Джизак, исправление прикуса Джизак, кривые зубы, элайнеры, капы",
    en: "braces Jizzakh, orthodontist Jizzakh, crooked teeth, bite correction, aligners Uzbekistan",
  },
  "tish-davolash": {
    uz: "tish davolash Jizzax, tish og'rig'i, tishim ogriyapti, tish og'riyapti, kanal davolash, pulpit davolash, nerv olish, karies davolash, tunda tish og'rig'i, shoshilinch stomatolog Jizzax, тиш даволаш жиззах, тишим оғрияпти",
    ru: "лечение зубов Джизак, болит зуб, лечение каналов, пульпит, удаление нерва, лечение кариеса, срочный стоматолог Джизак, зубная боль ночью",
    en: "toothache Jizzakh, root canal treatment, pulpitis, caries treatment, emergency dentist Jizzakh 24/7",
  },
  "bolalar-stomatologiyasi": {
    uz: "bolalar stomatologiyasi Jizzax, bolalar stomatologi Jizzax, bolaning tishi og'riyapti, bolamning tishi ogriyapti, sut tishlarini davolash, bolalar tish davolash, bolani stomatologga olib borish, bolalar kariesi, болалар стоматологи жиззах",
    ru: "детская стоматология Джизак, детский стоматолог Джизак, болит зуб у ребёнка, лечение молочных зубов, лечение зубов детям, кариес у детей",
    en: "children's dentistry Jizzakh, pediatric dentist Jizzakh, child toothache, baby teeth treatment, kids dental care, childhood cavities",
  },
  "restavratsiya-plomba": {
    uz: "plomba Jizzax, plomba qo'yish, plomba tushdi, singan tish tiklash, old tish restavratsiya, kompozit plomba, karies",
    ru: "пломба Джизак, поставить пломбу, выпала пломба, скол зуба, реставрация передних зубов, композитная пломба",
    en: "dental filling Jizzakh, lost filling, chipped tooth repair, front tooth restoration, composite filling",
  },
  "metalkeramika-sirkon": {
    uz: "sirkon toj Jizzax, metallokeramika Jizzax, tish toji, koronka, tish ko'prigi, protez Jizzax, ortoped stomatolog",
    ru: "циркониевые коронки Джизак, металлокерамика Джизак, коронка на зуб, мостовидный протез, протезирование зубов Джизак",
    en: "zirconia crowns Jizzakh, metal-ceramic crowns, dental bridge, dental prosthetics Uzbekistan",
  },
  "vinirlar": {
    uz: "vinir Jizzax, vinir narxi Jizzax, keramik vinir, kompozit vinir, chiroyli tabassum, old tishlar shakli, Hollywood smile",
    ru: "виниры Джизак, цена виниров Джизак, керамические виниры, композитные виниры, голливудская улыбка",
    en: "veneers Jizzakh, porcelain veneers Uzbekistan, composite veneers, smile makeover",
  },
  "oqartirish": {
    uz: "tish oqartirish Jizzax, jizzaxda tish oqartirish, sarg'aygan tishlar, tishlarni oqartirish narxi, professional oqartirish, тиш оқартириш жиззах",
    ru: "отбеливание зубов Джизак, жёлтые зубы, цена отбеливания, профессиональное отбеливание",
    en: "teeth whitening Jizzakh, yellow teeth, professional whitening Uzbekistan",
  },
  "chistka": {
    uz: "tish chistka Jizzax, tish toshi olish, professional tozalash, AirFlow, milk qonaydi, og'izdan hid, gigienist, ayol stomatolog Jizzax, Malika Abduraximova",
    ru: "чистка зубов Джизак, снятие зубного камня, профгигиена, AirFlow, кровоточат дёсны, запах изо рта, гигиенист, женщина стоматолог Джизак",
    en: "teeth cleaning Jizzakh, tartar removal, AirFlow, bleeding gums, bad breath, dental hygienist, female dentist Jizzakh",
  },
};

export const getSeoMeta = (cleanPathname = "/", lang = "uz") => {
  if (cleanPathname === "/tish-muammolari") {
    return {
      title: PROBLEMS_HUB.seoTitle[lang] || PROBLEMS_HUB.seoTitle.uz,
      description: PROBLEMS_HUB.description[lang] || PROBLEMS_HUB.description.uz,
      keywords: PROBLEMS_HUB.keywords[lang] || PROBLEMS_HUB.keywords.uz,
      canonicalPath: localizePath(cleanPathname, lang),
      service: null,
    };
  }
  if (cleanPathname.startsWith("/tish-muammolari/")) {
    const problem = getProblemBySlug(cleanPathname.split("/").filter(Boolean)[1]);
    if (problem) {
      return {
        title: problem.seoTitle[lang] || problem.seoTitle.uz,
        description: problem.description[lang] || problem.description.uz,
        keywords: problem.keywords[lang] || problem.keywords.uz,
        canonicalPath: localizePath(cleanPathname, lang),
        service: null,
      };
    }
  }
  if (cleanPathname.startsWith("/xizmatlar/") || cleanPathname.startsWith("/services/")) {
    const slug = cleanPathname.split("/").filter(Boolean)[1];
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: {
          uz: `${svc.title.uz} Jizzaxda — Aura Smile stomatologiyasi, 24/7`,
          ru: `${svc.title.ru} в Джизаке — стоматология Aura Smile, 24/7`,
          en: `${svc.title.en} in Jizzakh — Aura Smile dental clinic, 24/7`,
        }[lang] || `${svc.title.uz} Jizzaxda — Aura Smile`,
        description: svc.shortDesc[lang] || svc.shortDesc.uz,
        keywords: [
          SERVICE_KEYWORDS[svc.slug]?.[lang] || SERVICE_KEYWORDS[svc.slug]?.uz,
          `${svc.title[lang] || svc.title.uz}, Aura Smile, ${CLINIC.city[lang] || "Jizzax"}`,
        ]
          .filter(Boolean)
          .join(", "),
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
