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
    titlePart1: {
      uz: "Jizzaxda 24/7",
      ru: "Стоматология",
      en: "24/7 dental clinic",
    },
    titleHighlight: {
      uz: "stomatologiya",
      ru: "в Джизаке 24/7",
      en: "in Jizzakh",
    },
    lead: {
      uz: "Aura Smile klinikasida kattalar va bolalarni tunu kun qabul qilamiz. Ko‘rikdan so‘ng shifokor davolash rejasini tushuntiradi va narxni siz bilan kelishadi.",
      ru: "В Aura Smile круглосуточно принимаем взрослых и детей. После осмотра врач объяснит план лечения и согласует с вами стоимость.",
      en: "Aura Smile welcomes adults and children around the clock. After your exam, your dentist will explain the treatment plan and agree on the cost with you.",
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
