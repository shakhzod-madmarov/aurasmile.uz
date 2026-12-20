import { useId } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/**
 * "What's bothering you?" — common complaints, in the words patients search with,
 * each linking to the treatment that fixes it.
 */
const SYMPTOMS = [
  { to: "/tish-muammolari/tish-ogrigi", label: { uz: "Tishim og‘riyapti", ru: "Болит зуб", en: "Toothache" } },
  { to: "/tish-muammolari/tish-ogrigi", label: { uz: "Tunda tish og'rig'i", ru: "Зуб болит ночью", en: "Toothache at night" } },
  { to: "/tish-muammolari/tish-sezuvchanligi", label: { uz: "Sovuq-issiqdan zirqiraydi", ru: "Реагирует на холодное и горячее", en: "Sensitive to hot or cold" } },
  { slug: "tish-davolash", label: { uz: "Kanal davolash (pulpit)", ru: "Лечение каналов (пульпит)", en: "Root canal (pulpitis)" } },
  { slug: "restavratsiya-plomba", label: { uz: "Karies, qora dog'lar", ru: "Кариес, тёмные пятна", en: "Cavities, dark spots" } },
  { to: "/tish-muammolari/tish-sindi", label: { uz: "Plomba tushib ketdi", ru: "Выпала пломба", en: "Lost a filling" } },
  { to: "/tish-muammolari/tish-sindi", label: { uz: "Tish sindi yoki ushaldi", ru: "Скол или трещина зуба", en: "Chipped or cracked tooth" } },
  { slug: "metalkeramika-sirkon", label: { uz: "Tish ko'p yemirilgan, toj kerak", ru: "Зуб сильно разрушен, нужна коронка", en: "Badly damaged tooth, needs a crown" } },
  { to: "/tish-muammolari/bolada-tish-ogrigi", label: { uz: "Bolaning tishi og'riyapti", ru: "У ребёнка болит зуб", en: "My child has a toothache" } },
  { slug: "bolalar-stomatologiyasi", label: { uz: "Bola uchun ko'rik", ru: "Осмотр для ребёнка", en: "Check-up for a child" } },
  { to: "/tish-muammolari/milk-shishi-flyus", label: { uz: "Milk yoki yuz shishdi (flyus)", ru: "Флюс, опухла десна или щека", en: "Swollen gum or face (abscess)" } },
  { to: "/tish-muammolari/aql-tishi", label: { uz: "Aql tishi og'riyapti", ru: "Болит зуб мудрости", en: "Wisdom tooth pain" } },
  { slug: "implantatsiya", label: { uz: "Tish yo'q, o'rni bo'sh", ru: "Нет зуба", en: "Missing tooth" } },
  { slug: "implantatsiya", label: { uz: "Tish sug'urilgandan keyin", ru: "После удаления зуба", en: "After an extraction" } },
  { slug: "breketlar", label: { uz: "Qiyshiq tishlar", ru: "Кривые зубы", en: "Crooked teeth" } },
  { slug: "breketlar", label: { uz: "Prikus noto'g'ri", ru: "Неправильный прикус", en: "Bad bite" } },
  { slug: "vinirlar", label: { uz: "Old tishlar shakli yoqmaydi", ru: "Не нравится форма передних зубов", en: "Unhappy with front teeth" } },
  { slug: "oqartirish", label: { uz: "Tishlar sarg'aygan", ru: "Пожелтели зубы", en: "Yellow teeth" } },
  { to: "/tish-muammolari/milk-qonashi", label: { uz: "Milk qonaydi", ru: "Кровоточат дёсны", en: "Bleeding gums" } },
  { to: "/tish-muammolari/ogiz-hidi", label: { uz: "Tish toshi, noxush hid", ru: "Зубной камень, неприятный запах", en: "Tartar, bad breath" } },
];

export const SymptomIndex = ({ className = "bg-white" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="section-title">
          {t({ uz: "Sizni nima bezovta qilyapti?", ru: "Что вас беспокоит?", en: "What's bothering you?" })}
        </h2>
        <p className="section-lead">
          {t({
            uz: "Muammoni tanlang. Uni qanday va kim davolashini ko'rasiz.",
            ru: "Выберите проблему и узнайте, как её лечат и кто этим занимается.",
            en: "Pick a problem to see how it's treated and which doctor handles it.",
          })}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => (
            <li key={s.label.en}>
              <Link
                to={localizePath(s.to || `/xizmatlar/${s.slug}`, lang)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-brand-teal/30 bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-tealDark hover:text-brand-tealDark"
              >
                {t(s.label)}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={localizePath("/tish-muammolari", lang)} className="link-action mt-5 inline-block">
          {t({ uz: "Barcha tish muammolari", ru: "Все проблемы с зубами", en: "All dental problems" })}
        </Link>
      </div>
    </section>
  );
};
