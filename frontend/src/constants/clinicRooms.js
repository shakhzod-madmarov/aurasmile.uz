import { ASSETS } from "../assets/assets";

export const CLINIC_ROOMS = [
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
      uz: "2.5x / 3.5x binokulyar lupa va MyClinic raqamli fotoprotokol nazoratida badiiy restavratsiya va endodontiya.",
      ru: "Художественная реставрация и эндодонтия под бинокулярами 2.5x / 3.5x с фотоконтролем MyClinic.",
      en: "Anatomical restorations and root canal care under 2.5x/3.5x loupes with live MyClinic photo logging.",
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
      uz: "Tunu-kun 24/7 navbatchi administrator sizni kutib oladi, shartnoma rasmiylashtiradi va MyClinic bazasida karta ochadi.",
      ru: "Администратор 24/7 встретит вас, оформит договор с гарантией и заведёт карту в MyClinic.",
      en: "Round-the-clock reception team handling instant check-in, formal warranty contracts, and MyClinic records.",
    },
  },
];
