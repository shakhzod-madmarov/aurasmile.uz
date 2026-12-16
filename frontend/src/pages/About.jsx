import { useId } from "react";
import { ASSETS } from "../assets/assets";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { ShieldCheckIcon } from "../components/MedicalIcons";
import { QualityProtocolFeatures } from "../components/QualityProtocolFeatures";
import { Seo } from "../components/Seo";
import { CATALOG_POSTER_BY_KEY } from "../constants/catalogPosters";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const About = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/biz-haqimizda", lang);
  const heroHeadingId = useId();
  const stackHeadingId = useId();

  const breadcrumbs = [
    { name: t(UI_COPY.nav.links[0].label), path: "/" },
    { name: t(UI_COPY.nav.links[2].label), path: "/biz-haqimizda" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/biz-haqimizda",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const missionPosterTitle = t(CATALOG_POSTER_BY_KEY.mission.title);

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/biz-haqimizda"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section aria-labelledby={heroHeadingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <span className="aura-pill-teal">{t(CLINIC.hours.badge)}</span>
              <h1 id={heroHeadingId} className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
                {t({
                  uz: "Ustuvor maqsadimiz:",
                  ru: "Наш главный приоритет:",
                  en: "Our Commitment:",
                })}{" "}
                <span className="font-highlight">
                  {t({
                    uz: "aniq tashxis va asoratsiz davolash",
                    ru: "точный диагноз и забота",
                    en: "accuracy and complication-free care",
                  })}
                </span>
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {t({
                  uz: "Ko'pchilik tish og'rig'ini og'riq qoldiruvchi vositalar bilan vaqtincha bosib yuradi va kasallik yashirin asoratga aylanadi. Aura Smile klinikasida marketing emas, balki aniq tashxis, binokulyar kattalashtirish va raqamli elektron nazorat birinchi o'rinda turadi.",
                  ru: "Многие временно снимают боль таблетками, пока заболевание переходит в скрытые осложнения. В Aura Smile мы опираемся не на рекламу, а на доказательный диагноз, оптику 2.5x–3.5x и цифровой фотоконтроль.",
                  en: "Masking early dental pain with painkillers turns small problems into complex emergencies. At Aura Smile, every specialist commits to evidence-based diagnosis, high magnification, and formal contract accountability.",
                })}
              </p>

              <ul className="space-y-3 pt-2">
                {(CLINIC.features[lang] || CLINIC.features.uz).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink">
                    <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#478D8B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <figure className="aura-photo-frame m-0 bg-white">
                <img
                  src={ASSETS.posters.mission}
                  alt={missionPosterTitle}
                  decoding="async"
                  className="mx-auto max-h-[520px] max-w-full w-auto rounded-xl object-contain"
                />
                <figcaption className="sr-only">{missionPosterTitle}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <QualityProtocolFeatures />

      <section aria-labelledby={stackHeadingId} className="border-t border-[#478D8B]/15 bg-surface-warm py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="aura-pill-teal">
              {t({ uz: "Katalog texnologiyalari", ru: "Технологии каталога", en: "Diagnostic Stack" })}
            </span>
            <h2 id={stackHeadingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({
                uz: "Aniq natija beradigan",
                ru: "Оборудование для",
                en: "Clinical Systems",
              })}{" "}
              <span className="font-highlight-teal">
                {t({
                  uz: "klinik uskunalar",
                  ru: "точной стоматологии",
                  en: "Inside Every Visit",
                })}
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC.technologies.map((tech) => (
              <article
                key={tech.badge}
                className="aura-card flex flex-col justify-between bg-white p-6"
              >
                <div>
                  <span className="aura-pill-teal">{tech.badge}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-ink">
                    {t(tech.name)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(tech.detail)}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="mt-10 rounded-3xl border border-[#478D8B]/25 bg-gradient-to-r from-[#142D2C] to-[#1D3B3A] p-6 text-white shadow-card sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-block rounded-full border border-[#8BBFBD]/40 bg-[#8BBFBD]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#CBE2E1]">
                  {CLINIC.legalEntity} • {CLINIC.social.orthodontistHandle}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#FFEE91] sm:text-2xl">
                  {t({
                    uz: "Toshkentda ishlagan mutaxassislar va sifat nazorati orqali ishonchli xizmat",
                    ru: "Опытные врачи с практикой в Ташкенте и контроль качества",
                    en: "Tashkent-Trained Specialists & Quality-Controlled Care",
                  })}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E2EFEF]/85">
                  {t({
                    uz: "Jizzaxdagi klinikamizga Toshkentda amaliyot o'tagan tajribali shifokorlar jalb etilgan. Har bir muolaja (terapiya, Dr. Abrorbek Usarov ortodontiya protokoli, implantologiya, ortopediya, gigiyena) ko'p bosqichli sifat nazoratidan o'tadi va «AURA SMILE» MChJ shartnomasi bilan kafolatlanadi.",
                    ru: "В нашей клинике принимают врачи, работавшие в ведущих клиниках Ташкента. Каждое направление проходит строгий контроль качества и закрепляется официальным договором «AURA SMILE» MChJ.",
                    en: "Our clinic brings Tashkent-experienced specialists to Jizzakh. Every specialty—from endodontics and Dr. Abrorbek Usarov's orthodontic protocol to implantology and hygiene—passes strict quality checks under formal «AURA SMILE» MChJ warranty protection.",
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={CLINIC.social.orthodontistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aura-gold px-5 py-3 text-xs"
                >
                  {CLINIC.social.orthodontistHandle} →
                </a>
                <a
                  href={CLINIC.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aura-primary px-5 py-3 text-xs"
                >
                  {CLINIC.social.instagramHandle}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ClinicTourShowcase />
      <InlineBookingSection />
    </>
  );
};
