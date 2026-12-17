import { useId } from "react";
import { useLanguage } from "../context/LanguageContext";

const GUIDES = [
  {
    id: "implant-crown",
    title: { uz: "Implant va toj", ru: "Имплант и коронка", en: "Implants and crowns" },
    points: {
      uz: [
        "Har kuni kechqurun implant va toj atrofini tish ipi yoki irrigator bilan tozalang.",
        "Har 6 oyda ko'rik va chistkaga keling. Bu kafolatni ham saqlaydi.",
        "Tish bilan yong'oq chaqmang, muz chaynamang, shisha qopqog'ini ochmang.",
      ],
      ru: [
        "Каждый вечер очищайте зону вокруг импланта и коронки нитью или ирригатором.",
        "Раз в 6 месяцев приходите на осмотр и чистку. Это сохраняет и гарантию.",
        "Не раскалывайте зубами орехи, не грызите лёд и не открывайте бутылки.",
      ],
      en: [
        "Clean around the implant and crown every evening with floss or a water flosser.",
        "Come in for a check-up and cleaning every 6 months. It also keeps your warranty valid.",
        "Don't crack nuts, chew ice or open bottles with your teeth.",
      ],
    },
  },
  {
    id: "braces",
    title: { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
    points: {
      uz: [
        "Har ovqatdan keyin breket atrofini ortodontik cho'tka va yorshik bilan tozalang.",
        "Olma, sabzi va go'shtni tishlab uzmang, mayda bo'laklarga kesib yeng.",
        "Oylik ko'riklarni o'tkazib yubormang, aks holda davolash cho'ziladi.",
      ],
      ru: [
        "После каждой еды чистите зубы вокруг брекетов ортодонтической щёткой и ёршиком.",
        "Яблоки, морковь и мясо не откусывайте, а нарезайте мелкими кусочками.",
        "Не пропускайте ежемесячные осмотры, иначе лечение затянется.",
      ],
      en: [
        "After every meal, clean around the brackets with an orthodontic brush and an interdental brush.",
        "Don't bite into apples, carrots or meat. Cut them into small pieces.",
        "Don't miss your monthly check-ups, or treatment will take longer.",
      ],
    },
  },
  {
    id: "whitening-cleaning",
    title: { uz: "Oqartirish va chistka", ru: "Отбеливание и чистка", en: "Whitening and cleaning" },
    points: {
      uz: [
        "48 soat davomida qahva, qora choy, kola va rangli souslarni iste'mol qilmang.",
        "Tishlar sovuq yoki issiqdan zirqirasa, shifokor bergan gelni surting.",
        "Har 6 oyda chistkaga keling, shunda tishlar uzoqroq oq turadi.",
      ],
      ru: [
        "48 часов не пейте кофе, чёрный чай и колу, не ешьте красящие соусы.",
        "Если зубы реагируют на холодное или горячее, нанесите гель, который дал врач.",
        "Приходите на чистку раз в 6 месяцев, и зубы дольше останутся белыми.",
      ],
      en: [
        "For 48 hours, avoid coffee, black tea, cola and dark sauces.",
        "If your teeth feel sensitive to hot or cold, use the gel the doctor gave you.",
        "Have a cleaning every 6 months so your teeth stay white for longer.",
      ],
    },
  },
];

/** Aftercare advice, all three groups visible side by side. */
export const PatientCareGuides = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="section-title">
          {t({ uz: "Davolashdan keyingi parvarish", ru: "Уход после лечения", en: "Care after treatment" })}
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <article key={guide.id} className="border-t-2 border-brand-teal pt-4">
              <h3 className="font-display text-lg font-bold text-brand-ink">{t(guide.title)}</h3>
              <ul className="mt-3 list-disc space-y-3 pl-5 text-base leading-relaxed text-ink-muted marker:text-brand-teal">
                {(guide.points[lang] || guide.points.uz).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
