import { ASSETS } from "../assets/assets";
import { CLINIC_PHOTOS } from "./clinicPhotos";

/** One photo per place in the clinic. Reception comes first: it is shown large. */
export const CLINIC_ROOMS = [
  {
    id: "reception",
    image: CLINIC_PHOTOS.reception.src,
    srcSet: CLINIC_PHOTOS.reception.srcSet,
    width: CLINIC_PHOTOS.reception.width,
    height: CLINIC_PHOTOS.reception.height,
    title: { uz: "Qabulxona", ru: "Ресепшен", en: "Reception" },
    desc: {
      uz: "Aura Smile qabulxonasi, yonida shisha eshikli davolash kabineti",
      ru: "Ресепшен Aura Smile, рядом кабинет со стеклянной дверью",
      en: "Aura Smile reception, next to a treatment room with a glass door",
    },
  },
  {
    id: "waiting-area",
    image: ASSETS.clinic.lobby,
    width: 768,
    height: 1024,
    title: { uz: "Kutish joyi", ru: "Зона ожидания", en: "Waiting area" },
    desc: {
      uz: "Aura Smile klinikasidagi kutish joyi va kabinetlarga o'tish yo'li",
      ru: "Зона ожидания Aura Smile и проход к кабинетам",
      en: "The waiting area at Aura Smile and the way to the treatment rooms",
    },
  },
  {
    id: "glass-room",
    image: CLINIC_PHOTOS.suite.src,
    srcSet: CLINIC_PHOTOS.suite.srcSet,
    width: CLINIC_PHOTOS.suite.width,
    height: CLINIC_PHOTOS.suite.height,
    title: { uz: "Shisha devorli kabinet", ru: "Кабинет за стеклянной стеной", en: "Glass-walled treatment room" },
    desc: {
      uz: "Aura Smile klinikasidagi shisha devorli davolash kabineti",
      ru: "Лечебный кабинет Aura Smile за стеклянной стеной",
      en: "A glass-walled treatment room at Aura Smile",
    },
  },
  {
    id: "window-room",
    image: CLINIC_PHOTOS.chair.src,
    srcSet: CLINIC_PHOTOS.chair.srcSet,
    width: CLINIC_PHOTOS.chair.width,
    height: CLINIC_PHOTOS.chair.height,
    title: { uz: "Derazali kabinet", ru: "Кабинет с окном", en: "Treatment room with a window" },
    desc: {
      uz: "Aura Smile klinikasidagi derazali davolash kabineti",
      ru: "Лечебный кабинет Aura Smile с окном",
      en: "A treatment room with a window at Aura Smile",
    },
  },
  {
    id: "chair",
    image: ASSETS.clinic.room2,
    width: 768,
    height: 1024,
    title: { uz: "Stomatologik kreslo", ru: "Стоматологическое кресло", en: "Dental chair" },
    desc: {
      uz: "Aura Smile klinikasidagi stomatologik kreslo va asboblar",
      ru: "Стоматологическое кресло и оборудование в Aura Smile",
      en: "A dental chair and equipment at Aura Smile",
    },
  },
];
