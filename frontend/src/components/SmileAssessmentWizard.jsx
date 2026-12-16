import { useState } from "react";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { DentalSticker } from "./DentalSticker";

const SYMPTOMS = [
  {
    id: "missing-tooth",
    slug: "implantatsiya",
    label: {
      uz: "Tish yo'qolgan yoki bo'sh o'rin bor",
      ru: "Отсутствует зуб / есть пустое место",
      en: "Missing one or more teeth",
    },
  },
  {
    id: "crooked",
    slug: "breketlar",
    label: {
      uz: "Tishlar qiyshiq yoki prikus noto'g'ri",
      ru: "Неровный зубной ряд или прикус",
      en: "Crowded teeth or bite alignment issue",
    },
  },
  {
    id: "toothache",
    slug: "tish-davolash",
    label: {
      uz: "Tish og'riyapti yoki eski plomba osti chirigan",
      ru: "Болит зуб или кариес под старой пломбой",
      en: "Toothache or decay under old filling",
    },
  },
  {
    id: "flat-filling",
    slug: "restavratsiya-plomba",
    label: {
      uz: "Plomba tekis / tish orasiga ovqat tiqiladi",
      ru: "Плоская пломба / застревает пища",
      en: "Food trapping or worn flat filling",
    },
  },
  {
    id: "broken-crown",
    slug: "metalkeramika-sirkon",
    label: {
      uz: "Tish ko'p yemirilgan — qoplama (toj) kerak",
      ru: "Зуб сильно разрушен — нужна коронка",
      en: "Severely damaged tooth needing crown/bridge",
    },
  },
  {
    id: "aesthetic-smile",
    slug: "vinirlar",
    label: {
      uz: "Oldingi tishlar shaklini va rangini mukammal qilish",
      ru: "Изменить форму и белизну передних зубов",
      en: "Refine shape & symmetry of front teeth",
    },
  },
  {
    id: "whitening",
    slug: "oqartirish",
    label: {
      uz: "Tishlarni tabiiy oqartirib yorqinlashtirish",
      ru: "Осветлить эмаль на несколько тонов",
      en: "Brighten natural enamel shade safely",
    },
  },
  {
    id: "hygiene",
    slug: "chistka",
    label: {
      uz: "Milk qonashi, tosh va karashni tozalash (6 oy)",
      ru: "Кровоточивость дёсен, камень, налёт (гигиена)",
      en: "Plaque, stains, gum bleeding or 6-mo checkup",
    },
  },
];

export const SmileAssessmentWizard = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const chosen = SYMPTOMS[selectedIdx] || SYMPTOMS[0];
  const recommendedService = SERVICES.find((s) => s.slug === chosen.slug) || SERVICES[0];

  return (
    <section
      aria-labelledby="smile-assessment-heading"
      className="border-t border-[#478D8B]/15 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#478D8B]/30 bg-gradient-to-br from-[#142D2C] via-[#1B3B3A] to-[#1D353F] text-white shadow-card">
          <div className="aura-swatch-bar h-1 w-full" />
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-center gap-3">
                <DentalSticker icon="crest" variant="crestLight" size={48} />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFEE91]">
                  {t({ uz: "Tezkor yo'riqnoma", ru: "Подбор услуги", en: "Quick Treatment Match" })}
                </span>
              </div>

              <h2
                id="smile-assessment-heading"
                className="mt-4 font-display text-2xl font-bold sm:text-3xl"
              >
                {t({
                  uz: "Sizni ayni damda nima bezovta qilmoqda?",
                  ru: "Что беспокоит вас прямо сейчас?",
                  en: "What smile concern would you like solved first?",
                })}
              </h2>

              <div
                role="radiogroup"
                aria-labelledby="smile-assessment-heading"
                className="mt-6 grid gap-2.5 sm:grid-cols-2"
              >
                {SYMPTOMS.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-all sm:text-[13px] ${
                        active
                          ? "border-[#FFEE91] bg-[#F5C857] text-[#142D2C] shadow-sm"
                          : "border-white/15 bg-white/5 text-[#E5F3F2] hover:border-[#8BBFBD]/60 hover:bg-white/10"
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#8BBFBD]/25 bg-white/10 p-6 backdrop-blur-sm lg:col-span-5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#ABE0F0]">
                {t({ uz: "Tavsiya etilgan yo'nalish", ru: "Рекомендованное направление", en: "Recommended Care" })}
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#FFEE91]">
                {t(recommendedService.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E5F3F2]/85">
                {t(recommendedService.shortDesc)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-[#8BBFBD]/40 bg-[#8BBFBD]/20 px-3 py-1 font-semibold text-[#CBE2E1]">
                  {t(recommendedService.duration)}
                </span>
                <span className="rounded-full border border-[#F5C857]/40 bg-[#FFEE91]/15 px-3 py-1 font-semibold text-[#FFEE91]">
                  {t(recommendedService.badge)}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  openBooking({
                    serviceId: recommendedService.bookingId,
                    notes: t(chosen.label),
                    source: "wizard",
                  })
                }
                className="btn-aura-primary mt-6 w-full justify-center"
              >
                {t({ uz: "Ushbu xizmatga qabul olish", ru: "Записаться на консультацию", en: "Book This Recommendation" })}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
