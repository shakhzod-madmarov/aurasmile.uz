import { useId, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const GUIDES = [
  {
    id: "implant-crown",
    tab: { uz: "Implant va toj", ru: "Имплант и коронка", en: "Implants & crowns" },
    title: {
      uz: "Implant va tojdan keyin",
      ru: "Уход за имплантами и коронками",
      en: "After an implant or crown",
    },
    points: {
      uz: [
        "Har kechqurun tish ipi yoki irrigator bilan toj va implant atrofini tozalang.",
        "Har 6 oyda ko'rik va chistkaga keling — implant atrofidagi milk sog'lom qoladi, kafolat ham saqlanadi.",
        "Yong'oq chaqmang, muz va shisha qopqog'ini tish bilan ochmang.",
      ],
      ru: [
        "Используйте ирригатор и суперфлосс каждый вечер для очистки зоны у десны.",
        "Посещайте гигиениста каждые 6 месяцев — профилактика сохраняет гарантию на имплант и коронку.",
        "Не раскусывайте орехи, лёд и не открывайте бутылки зубами.",
      ],
      en: [
        "Every evening, clean around crowns and implants with floss or a water flosser.",
        "Come in for a check-up and cleaning every 6 months. It keeps the gum around the implant healthy and your warranty valid.",
        "Don't crack nuts, chew ice or open bottles with your teeth.",
      ],
    },
  },
  {
    id: "braces",
    tab: { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
    title: {
      uz: "Breket bilan ovqatlanish va tozalash",
      ru: "Гигиена и питание при ношении брекетов",
      en: "Living Comfortably With Braces",
    },
    points: {
      uz: [
        "Har ovqatdan keyin breket atrofini maxsus cho'tka va yorshik bilan tozalang.",
        "Olma, sabzi va go'shtni tishlab uzmang — mayda bo'laklarga kesib yeng.",
        "Oylik ko'riklarni o'tkazib yubormang — shunda davolash vaqtida tugaydi.",
      ],
      ru: [
        "Очищайте замки после каждого приёма пищи ортодонтической щёткой и ёршиками.",
        "Твёрдые овощи и фрукты нарезайте небольшими кусочками.",
        "Не пропускайте ежемесячные визиты — так лечение закончится вовремя.",
      ],
      en: [
        "After every meal, brush around the brackets with an orthodontic brush and interdental brushes.",
        "Don't bite into apples, carrots or meat — cut them into small pieces.",
        "Don't skip your monthly check-ups, so treatment finishes on time.",
      ],
    },
  },
  {
    id: "whitening-hygiene",
    tab: { uz: "Oqartirish va chistka", ru: "Отбеливание и чистка", en: "Whitening & cleaning" },
    title: {
      uz: "Oqartirish va chistkadan keyingi 48 soat",
      ru: "Первые 48 часов после отбеливания и чистки",
      en: "The first 48 hours after whitening or cleaning",
    },
    points: {
      uz: [
        "48 soat davomida rang beruvchi narsalarni — qahva, qora choy, kola, ketchupni iste'mol qilmang.",
        "Har 6 oyda chistkaga keling — tishlar uzoq vaqt oq va toza qoladi.",
        "Tishlar sovuq-issiqqa sezgir bo'lsa, shifokor bergan gelni surting.",
      ],
      ru: [
        "Первые 48 часов соблюдайте «белую диету» без кофе, крепкого чая, ягод и красящих соусов.",
        "Профчистка раз в 6 месяцев сохраняет белизну надолго.",
        "При кратковременной чувствительности используйте назначенный реминерализующий гель.",
      ],
      en: [
        "For 48 hours, avoid anything that stains: coffee, black tea, cola and dark sauces.",
        "A professional cleaning every 6 months keeps teeth white for longer.",
        "If your teeth feel sensitive to hot or cold, use the gel the doctor gave you.",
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
            {t({ uz: "Maslahatlar", ru: "Памятка пациента", en: "Aftercare tips" })}
          </span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-bold text-brand-ink">
            {t({
              uz: "Davolashdan keyin tishlarni asrash",
              ru: "Рекомендации для долгосрочного результата",
              en: "Looking after your teeth after treatment",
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
