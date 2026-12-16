import { A11Y_LABELS } from "../constants/a11yLabels";
import { useLanguage } from "../context/LanguageContext";
import { DentalSticker } from "./DentalSticker";

const TRUST_BADGES = [
  {
    icon: "clock",
    variant: "gold",
    tag: { uz: "24/7", ru: "24/7", en: "24/7" },
    title: { uz: "Tunu-kun ochiq", ru: "Открыто круглосуточно", en: "Open day and night" },
    desc: {
      uz: "Dam olish kunlarisiz. Tunda tish og'risa ham yordam beramiz",
      ru: "Без выходных. Поможем, даже если зуб заболел ночью",
      en: "No days off. We help even if a tooth hurts at night",
    },
  },
  {
    icon: "shield",
    variant: "sky",
    tag: { uz: "Steril", ru: "Стерильно", en: "Sterile" },
    title: { uz: "Shaxsiy steril paket", ru: "Личный стерильный пакет", en: "Your own sterile pack" },
    desc: {
      uz: "Asboblar paketi sizning ko'z oldingizda ochiladi",
      ru: "Пакет с инструментами вскрывается при вас",
      en: "The instrument pack is opened in front of you",
    },
  },
  {
    icon: "camera",
    variant: "teal",
    tag: { uz: "Sifat nazorati", ru: "Контроль качества", en: "Quality control" },
    title: { uz: "Har bosqich tekshiriladi", ru: "Проверка на каждом этапе", en: "Every step is checked" },
    desc: {
      uz: "Lupa, rentgen va fotosuratlar bilan natija nazorat qilinadi",
      ru: "Результат проверяется под увеличением, на снимке и на фото",
      en: "Results are checked under magnification, on X-ray and in photos",
    },
  },
  {
    icon: "crest",
    variant: "crest",
    tag: { uz: "Kafolat", ru: "Гарантия", en: "Warranty" },
    title: { uz: "Rasmiy shartnoma", ru: "Официальный договор", en: "Official contract" },
    desc: {
      uz: "Narx va kafolat «AURA SMILE» MChJ shartnomasida yoziladi",
      ru: "Цена и гарантия прописаны в договоре «AURA SMILE» MChJ",
      en: "Price and warranty are written into an «AURA SMILE» MChJ contract",
    },
  },
];

export const TrustStickers = () => {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t(A11Y_LABELS.trustHighlights)}
      className="border-y border-[#478D8B]/15 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_BADGES.map((item) => (
            <article
              key={item.icon}
              className="group flex items-start gap-3.5 rounded-2xl border border-[#478D8B]/12 bg-gradient-to-br from-[#FFFCF6] to-[#F4FBFB] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#478D8B]/35 hover:shadow-sm"
            >
              <DentalSticker icon={item.icon} variant={item.variant} size={50} />
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#478D8B]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#377270]">
                  {t(item.tag)}
                </span>
                <p className="mt-1 font-display text-sm font-bold tracking-tight text-brand-ink">
                  {t(item.title)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{t(item.desc)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
