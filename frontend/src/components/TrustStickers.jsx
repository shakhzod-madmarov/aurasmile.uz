import { A11Y_LABELS } from "../constants/a11yLabels";
import { useLanguage } from "../context/LanguageContext";
import { DentalSticker } from "./DentalSticker";

const TRUST_BADGES = [
  {
    icon: "clock",
    variant: "gold",
    tag: { uz: "24/7", ru: "24/7", en: "24/7" },
    title: { uz: "Tunu-kun ochiq qabul", ru: "Круглосуточно 24/7", en: "Open 24/7 Daily" },
    desc: {
      uz: "Dam olish kunlarisiz va tungi shoshilinch yordam",
      ru: "Приём без выходных и ночная экстренная помощь",
      en: "Every day including urgent midnight dental care",
    },
  },
  {
    icon: "shield",
    variant: "sky",
    tag: { uz: "Steril", ru: "Стерильно", en: "Sterile" },
    title: { uz: "Shaxsiy steril paket", ru: "Стерильный пакет", en: "Sealed Sterility" },
    desc: {
      uz: "Har bemorga alohida muhrlangan bir martalik to'plam",
      ru: "Индивидуальный запечатанный набор на каждый визит",
      en: "Individual autoclaved pouch opened chairside",
    },
  },
  {
    icon: "camera",
    variant: "teal",
    tag: { uz: "3.5x • Fotohisobot", ru: "3.5x • Фотоархив", en: "3.5x • Photo Log" },
    title: { uz: "Binokulyar & Fotoprotokol", ru: "Оптика 3.5x и фотопротокол", en: "3.5x Loupes & Photo Log" },
    desc: {
      uz: "Karies indikator, Kofferdam va bosqichma-bosqich fotohisobot",
      ru: "Кариес-индикатор, коффердам и фотопротокол этапов",
      en: "Caries dye, rubber dam isolation & X-ray archive",
    },
  },
  {
    icon: "crest",
    variant: "crest",
    tag: { uz: "Kafolat", ru: "Договор", en: "Warranty" },
    title: { uz: "Yuridik shartnoma kafolati", ru: "Официальный договор", en: "Written Warranty" },
    desc: {
      uz: "«AURA SMILE» MChJ rasmiy huquqiy himoyasi",
      ru: "Юридическая защита пациента по официальному договору",
      en: "Formal written clinic agreement protecting care",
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
