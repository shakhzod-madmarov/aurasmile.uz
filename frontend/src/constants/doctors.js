/**
 * Aura Smile doctors. Facts (education, experience, specialties) come directly
 * from the doctors themselves — do not embellish. `services` are service slugs
 * from constants/services.js and drive the doctor ↔ service links site-wide.
 */
const portrait = (slug) => ({
  src: `/photos/shifokorlar/${slug}-800.webp`,
  srcSet: `/photos/shifokorlar/${slug}-400.webp 400w, /photos/shifokorlar/${slug}-800.webp 800w`,
  width: 800,
  height: 1000,
});

const TDSI = {
  uz: "Toshkent Davlat Stomatologiya Instituti",
  ru: "Ташкентский государственный стоматологический институт",
  en: "Tashkent State Dental Institute",
};

export const DOCTORS = [
  {
    id: "abrorbek-usarov",
    name: "Abrorbek Usarov",
    fullName: "Usarov Abrorbek Baxtiyor o'g'li",
    photo: portrait("abrorbek-usarov"),
    role: {
      uz: "Ortoped-ortodont stomatolog",
      ru: "Стоматолог-ортопед, ортодонт",
      en: "Prosthodontist & orthodontist",
    },
    education: TDSI,
    experienceYears: 8,
    workedIn: { uz: "Toshkent va Jizzax", ru: "Ташкент и Джизак", en: "Tashkent & Jizzakh" },
    bio: {
      uz: "8 yildan ortiq tajriba. Toshkentda ishlagan, hozir Jizzaxdagi Aura Smile klinikasida qabul qiladi. Breket va elaynerlar bilan tishlarni to'g'irlaydi, sirkon tojlar, vinirlar va implant ustiga protezlar qo'yadi.",
      ru: "Опыт более 8 лет. Работал в Ташкенте, сейчас принимает в Aura Smile в Джизаке. Исправляет прикус брекетами и элайнерами, ставит циркониевые коронки, виниры и протезы на импланты.",
      en: "Over 8 years of experience. Has practised in Tashkent and now sees patients at Aura Smile in Jizzakh. Straightens teeth with braces and aligners, and places zirconia crowns, veneers and implant-supported restorations.",
    },
    quote: {
      uz: "Go'zal tabassumingizni birga yaratamiz.",
      ru: "Создадим вашу красивую улыбку вместе.",
      en: "Let's create your beautiful smile together.",
    },
    services: ["breketlar", "vinirlar", "metalkeramika-sirkon", "implantatsiya"],
    extraSkills: { uz: ["Elaynerlar"], ru: ["Элайнеры"], en: ["Aligners"] },
    instagram: "https://www.instagram.com/dr_abrorbek_usarov/",
  },
  {
    id: "sardor-sharafiddinov",
    name: "Sardor Sharafiddinov",
    fullName: "Sharafiddinov Sardor Xasan o'g'li",
    photo: portrait("sardor-sharafiddinov"),
    role: {
      uz: "Jarroh stomatolog, implantolog",
      ru: "Стоматолог-хирург, имплантолог",
      en: "Oral surgeon & implantologist",
    },
    education: TDSI,
    experienceYears: 8,
    workedIn: { uz: "Toshkent va Jizzax", ru: "Ташкент и Джизак", en: "Tashkent & Jizzakh" },
    bio: {
      uz: "8 yillik tajribaga ega jarroh stomatolog. Toshkent va Jizzaxda ishlagan. Implant o'rnatadi, sirkon va metalkeramika tojlar, vinirlar qo'yadi, tishlarni professional davolaydi.",
      ru: "Стоматолог-хирург с опытом 8 лет, работал в Ташкенте и Джизаке. Устанавливает импланты, ставит циркониевые и металлокерамические коронки, виниры, профессионально лечит зубы.",
      en: "Oral surgeon with 8 years of experience in Tashkent and Jizzakh. Places implants, zirconia and metal-ceramic crowns and veneers, and provides professional dental treatment.",
    },
    services: ["implantatsiya", "metalkeramika-sirkon", "vinirlar", "tish-davolash"],
  },
  {
    id: "malika-abduraximova",
    name: "Malika Abduraximova",
    fullName: "Abduraximova Malika Xasan qizi",
    photo: portrait("malika-abduraximova"),
    role: {
      uz: "Terapevt-gigienist stomatolog",
      ru: "Стоматолог-терапевт, гигиенист",
      en: "Dentist & dental hygienist",
    },
    education: TDSI,
    experienceYears: 2,
    bio: {
      uz: "2 yildan ortiq tishlarni professional davolab keladi. Og'iz gigiyenasini tiklash va professional tozalash (chistka) bo'yicha mutaxassis. Asosiy maqsadi — har bir bemor qabuldan mamnun chiqishi.",
      ru: "Более 2 лет профессионально лечит зубы. Специалист по восстановлению гигиены полости рта и профессиональной чистке. Главная цель — чтобы каждый пациент уходил довольным.",
      en: "Has been treating teeth professionally for over 2 years. Specialises in restoring oral hygiene and professional cleaning. Her goal: every patient leaves happy.",
    },
    services: ["chistka", "tish-davolash"],
  },
  {
    id: "samandar-xolmirzayev",
    name: "Samandar Xolmirzayev",
    fullName: "Xolmirzayev Samandar Kamoljon o'g'li",
    photo: portrait("samandar-xolmirzayev"),
    role: {
      uz: "Stomatolog: davolash va restavratsiya",
      ru: "Стоматолог: лечение и реставрация",
      en: "Dentist: treatment & restoration",
    },
    education: {
      uz: "Buxoro Davlat Tibbiyot Instituti",
      ru: "Бухарский государственный медицинский институт",
      en: "Bukhara State Medical Institute",
    },
    bio: {
      uz: "Tishlarni davolash, restavratsiya (estetik plomba) va tish qo'yish bilan shug'ullanadi.",
      ru: "Занимается лечением зубов, реставрацией (эстетические пломбы) и протезированием.",
      en: "Treats teeth, performs restorations (aesthetic fillings) and replaces missing teeth.",
    },
    services: ["tish-davolash", "restavratsiya-plomba", "metalkeramika-sirkon"],
  },
  {
    id: "maruf-abdusamadov",
    name: "Ma'ruf Abdusamadov",
    fullName: "Abdusamadov Ma'ruf",
    photo: portrait("maruf-abdusamadov"),
    role: {
      uz: "Terapevt stomatolog",
      ru: "Стоматолог-терапевт",
      en: "General dentist",
    },
    education: {
      uz: "Samarqand Davlat Tibbiyot Instituti",
      ru: "Самаркандский государственный медицинский институт",
      en: "Samarkand State Medical Institute",
    },
    bio: {
      uz: "Tishlarni davolaydi, plomba qo'yadi, breket o'rnatadi va tish qo'yish bilan shug'ullanadi.",
      ru: "Лечит зубы, ставит пломбы и брекеты, занимается протезированием.",
      en: "Treats teeth, places fillings and braces, and replaces missing teeth.",
    },
    services: ["tish-davolash", "restavratsiya-plomba", "breketlar", "metalkeramika-sirkon"],
  },
];

export const DOCTOR_BY_ID = Object.fromEntries(DOCTORS.map((d) => [d.id, d]));

export const getDoctorsForService = (slug) => DOCTORS.filter((d) => d.services.includes(slug));

export const DOCTOR_UI = {
  experience: (years) => ({
    uz: `${years}+ yil tajriba`,
    ru: `Опыт ${years}+ лет`,
    en: `${years}+ years' experience`,
  }),
  bookWith: { uz: "Shu shifokorga yozilish", ru: "Записаться к врачу", en: "Book with this doctor" },
  bookShort: { uz: "Yozilish", ru: "Записаться", en: "Book" },
  services: { uz: "Xizmatlari", ru: "Услуги", en: "Services" },
  anyDoctor: {
    uz: "Farqi yo'q — klinika tanlab beradi",
    ru: "Любой врач — подберёт клиника",
    en: "No preference — the clinic will choose",
  },
  doctorField: { uz: "Shifokor (ixtiyoriy)", ru: "Врач (необязательно)", en: "Doctor (optional)" },
};
