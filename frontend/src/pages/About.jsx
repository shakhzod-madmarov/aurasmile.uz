import { useId } from "react";
import { ASSETS } from "../assets/assets";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { ShieldCheckIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { WhyAuraSmileSection } from "../components/WhyAuraSmileSection";
import { CATALOG_POSTER_BY_KEY } from "../constants/catalogPosters";
import { CLINIC } from "../constants/clinic";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const About = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/biz-haqimizda", lang);
  const heroHeadingId = useId();
  const stackHeadingId = useId();

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/biz-haqimizda")), path: "/biz-haqimizda" },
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
                  uz: "Aura Smile — Jizzax shahri, Gavhar ko'chasi 85-uydagi stomatologiya klinikasi. Biz og'riqni vaqtincha bosish emas, uning sababini topib, uzoq muddatga davolashni maqsad qilganmiz. Shuning uchun avval rentgen va ko'rik, keyin aniq reja va narx, so'ng shartnoma asosida davolash.",
                  ru: "Aura Smile — стоматология в Джизаке на улице Гавхар, 85. Наша цель — не заглушить боль, а найти её причину и вылечить надолго. Поэтому сначала снимок и осмотр, затем понятный план и цена, и только потом лечение по договору.",
                  en: "Aura Smile is a dental clinic at 85 Gavhar Street, Jizzakh. Our goal is not to mask pain but to find its cause and fix it for the long term. So first an X-ray and exam, then a clear plan and price, and only then treatment under a contract.",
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

      <WhyAuraSmileSection />

      <DoctorsSection showAllLink />

      <section aria-labelledby={stackHeadingId} className="border-t border-[#478D8B]/15 bg-surface-warm py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="aura-pill-teal">
              {t({ uz: "Uskunalar", ru: "Оборудование", en: "Equipment" })}
            </span>
            <h2 id={stackHeadingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({
                uz: "Bu uskunalar",
                ru: "Что это оборудование",
                en: "What this equipment",
              })}{" "}
              <span className="font-highlight-teal">
                {t({
                  uz: "siz uchun nimani anglatadi",
                  ru: "даёт лично вам",
                  en: "means for you",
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

        </div>
      </section>

      <ClinicTourShowcase />
      <InlineBookingSection />
    </>
  );
};
