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
    title: {
      uz: "Jizzaxda tunu-kun ochiq stomatologiya",
      ru: "Круглосуточная стоматология в Джизаке",
      en: "A dental clinic in Jizzakh, open day and night",
    },
    lead: {
      uz: "Tish og'rig'i, plomba, implant, breket, vinir va chistka. Avval ko'rik va aniq narx, keyin shartnoma asosida davolash.",
      ru: "Зубная боль, пломбы, импланты, брекеты, виниры и чистка. Сначала осмотр и точная цена, затем лечение по договору.",
      en: "Toothache, fillings, implants, braces, veneers and cleaning. First an exam and an exact price, then treatment under a contract.",
    },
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
    openRouteBtn: { uz: "Yandex Xaritada marshrut", ru: "Проложить маршрут", en: "Open route" },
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
