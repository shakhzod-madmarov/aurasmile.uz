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
      uz: "Qabulxona: shu yerdan boshlanadi",
      ru: "Ресепшн: здесь всё начинается",
      en: "Reception: where your visit starts",
    },
    desc: {
      uz: "Administrator kutib oladi, bemor kartangizni ochadi va qabulni aniq vaqtga yozadi. Shisha devor ortida kabinetlar ko'rinib turadi.",
      ru: "Администратор встретит вас, заведёт карту и запишет на точное время. За стеклянной стеной видны кабинеты.",
      en: "The administrator greets you, opens your patient record and books an exact time. The treatment rooms are visible behind the glass wall.",
    },
  },
  {
    id: "chair",
    image: CLINIC_PHOTOS.chair.src,
    srcSet: CLINIC_PHOTOS.chair.srcSet,
    width: CLINIC_PHOTOS.chair.width,
    height: CLINIC_PHOTOS.chair.height,
    badge: { uz: "Kabinet", ru: "Кабинет", en: "Treatment room" },
    title: {
      uz: "Derazali, yorug' kabinet",
      ru: "Светлый кабинет с окном",
      en: "A bright room with a window",
    },
    desc: {
      uz: "Kunduzi tabiiy yorug'lik tushadi. Kreslo va asboblar har bir bemordan keyin tozalanadi, himoya plyonkasi yangisiga almashtiriladi.",
      ru: "Днём здесь естественный свет. Кресло и инструменты обрабатываются после каждого пациента, защитная плёнка меняется на новую.",
      en: "Daylight comes in through the window. The chair and instruments are cleaned after every patient and the barrier film is replaced.",
    },
  },
  {
    id: "suite-glass",
    image: CLINIC_PHOTOS.suite.src,
    srcSet: CLINIC_PHOTOS.suite.srcSet,
    width: CLINIC_PHOTOS.suite.width,
    height: CLINIC_PHOTOS.suite.height,
    badge: { uz: "Kabinet", ru: "Кабинет", en: "Treatment room" },
    title: {
      uz: "Alohida, tinch davolash xonasi",
      ru: "Отдельный тихий кабинет",
      en: "A separate, quiet treatment room",
    },
    desc: {
      uz: "Har bir kabinet alohida — davolanayotganingizda yoningizdan begona odamlar o'tib yurmaydi.",
      ru: "Каждый кабинет отдельный — во время лечения рядом не ходят посторонние.",
      en: "Each room is separate, so nobody walks past while you're being treated.",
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
    badge: { uz: "Kabinet №1", ru: "Кабинет №1", en: "Room 1" },
    title: {
      uz: "Steril asboblar sizning oldingizda ochiladi",
      ru: "Стерильные инструменты вскрывают при вас",
      en: "Sterile instruments opened in front of you",
    },
    desc: {
      uz: "Har bir bemor uchun alohida muhrlangan paket. Shifokor uni kreslo yonida, ko'z oldingizda ochadi.",
      ru: "Для каждого пациента — отдельный запечатанный пакет. Врач вскрывает его у кресла, при вас.",
      en: "Every patient gets their own sealed pack, which the doctor opens at the chair in front of you.",
    },
  },
  {
    id: "room2",
    image: ASSETS.clinic.room2,
    badge: { uz: "Kabinet №2", ru: "Кабинет №2", en: "Room 2" },
    title: {
      uz: "Davolash va plomba kabineti",
      ru: "Кабинет лечения и пломбирования",
      en: "Fillings and root canal room",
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
    badge: { uz: "Kutish xonasi", ru: "Зона ожидания", en: "Waiting area" },
    title: {
      uz: "Kutish joyi",
      ru: "Где подождать приёма",
      en: "Where you wait",
    },
    desc: {
      uz: "Navbatingizni shu yerda kutasiz. Yonidagi javonda shifokorlar tavsiya qiladigan cho'tka, pasta va tish iplari bor.",
      ru: "Здесь можно дождаться приёма. Рядом полка со щётками, пастами и нитями, которые советуют наши врачи.",
      en: "Wait here for your appointment. The shelf next to it has the brushes, toothpaste and floss our doctors recommend.",
    },
  },
  {
    id: "reception",
    image: ASSETS.clinic.reception,
    badge: { uz: "Yo'lak", ru: "Коридор", en: "Hallway" },
    title: {
      uz: "Kabinetlarga yo'lak",
      ru: "Проход к кабинетам",
      en: "The way to the treatment rooms",
    },
    desc: {
      uz: "Qabulxonadan kabinetlarga shisha eshik orqali o'tasiz. Klinika tunu-kun ochiq — kechasi kelsangiz ham kutib olishadi.",
      ru: "Из ресепшна к кабинетам ведёт стеклянная дверь. Клиника открыта круглосуточно — встретят и ночью.",
      en: "A glass door leads from reception to the treatment rooms. We're open around the clock, so someone is here at night too.",
    },
  },
];
