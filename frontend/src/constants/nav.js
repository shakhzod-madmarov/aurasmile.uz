export const UI_COPY = {
  nav: {
    links: [
      { path: "/", label: { uz: "Bosh sahifa", ru: "Главная", en: "Home" } },
      { path: "/xizmatlar", label: { uz: "Xizmatlar", ru: "Услуги", en: "Services" } },
      { path: "/shifokorlar", label: { uz: "Shifokorlar", ru: "Врачи", en: "Doctors" } },
      { path: "/biz-haqimizda", label: { uz: "Klinika haqida", ru: "О клинике", en: "About Us" } },
      { path: "/galereya", label: { uz: "Galereya", ru: "Галерея", en: "Gallery" } },
      { path: "/aloqa", label: { uz: "Aloqa", ru: "Контакты", en: "Contact" } },
    ],
    bookBtn: { uz: "Qabulga yozilish", ru: "Записаться", en: "Book Visit" },
    open247Short: { uz: "24/7 Ochiq", ru: "Открыто 24/7", en: "Open 24/7" },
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
    ctaPrimary: { uz: "24/7 Qabulga yozilish", ru: "Записаться 24/7", en: "Book Appointment 24/7" },
    ctaSecondary: { uz: "Xizmatlar ro'yxati", ru: "Все 8 услуг", en: "Explore Services" },
    callUrgent: { uz: "Tezkor qo'ng'iroq 24/7", ru: "Срочный звонок 24/7", en: "24/7 Urgent Line" },
  },
  sections: {
    servicesEyebrow: { uz: "8 ta asosiy yo'nalish", ru: "8 ключевых направлений", en: "8 Core Specialties" },
    servicesTitle: {
      uz: "Har bir soha — o'z mutaxassisi qo'lida",
      ru: "Каждое направление ведёт профильный специалист",
      en: "Dedicated Specialists for Every Dental Need",
    },
    servicesSubtitle: {
      uz: "Tish og'rig'ini davolashdan tortib implant, breket va vinirlargacha. Har bir xizmat sahifasida uni qaysi shifokor bajarishini ko'rasiz.",
      ru: "От лечения боли до имплантов, брекетов и виниров. На странице каждой услуги видно, какой врач её выполняет.",
      en: "From treating toothache to implants, braces and veneers. Each service page shows which doctor performs it.",
    },
    detailsBtn: { uz: "Batafsil protokol", ru: "Подробнее", en: "View protocol" },
    bookServiceBtn: { uz: "Shu xizmatga yozilish", ru: "Записаться на услугу", en: "Book this treatment" },
    allServicesBtn: { uz: "Barcha xizmatlarni ko'rish", ru: "Смотреть все услуги", en: "See all services" },
  },
  footer: {
    navHeading: {
      uz: "Aura Smile klinikasi navigatsiyasi va manzili",
      ru: "Навигация и адрес клиники Aura Smile",
      en: "Aura Smile navigation and clinic location",
    },
    aboutText: {
      uz: "Aura Smile — Toshkentda ishlagan mutaxassislar jamoasi, qat'iy sifat nazorati va yuridik shartnoma kafolati bilan Jizzaxda 24/7 ishonchli stomatologik xizmatlar.",
      ru: "Aura Smile — круглосуточная клиника 24/7 в Джизаке: опытные врачи из Ташкента, строгий контроль качества и надёжное лечение по договору.",
      en: "Aura Smile delivers trusted 24/7 dental care in Jizzakh by Tashkent-experienced specialists backed by strict quality control and formal contract warranties.",
    },
    quickLinks: { uz: "Bo'limlar", ru: "Разделы", en: "Navigation" },
    coreServices: { uz: "Asosiy xizmatlar", ru: "Основные услуги", en: "Core Treatments" },
    contactTitle: { uz: "Aloqa va 24/7 Manzil", ru: "Контакты и адрес 24/7", en: "Contact & 24/7 Location" },
    leaveReview: { uz: "Fikr bildirish (/baho)", ru: "Оставить отзыв", en: "Leave Feedback" },
    yandexDirections: { uz: "Marshrut (Yandex)", ru: "Маршрут (Яндекс)", en: "Yandex Directions" },
    googleDirections: { uz: "Google Xarita", ru: "Google Карты", en: "Google Maps" },
    fullMapBtn: { uz: "To'liq xarita", ru: "Полная карта", en: "Full map" },
    openRouteBtn: { uz: "Yandex Xaritada marshrut", ru: "Проложить маршрут", en: "Open Route" },
    mapFrameTitle: {
      uz: "Aura Smile Jizzax — Toshloq MFY, Gavhar ko'chasi, 85 xaritasi",
      ru: "Карта стоматологии Aura Smile в Джизаке, ул. Гавхар, 85",
      en: "Aura Smile Jizzakh Location Map on Yandex Maps",
    },
    copyrightPrefix: {
      uz: "Aura Smile Stomatologiya Klinikasi. Barcha huquqlar himoyalangan.",
      ru: "Стоматологическая клиника Aura Smile. Все права защищены.",
      en: "Aura Smile Dental Clinic. All rights reserved.",
    },
  },
};

/** Look up a main-nav label by route path (safer than indexing into `links`). */
export const navLabel = (path) => UI_COPY.nav.links.find((l) => l.path === path)?.label;
