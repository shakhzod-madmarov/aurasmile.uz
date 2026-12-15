import { useState } from "react";
import { ASSETS } from "../assets/assets";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

const ROOMS = [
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

export const ClinicTourShowcase = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeRoom = ROOMS[activeIndex] || ROOMS[0];

  return (
    <section className="aura-mesh-bg py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-amber-900/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="aura-pill-teal">Jizzax • Toshloq MFY, Gavhar ko&apos;chasi, 85</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({ uz: "Klinikamizning", ru: "Реальные", en: "Inside Our" })}{" "}
              <span className="font-editorial text-[#2E6A68]">
                {t({ uz: "real kabinetlari", ru: "кабинеты клиники", en: "Jizzakh suites" })}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openBooking({ source: "tour" })}
            className="btn-aura-primary self-start"
          >
            {t({ uz: "Tashrif belgilash", ru: "Записаться на визит", en: "Schedule a Visit" })}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Active Room Photo */}
          <div className="lg:col-span-7">
            <div className="aura-photo-frame bg-white">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                <img
                  src={activeRoom.image}
                  alt={t(activeRoom.title)}
                  className="aura-photo-img h-full w-full object-cover object-center transition-all duration-500"
                />
              </div>
              <div className="px-4 py-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#478D8B]">
                  {t(activeRoom.badge)}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-brand-ink sm:text-xl">
                  {t(activeRoom.title)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{t(activeRoom.desc)}</p>
              </div>
            </div>
          </div>

          {/* Room Selector List */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ROOMS.map((room, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? "border-[#478D8B]/60 bg-gradient-to-r from-[#EEF9F9] via-white to-[#FFF8D8]/70 shadow-card"
                      : "border-[#478D8B]/15 bg-white/85 hover:bg-white"
                  }`}
                >
                  <img
                    src={room.image}
                    alt={t(room.title)}
                    className="aura-photo-img h-16 w-20 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#478D8B]">
                      <span>0{idx + 1}</span>
                      <span>• {t(room.badge)}</span>
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-brand-ink">
                      {t(room.title)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
