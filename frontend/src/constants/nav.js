export const UI_COPY = {
  nav: {
    links: [
      { path: "/", label: { uz: "Bosh sahifa", ru: "Главная", en: "Home" } },
      { path: "/xizmatlar", label: { uz: "Xizmatlar", ru: "Услуги", en: "Treatments" } },
      { path: "/shifokorlar", label: { uz: "Shifokorlar", ru: "Врачи", en: "Doctors" } },
      { path: "/biz-haqimizda", label: { uz: "Klinika haqida", ru: "О клинике", en: "About" } },
      { path: "/galereya", label: { uz: "Galereya", ru: "Галерея", en: "Gallery" } },
      { path: "/aloqa", label: { uz: "Aloqa", ru: "Контакты", en: "Contact" } },
    ],
    bookBtn: { uz: "Qabulga yozilish", ru: "Записаться", en: "Book a visit" },
  },
  hero: {
    pill: {
      uz: "Jizzax • 24/7 stomatologiya klinikasi",
      ru: "Джизак • стоматология 24/7",
      en: "Jizzakh • 24/7 dental clinic",
    },
    titlePart1: {
      uz: "Har bir ishda",
      ru: "В каждой работе —",
      en: "In every case —",
    },
    titleHighlight: {
      uz: "mas'uliyat va mukammallik",
      ru: "ответственность и безупречность",
      en: "responsibility & excellence",
    },
    titlePart2: {
      uz: "Jizzaxda Toshkent darajasidagi stomatologiya",
      ru: "стоматология ташкентского уровня в Джизаке",
      en: "Tashkent-level dentistry in Jizzakh",
    },
    ctaPrimary: {
      uz: "24/7 Qabulga yozilish",
      ru: "Записаться 24/7",
      en: "Book Appointment 24/7",
    },
    lead: {
      uz: "Toshkentda o'qigan va ishlagan shifokorlar, jamoada ayol shifokor ham bor. Rasmiy shartnoma va har bosqichda nazorat. Implant, breket, vinir, davolash va chistka — tunu-kun 24/7.",
      ru: "Врачи, учившиеся и работавшие в Ташкенте, в команде есть и женщина-врач. Официальный договор и контроль на каждом этапе. Импланты, брекеты, виниры, лечение и чистка — 24/7.",
      en: "Doctors trained and experienced in Tashkent, including a female dentist. An official contract and checks at every step. Implants, braces, veneers, fillings and cleaning, open 24/7.",
    },
    tour: {
      uz: "Klinika bo‘ylab sayohat",
      ru: "Тур по клинике",
      en: "Take a clinic tour",
    },
    links: [
      { path: "/tish-muammolari/tish-ogrigi", label: { uz: "Tishim og‘riyapti", ru: "Болит зуб", en: "Toothache" } },
      { path: "/xizmatlar/bolalar-stomatologiyasi", label: { uz: "Bolalar stomatologi", ru: "Детский стоматолог", en: "Children’s dentistry" } },
      { path: "/xizmatlar/oqartirish", label: { uz: "Tish oqartirish", ru: "Отбеливание зубов", en: "Teeth whitening" } },
      { path: "/shifokorlar#malika-abduraximova", label: { uz: "Ayol stomatolog", ru: "Женщина-стоматолог", en: "Female dentist" } },
    ],
  },
  visitGuide: {
    uz: "Boshqa shahardan Jizzaxga kelish",
    ru: "В Джизак из другого города",
    en: "Travelling to Jizzakh for care",
  },
  sections: {
    servicesTitle: { uz: "Xizmatlar", ru: "Услуги", en: "Treatments" },
    servicesSubtitle: {
      uz: "Tish og'rig'ini davolashdan implant va breketgacha. Har bir xizmat sahifasida davolash bosqichlari va shifokorlar ko'rsatilgan.",
      ru: "От лечения зубной боли до имплантов и брекетов. На странице каждой услуги описаны этапы лечения и указаны врачи.",
      en: "From treating toothache to implants and braces. Each treatment page explains the steps and shows the doctors.",
    },
    detailsBtn: { uz: "Batafsil", ru: "Подробнее", en: "Learn more" },
    allServicesBtn: { uz: "Barcha xizmatlar", ru: "Все услуги", en: "All treatments" },
  },
  footer: {
    navHeading: {
      uz: "Aura Smile klinikasi navigatsiyasi va manzili",
      ru: "Навигация и адрес клиники Aura Smile",
      en: "Aura Smile navigation and clinic location",
    },
    aboutText: {
      uz: "Jizzaxdagi tunu-kun ishlaydigan stomatologiya klinikasi.",
      ru: "Круглосуточная стоматологическая клиника в Джизаке.",
      en: "A dental clinic in Jizzakh, open 24 hours.",
    },
    quickLinks: { uz: "Bo'limlar", ru: "Разделы", en: "Pages" },
    coreServices: { uz: "Xizmatlar", ru: "Услуги", en: "Treatments" },
    contactTitle: { uz: "Aloqa va manzil", ru: "Контакты и адрес", en: "Contact & address" },
    leaveReview: { uz: "Fikr qoldirish", ru: "Оставить отзыв", en: "Leave feedback" },
    yandexDirections: { uz: "Yo'lni ko'rsatish", ru: "Построить маршрут", en: "Get directions" },
    fullMapBtn: { uz: "To'liq xarita", ru: "Полная карта", en: "Full map" },
    mapFrameTitle: {
      uz: "Aura Smile Jizzax — Toshloq MFY, Gavhar ko'chasi, 85 xaritasi",
      ru: "Карта стоматологии Aura Smile в Джизаке, ул. Гавхар, 85",
      en: "Aura Smile Jizzakh Location Map on Yandex Maps",
    },
    copyrightPrefix: {
      uz: "Aura Smile stomatologiya klinikasi. Barcha huquqlar himoyalangan.",
      ru: "Стоматологическая клиника Aura Smile. Все права защищены.",
      en: "Aura Smile dental clinic. All rights reserved.",
    },
  },
};

/** Look up a main-nav label by route path (safer than indexing into `links`). */
export const navLabel = (path) => UI_COPY.nav.links.find((l) => l.path === path)?.label;
