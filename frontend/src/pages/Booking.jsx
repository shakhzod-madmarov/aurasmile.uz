import { InlineBookingSection } from "../components/InlineBookingSection";
import { Seo } from "../components/Seo";
import { SmileAssessmentWizard } from "../components/SmileAssessmentWizard";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Booking = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/qabul", lang);

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/qabul",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs: [
      { name: t(UI_COPY.nav.links[0].label), path: "/" },
      { name: t(UI_COPY.nav.bookBtn), path: "/qabul" },
    ],
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/qabul"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="aura-mesh-bg py-12 border-b border-[#478D8B]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="aura-pill-teal mb-3">{t({ uz: "Onlayn navbat • 24/7", ru: "Онлайн-запись • 24/7", en: "Online Booking • 24/7" })}</span>
          <h1 className="font-display text-3xl font-bold text-brand-ink sm:text-4xl">
            {t(UI_COPY.hero.ctaPrimary)}
          </h1>
        </div>
      </section>

      <InlineBookingSection />
      <SmileAssessmentWizard />
    </>
  );
};
