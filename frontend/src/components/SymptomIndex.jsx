import { useId } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/**
 * "What's bothering you?" — common complaints, in the words patients search with,
 * each linking to the treatment that fixes it.
 */
const SYMPTOMS = [
  { slug: "tish-davolash", label: { uz: "Tish og'riyapti", ru: "Болит зуб", en: "Toothache" } },
  { slug: "tish-davolash", label: { uz: "Tunda tish og'rig'i", ru: "Зуб болит ночью", en: "Toothache at night" } },
  { slug: "tish-davolash", label: { uz: "Sovuq-issiqdan zirqiraydi", ru: "Реагирует на холодное и горячее", en: "Sensitive to hot or cold" } },
  { slug: "tish-davolash", label: { uz: "Kanal davolash (pulpit)", ru: "Лечение каналов (пульпит)", en: "Root canal (pulpitis)" } },
  { slug: "restavratsiya-plomba", label: { uz: "Karies, qora dog'lar", ru: "Кариес, тёмные пятна", en: "Cavities, dark spots" } },
  { slug: "restavratsiya-plomba", label: { uz: "Plomba tushib ketdi", ru: "Выпала пломба", en: "Lost a filling" } },
  { slug: "restavratsiya-plomba", label: { uz: "Tish sindi yoki ushaldi", ru: "Скол или трещина зуба", en: "Chipped or cracked tooth" } },
  { slug: "metalkeramika-sirkon", label: { uz: "Tish ko'p yemirilgan — toj kerak", ru: "Зуб сильно разрушен — нужна коронка", en: "Badly damaged tooth — needs a crown" } },
  { slug: "implantatsiya", label: { uz: "Tish yo'q, o'rni bo'sh", ru: "Нет зуба", en: "Missing tooth" } },
  { slug: "implantatsiya", label: { uz: "Tish sug'urilgandan keyin", ru: "После удаления зуба", en: "After an extraction" } },
  { slug: "breketlar", label: { uz: "Qiyshiq tishlar", ru: "Кривые зубы", en: "Crooked teeth" } },
  { slug: "breketlar", label: { uz: "Prikus noto'g'ri", ru: "Неправильный прикус", en: "Bad bite" } },
  { slug: "vinirlar", label: { uz: "Old tishlar shakli yoqmaydi", ru: "Не нравится форма передних зубов", en: "Unhappy with front teeth" } },
  { slug: "oqartirish", label: { uz: "Tishlar sarg'aygan", ru: "Пожелтели зубы", en: "Yellow teeth" } },
  { slug: "chistka", label: { uz: "Milk qonaydi", ru: "Кровоточат дёсны", en: "Bleeding gums" } },
  { slug: "chistka", label: { uz: "Tish toshi, noxush hid", ru: "Зубной камень, неприятный запах", en: "Tartar, bad breath" } },
];

export const SymptomIndex = ({ className = "bg-white" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`py-14 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="font-display text-2xl font-extrabold text-brand-ink sm:text-3xl">
          {t({ uz: "Sizni nima bezovta qilyapti?", ru: "Что вас беспокоит?", en: "What's bothering you?" })}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {t({
            uz: "Muammoni tanlang — qanday davolanishini va kim davolashini ko'rasiz.",
            ru: "Выберите проблему — увидите, как её лечат и какой врач этим занимается.",
            en: "Pick a problem to see how it's treated and which doctor handles it.",
          })}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => (
            <li key={s.label.en}>
              <Link
                to={localizePath(`/xizmatlar/${s.slug}`, lang)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#478D8B]/25 bg-[#F3FAFA] px-3.5 py-2 text-sm font-semibold text-[#244E4D] transition-colors hover:border-[#478D8B] hover:bg-[#478D8B] hover:text-white"
              >
                {t(s.label)}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
