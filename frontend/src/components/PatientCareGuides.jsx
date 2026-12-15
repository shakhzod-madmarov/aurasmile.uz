import { useId, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const GUIDES = [
  {
    id: "implant-crown",
    tab: { uz: "Implant & Toj", ru: "Имплант и коронка", en: "Implants & Crowns" },
    title: {
      uz: "Implant va sirkon tojdan keyingi parvarish",
      ru: "Уход за имплантами и коронками",
      en: "Care After Implants & Zirconia Crowns",
    },
    points: {
      uz: [
        "Irrigator va tish ipidan (floss / superfloss) har kechqurun foydalaning.",
        "Har 6 oyda gigiyenist ko'rigiga keling — karash va mikroblar implant atrofiga tushmasligi kafolat uchun shart.",
        "Qattiq yong'oq po'stlog'i yoki shisha qopqog'ini tish bilan ochmang.",
      ],
      ru: [
        "Используйте ирригатор и суперфлосс каждый вечер для очистки зоны у десны.",
        "Посещайте гигиениста каждые 6 месяцев — профилактика сохраняет гарантию на имплант и коронку.",
        "Избегайте раскусывания скорлупы орехов и твёрдых предметов.",
      ],
      en: [
        "Clean along crown margins daily using a water flosser and superfloss.",
        "Visit our hygienist every 6 months to prevent peri-implant plaque and preserve contract warranty.",
        "Avoid biting hard nut shells, ice, or packaging with ceramic restorations.",
      ],
    },
  },
  {
    id: "braces",
    tab: { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
    title: {
      uz: "Breket tizimida ovqatlanish va tozalash qoidalari",
      ru: "Гигиена и питание при ношении брекетов",
      en: "Living Comfortably With Braces",
    },
    points: {
      uz: [
        "Har taomdan keyin ortodontik cho'tka va yorshiklar bilan breket atrofini tozalang.",
        "Olma, sabzi va go'shtni tishlamasdan kichik bo'laklarga bo'lib yeng.",
        "Rejalashtirilgan aktivatsiyaga o'z vaqtida keling — dinamometr kuch nazorati natijani tezlashtiradi.",
      ],
      ru: [
        "Очищайте замки после каждого приёма пищи ортодонтической щёткой и ёршиками.",
        "Твёрдые овощи и фрукты нарезайте небольшими кусочками.",
        "Не пропускайте плановые активации — точный контроль тяги ускоряет выравнивание.",
      ],
      en: [
        "Brush around brackets after meals with V-trim ortho brushes and interdental picks.",
        "Cut crisp apples, carrots, and meats into bite-size pieces rather than tearing frontally.",
        "Keep every scheduled activation so calibrated archwire force stays right on track.",
      ],
    },
  },
  {
    id: "whitening-hygiene",
    tab: { uz: "Oqartirish & Chistka", ru: "Отбеливание и AirFlow", en: "Whitening & Hygiene" },
    title: {
      uz: "Oqartirish va AirFlow chistkadan keyingi 48 soat",
      ru: "Первые 48 часов после отбеливания и чистки",
      en: "First 48 Hours After Whitening or AirFlow",
    },
    points: {
      uz: [
        "Dastlabki 48 soat rang beruvchi mahsulotlardan (qora choy, qahva, kola, qizil souslar) saqlaning.",
        "Har 6 oyda AirFlow + Polirovka profilaktikasi emalni doimo toza va yorqin saqlaydi.",
        "Sezgirlik sezilsa shifokor tavsiya etgan remineralizatsion geldan foydalaning.",
      ],
      ru: [
        "Первые 48 часов соблюдайте «белую диету» без кофе, крепкого чая, ягод и красящих соусов.",
        "Профгигиена AirFlow + Polirovka раз в 6 месяцев удерживает свежий оттенок.",
        "При кратковременной чувствительности используйте назначенный реминерализующий гель.",
      ],
      en: [
        "Follow a light/white diet for 48 hours—skip espresso, black tea, cola, and dark sauces.",
        "Keep porcelain-smooth enamel stain-resistant with routine 6-month AirFlow + Polirovka cleanings.",
        "Use the recommended desensitizing mineral gel if mild temperature sensitivity occurs.",
      ],
    },
  },
];

export const PatientCareGuides = () => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const current = GUIDES[activeTab] || GUIDES[0];
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  return (
    <section aria-labelledby={headingId} className="border-t border-[#478D8B]/15 bg-surface-warm py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="aura-pill-teal">
            {t({ uz: "Doimiy aloqa va parvarish", ru: "Памятка пациента", en: "Post-Visit Patient Care" })}
          </span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-bold text-brand-ink">
            {t({
              uz: "Davolashdan keyin tishlarni asrash",
              ru: "Рекомендации для долгосрочного результата",
              en: "Protect Your Smile After Treatment",
            })}
          </h2>
        </div>

        <div role="tablist" aria-labelledby={headingId} className="mt-8 flex flex-wrap justify-center gap-2">
          {GUIDES.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={idx === activeTab}
              onClick={() => setActiveTab(idx)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                idx === activeTab
                  ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                  : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
              }`}
            >
              {t(g.tab)}
            </button>
          ))}
        </div>

        <article role="tabpanel" className="aura-card mt-6 p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-brand-ink">{t(current.title)}</h3>
          <ol className="mt-5 space-y-3.5">
            {(current.points[lang] || current.points.uz).map((line, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                <span className="mt-0.5 font-display text-sm font-extrabold text-[#478D8B]" aria-hidden="true">
                  0{i + 1}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
};
