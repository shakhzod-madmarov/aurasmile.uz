import { CLINIC } from "./clinic";
import { SERVICES } from "./services";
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
      uz: "Aura Smile | Jizzaxda 24/7 stomatologiya",
      ru: "Aura Smile | Круглосуточная стоматология в Джизаке",
      en: "Aura Smile | 24/7 Dental Clinic in Jizzakh",
    },
    description: {
      uz: "Aura Smile Jizzaxda kattalar va bolalarni tunu kun qabul qiladi. Tish davolash, implant, breket va oqartirish. Gavhar ko‘chasi, 85-uy. +998 95 338 99 88.",
      ru: "Aura Smile в Джизаке принимает взрослых и детей 24/7. Лечение зубов, имплантация, брекеты и отбеливание. Ул. Гавхар, 85. +998 95 338 99 88.",
      en: "Aura Smile is open 24/7 in Jizzakh for adults and children. Book a visit for toothache, implants, braces or whitening. 85 Gavhar Street. +998 95 338 99 88.",
    },
    keywords: {
      uz: "Aura Smile Jizzax, Jizzaxda stomatologiya, 24/7 tish shifokori, bolalar stomatologi",
      ru: "Аура Смайл Джизак, круглосуточная стоматология в Джизаке, детский стоматолог",
      en: "Aura Smile Jizzakh, 24-hour dentist in Jizzakh, family dental clinic",
    },
  },
  "/xizmatlar": {
    title: {
      uz: "Jizzaxda stomatologiya xizmatlari va narxlar | Aura Smile",
      ru: "Стоматология в Джизаке — услуги и цены | Aura Smile",
      en: "Dental Treatments and Costs in Jizzakh | Aura Smile",
    },
    description: {
      uz: "Aura Smile klinikasida tish davolash, implant, breket, vinir, oqartirish va bolalar stomatologiyasi. Narx qanday belgilanishini bilib oling.",
      ru: "Лечение зубов у взрослых и детей, имплантация, брекеты, виниры, отбеливание и чистка в Aura Smile. Этапы лечения и расчёт стоимости.",
      en: "Explore nine treatments at Aura Smile in Jizzakh, including implants, braces, whitening and children’s dentistry. See how your dentist estimates the cost.",
    },
    keywords: {
      uz: "stomatologiya xizmatlari Jizzax, bolalar stomatologiyasi, tish og'rig'i davolash, kanal davolash, plomba, implant, breket, vinir, sirkon toj, metalkeramika, oqartirish, chistka, milk qonashi, tish toshi",
      ru: "услуги стоматологии Джизак, детская стоматология, лечение зубов, лечение каналов, пломбы, имплантация, брекеты, виниры, коронки цирконий, металлокерамика, отбеливание, чистка, кровоточат дёсны",
      en: "dental services Jizzakh, toothache treatment, root canal, fillings, implants, braces, veneers, zirconia crowns, whitening, teeth cleaning, bleeding gums",
    },
  },
  "/shifokorlar": {
    title: {
      uz: "Jizzaxdagi tish shifokorlari | Aura Smile",
      ru: "Стоматологи в Джизаке | Врачи Aura Smile",
      en: "Dentists in Jizzakh | Meet the Aura Smile team",
    },
    description: {
      uz: "Jizzaxdagi Aura Smile klinikasi shifokorlari, jumladan ayol stomatolog Malika Abduraximova. Mutaxassislik, ish tajribasi va sertifikatlar.",
      ru: "Врачи Aura Smile в Джизаке, в том числе женщина-стоматолог Малика Абдурахимова. Специализация, образование, опыт и сертификаты.",
      en: "Meet the five dentists at Aura Smile in Jizzakh, including female dentist Malika Abduraximova. View their specialties, training and certificates.",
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
  "/jizzaxga-safar": {
    title: {
      uz: "Jizzaxga tish davolatish uchun safar | Aura Smile",
      ru: "Лечение зубов в Джизаке для иногородних | Aura Smile",
      en: "Visiting Jizzakh, Uzbekistan for dental care | Aura Smile",
    },
    description: {
      uz: "Jizzaxdagi Aura Smile klinikasiga G‘allaorol, Zomin va qo‘shni viloyatlardan qanday boriladi? Qabul vaqti, narx va takroriy tashriflarni kelishib oling.",
      ru: "Как доехать до Aura Smile из Галляарала, Заамина и соседних областей. Что уточнить о цене и повторных приёмах перед поездкой в Джизак.",
      en: "Plan a dental visit to Aura Smile in Jizzakh from nearby towns or abroad. Get directions, discuss costs and check follow-up dates before you travel.",
    },
    keywords: {
      uz: "Jizzaxga tish davolatishga borish, Jizzax viloyati stomatologiya, Gavhar ko‘chasi 85",
      ru: "лечение зубов в Узбекистане, стоматология Джизакская область, стоматология для иногородних",
      en: "dental care in Uzbekistan, directions to Aura Smile Jizzakh, dental clinic in Jizzakh Region",
    },
  },
  "/aloqa": {
    title: {
      uz: "Aura Smile Jizzax | Manzil, telefon va xarita",
      ru: "Aura Smile в Джизаке | Адрес, телефон и карта",
      en: "Contact Aura Smile in Jizzakh | Address, phone and map",
    },
    description: {
      uz: "Jizzax shahri, Toshloq MFY, Gavhar ko'chasi, 85-uy. Telefon (24/7): +998 (95) 338-99-88. Telegram @Jizzaxstoma va Instagram @aura_smile.uz.",
      ru: "г. Джизак, махалля Ташлак, ул. Гавхар, 85. Телефон 24/7: +998 (95) 338-99-88. Карта проезда, Telegram и Instagram.",
      en: "85 Gavhar St, Tashlak MFY, Jizzakh. Phone 24/7: +998 (95) 338-99-88. Yandex map, Telegram and Instagram.",
    },
    keywords: {
      uz: "Aura Smile manzil, Gavhar ko'chasi 85, Jizzax stomatologiya telefoni, Aura Smile Jizzax xarita",
      ru: "адрес Aura Smile Джизак, ул Гавхар 85, телефон стоматологии Джизак, как доехать до Джизака",
      en: "Aura Smile address, 85 Gavhar Street Jizzakh, dental phone 24/7, how to get to Jizzakh",
    },
  },
  "/qabul": {
    title: {
      uz: "Jizzaxda stomatolog qabuliga yozilish | Aura Smile",
      ru: "Запись к стоматологу в Джизаке | Aura Smile",
      en: "Book a dental visit in Jizzakh | Aura Smile",
    },
    description: {
      uz: "Aura Smile klinikasida qabul vaqtini kelishish uchun +998 95 338 99 88 yoki +998 97 646 93 03 raqamiga qo‘ng‘iroq qiling. Jizzax, Gavhar ko‘chasi, 85-uy.",
      ru: "Согласуйте время приёма в Aura Smile по телефону +998 95 338 99 88 или +998 97 646 93 03. Клиника открыта круглосуточно в Джизаке, ул. Гавхар, 85.",
      en: "Call Aura Smile on +998 95 338 99 88 or +998 97 646 93 03 to arrange your visit. We are open 24/7 at 85 Gavhar Street, Jizzakh.",
    },
    keywords: {
      uz: "stomatologga yozilish Jizzax, Aura Smile telefoni, tish shifokori navbat 24/7",
      ru: "запись к стоматологу Джизак, телефон Aura Smile",
      en: "book dentist Jizzakh, Aura Smile phone number",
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

export const getServiceHeading = (service, lang) => ({
  uz: `Jizzaxda ${service.title.uz[0].toLowerCase()}${service.title.uz.slice(1)}`,
  ru: `${service.title.ru} в Джизаке`,
  en: `${service.title.en} in Jizzakh`,
})[lang];

export const getSeoMeta = (cleanPathname = "/", lang = "uz") => {
  if (cleanPathname.startsWith("/xizmatlar/") || cleanPathname.startsWith("/services/")) {
    const slug = cleanPathname.split("/").filter(Boolean)[1];
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: `${getServiceHeading(svc, lang)} | Aura Smile`,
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
