import { useState } from "react";
import { ASSETS } from "../assets/assets";
import { useLanguage } from "../context/LanguageContext";
import { useModalA11y } from "../hooks/useModalA11y";
import { DentalSticker } from "./DentalSticker";
import { CameraIcon, CloseIcon } from "./MedicalIcons";

const PROTOCOLS = [
  {
    id: "specialists",
    num: "01",
    sticker: { icon: "shield", variant: "sky" },
    poster: ASSETS.posters.sterile,
    title: {
      uz: "Tor yo'nalishdagi mutaxassislar + Steril paket",
      ru: "Узкие специалисты + стерильный пакет",
      en: "Specialist Teams + Sealed Sterile Packs",
    },
    desc: {
      uz: "Terapevt, implantolog, ortodont va ortoped har biri o'z yo'nalishida ishlaydi; har bemorga shaxsiy steril asboblar paketi ochiladi.",
      ru: "Терапевт, имплантолог, ортодонт и ортопед работают в узкой специализации; каждому открывается индивидуальный стерильный набор.",
      en: "Dedicated therapy, implant, ortho, and prosthetic doctors working in tight coordination with single-use sterile pouches.",
    },
  },
  {
    id: "loupes",
    num: "02",
    sticker: { icon: "sparkles", variant: "teal" },
    poster: ASSETS.posters.qualityLoupes,
    title: {
      uz: "Karies indikator & 2.5x / 3.5x binokulyar",
      ru: "Кариес-индикатор и оптика 2.5x / 3.5x",
      en: "Caries Indicator & 2.5x/3.5x Loupes",
    },
    desc: {
      uz: "Oddiy ko'z ilg'amaydigan yashirin karies maxsus bo'yoq va kattalashtiruvchi optika bilan tozalanadi — qayta chirish oldi olinadi.",
      ru: "Скрытый кариес выявляется красителем-индикатором и удаляется под увеличением, исключая рецидив под пломбой.",
      en: "Disclosing dye pinpoints hidden decay and 2.5x/3.5x optical loupes ensure 100% clean, durable margins.",
    },
  },
  {
    id: "myclinic",
    num: "03",
    sticker: { icon: "camera", variant: "crest" },
    poster: ASSETS.posters.databaseRestoration,
    title: {
      uz: "MyClinic elektron bazasi va fotohisobot",
      ru: "Электронная база и фотопротокол MyClinic",
      en: "MyClinic Digital Photo Reporting",
    },
    desc: {
      uz: "Ko'riklar tarixi, davolash rejasi, rentgen tasvirlari va har bosqich fotohisoboti elektron kartada saqlanadi.",
      ru: "История осмотров, план лечения, снимки и все фотоэтапы надёжно сохраняются в вашей карте.",
      en: "Exams, treatment plans, digital X-rays, and stage photos are archived permanently for multi-year QC.",
    },
  },
  {
    id: "contract",
    num: "04",
    sticker: { icon: "clock", variant: "gold" },
    poster: ASSETS.posters.warrantyContract,
    title: {
      uz: "Rasmiy shartnoma va yuridik kafolat",
      ru: "Официальный договор и гарантия",
      en: "Formal Legal Warranty Contract",
    },
    desc: {
      uz: "Barcha xizmatlar «AKROM STOMA SERVIS» MChJ rasmiy shartnomasi asosida yuridik jihatdan kafolatlanadi.",
      ru: "Все услуги оформляются официальным договором, защищающим права пациента и врача.",
      en: "All procedures are backed by a formal legal contract defining care terms and warranty coverage.",
    },
  },
];

export const QualityProtocolFeatures = () => {
  const { t } = useLanguage();
  const [modalPoster, setModalPoster] = useState(null);
  const modalRef = useModalA11y(Boolean(modalPoster), () => setModalPoster(null));

  return (
    <section className="border-y border-amber-900/10 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="aura-pill-teal">
            {t({ uz: "Sifat nazorati", ru: "Стандарты качества", en: "Clinical Standard" })}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
            {t({
              uz: "Marketing emas —",
              ru: "Не маркетинг —",
              en: "Evidence-Based Care,",
            })}{" "}
            <span className="font-editorial text-[#2E6A68]">
              {t({
                uz: "hujjatlashtirilgan natija",
                ru: "доказательный протокол",
                en: "verified at every step",
              })}
            </span>
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            {t({
              uz: "Har bir muolaja standartlarimizni ko'rish uchun kartochkadagi katalog plakatini oching.",
              ru: "Откройте страницу каталога в любой карточке, чтобы увидеть реальный протокол лечения.",
              en: "Inspect the catalog protocol sheet inside any card to see our verified daily workflow.",
            })}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROTOCOLS.map((item) => (
            <div
              key={item.id}
              className="group aura-card flex flex-col justify-between bg-surface-warm p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-[#478D8B]">
                    {item.num}
                  </span>
                  <DentalSticker
                    icon={item.sticker.icon}
                    variant={item.sticker.variant}
                    size={48}
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-ink">
                  {t(item.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{t(item.desc)}</p>
              </div>

              <button
                type="button"
                onClick={() => setModalPoster(item)}
                className="mt-6 inline-flex items-center gap-2 border-t border-[#478D8B]/15 pt-4 text-xs font-semibold text-[#377270] transition-colors hover:text-brand-orangeDark"
              >
                <CameraIcon className="h-3.5 w-3.5 text-[#478D8B]" />
                <span>
                  {t({ uz: "Katalog sahifasini ochish", ru: "Открыть страницу каталога", en: "Inspect catalog page" })}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {modalPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(modalPoster.title)}
          onClick={() => setModalPoster(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-brand-ink">{t(modalPoster.title)}</h3>
              <button
                type="button"
                onClick={() => setModalPoster(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-900/15 bg-surface-warm text-brand-ink hover:bg-brand-cream"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <img
              src={modalPoster.poster}
              alt={t(modalPoster.title)}
              className="mx-auto max-h-[75vh] w-auto rounded-xl border border-amber-900/10 object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
