import { ASSETS } from "../assets/assets";
import { CLINIC_PHOTOS } from "./clinicPhotos";

export const CLINIC_ROOMS = [
  {
    id: "reception-wide",
    image: CLINIC_PHOTOS.reception.src,
    srcSet: CLINIC_PHOTOS.reception.srcSet,
    width: CLINIC_PHOTOS.reception.width,
    height: CLINIC_PHOTOS.reception.height,
    badge: { uz: "Qabulxona", ru: "Ресепшн", en: "Reception" },
    title: {
      uz: "Qabulxona va shisha devorli davolash kabineti",
      ru: "Ресепшн и стеклянный лечебный кабинет",
      en: "Reception desk and glass-walled treatment suite",
    },
    desc: {
      uz: "Kirishingiz bilan administrator kutib oladi: bemor kartasi ochiladi, shartnoma tuzilib, navbat aniq vaqtga belgilanadi. Shisha devor ortida esa shifokorlarimiz ish jarayoni ko'rinib turadi — yashiradigan hech narsamiz yo'q.",
      ru: "Администратор встречает вас на входе: заводит карту, оформляет договор и записывает на точное время. За стеклянной стеной видна работа врачей — нам нечего скрывать.",
      en: "Our administrator welcomes you, opens your chart, signs the contract and books an exact time. Behind the glass wall you can watch our doctors at work — nothing to hide.",
    },
  },
  {
    id: "chair",
    image: CLINIC_PHOTOS.chair.src,
    srcSet: CLINIC_PHOTOS.chair.srcSet,
    width: CLINIC_PHOTOS.chair.width,
    height: CLINIC_PHOTOS.chair.height,
    badge: { uz: "Kabinet", ru: "Кабинет", en: "Suite" },
    title: {
      uz: "Yorug' kabinet va zamonaviy stomatologik qurilma",
      ru: "Светлый кабинет с современной установкой",
      en: "Bright suite with a modern dental unit",
    },
    desc: {
      uz: "Tabiiy yorug'lik, ergonomik kreslo va har bir bemor uchun bir martalik himoya plyonkalari — qulaylik va gigiyena birinchi o'rinda.",
      ru: "Естественный свет, эргономичное кресло и одноразовая защитная плёнка для каждого пациента — комфорт и гигиена прежде всего.",
      en: "Natural daylight, an ergonomic chair and single-use barrier film for every patient — comfort and hygiene first.",
    },
  },
  {
    id: "suite-glass",
    image: CLINIC_PHOTOS.suite.src,
    srcSet: CLINIC_PHOTOS.suite.srcSet,
    width: CLINIC_PHOTOS.suite.width,
    height: CLINIC_PHOTOS.suite.height,
    badge: { uz: "Kabinet", ru: "Кабинет", en: "Suite" },
    title: {
      uz: "Marmar devorli, toza va sokin davolash xonasi",
      ru: "Чистый и спокойный кабинет с мраморной отделкой",
      en: "Calm, spotless marble treatment room",
    },
    desc: {
      uz: "Sertifikatlar va diplomlar devorda: har bir shifokorimizning malakasi ochiq ko'rsatilgan.",
      ru: "Сертификаты и дипломы на стене: квалификация каждого врача открыта для пациентов.",
      en: "Certificates and diplomas on the wall: every doctor's qualifications are on open display.",
    },
  },
  {
    id: "facade",
    image: CLINIC_PHOTOS.facade.src,
    srcSet: CLINIC_PHOTOS.facade.srcSet,
    width: CLINIC_PHOTOS.facade.width,
    height: CLINIC_PHOTOS.facade.height,
    badge: { uz: "Kirish", ru: "Вход", en: "Entrance" },
    title: {
      uz: "Klinika kirishi — Gavhar ko'chasi, 85",
      ru: "Вход в клинику — ул. Гавхар, 85",
      en: "Clinic entrance — 85 Gavhar Street",
    },
    desc: {
      uz: "Markaziy apteka va Teri-tanosil kasalliklar shifoxonasi yonida. Ko'chadagi Aura Smile bannerini ko'rib, bizni oson topasiz.",
      ru: "Рядом с Центральной аптекой и кожвендиспансером. Ищите баннер Aura Smile на фасаде.",
      en: "Next to the Central Pharmacy and the dermatology hospital — look for the Aura Smile banner on the facade.",
    },
  },
  {
    id: "room1",
    image: ASSETS.clinic.room1,
    badge: { uz: "Kabinet №1", ru: "Кабинет №1", en: "Suite 01" },
    title: {
      uz: "Zamonaviy stomatologik qurilma va steril muhit",
      ru: "Современная установка и стерильный приём",
      en: "Modern Dental Unit & Sterile Suite",
    },
    desc: {
      uz: "Aniq yoritish, ergonomik kreslo va har bir bemor uchun oldindan muhrlangan shaxsiy steril asboblar paketi.",
      ru: "Бестеневое освещение, эргономичное кресло и индивидуальные стерильные наборы инструментов.",
      en: "Precision LED lighting, ergonomic chair, and individually sealed instrument pouches opened chairside.",
    },
  },
  {
    id: "room2",
    image: ASSETS.clinic.room2,
    badge: { uz: "Kabinet №2", ru: "Кабинет №2", en: "Suite 02" },
    title: {
      uz: "Shisha to'siqli yorug' va sokin davolash xonasi",
      ru: "Светлый кабинет с перегородками для комфорта",
      en: "Bright Glass-Partitioned Clinical Suite",
    },
    desc: {
      uz: "Shu yerda plomba qo'yiladi va tish kanallari davolanadi. Shifokor lupa ostida ishlaydi, har bir bosqich suratga olinadi.",
      ru: "Здесь ставят пломбы и лечат каналы. Врач работает под увеличением, каждый этап фотографируется.",
      en: "This is where fillings and root canals are done. The doctor works under magnification and photographs every step.",
    },
  },
  {
    id: "lobby",
    image: ASSETS.clinic.lobby,
    badge: { uz: "Kutish xonasi", ru: "Зона ожидания", en: "Lounge" },
    title: {
      uz: "Qulay kutish xonasi va tish parvarishi burchagi",
      ru: "Комфортная зона ожидания и витрина гигиены",
      en: "Welcoming Patient Lounge & Care Corner",
    },
    desc: {
      uz: "Bemorlar navbatini sokin muhitda kutishi hamda uy sharoitida tish parvarishi vositalari bilan tanishishi uchun qulay makon.",
      ru: "Спокойная обстановка для ожидания приёма и подбора профессиональных средств домашнего ухода.",
      en: "Calm marble waiting lounge stocked with dentist-recommended hygiene guides and oral care essentials.",
    },
  },
  {
    id: "reception",
    image: ASSETS.clinic.reception,
    badge: { uz: "24/7 Qabulxona", ru: "Регистратура 24/7", en: "Reception 24/7" },
    title: {
      uz: "Aura Smile markaziy qabulxona stoli",
      ru: "Центральный ресепшн Aura Smile",
      en: "Aura Smile Welcome & Check-In",
    },
    desc: {
      uz: "Tunu-kun 24/7 navbatchi administrator sizni kutib oladi, rasmiy shartnoma tuzadi va bemor kartasini ochadi.",
      ru: "Администратор 24/7 встретит вас, оформит официальный договор с гарантией и заведёт карту пациента.",
      en: "Round-the-clock reception team handling instant check-in, formal warranty contracts, and patient charting.",
    },
  },
];
