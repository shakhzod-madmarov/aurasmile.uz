import { useId } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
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
  const headingId = useId();

  const breadcrumbs = [
    { name: t(UI_COPY.nav.links[0].label), path: "/" },
    { name: t(UI_COPY.nav.bookBtn), path: "/qabul" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/qabul",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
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

      <section aria-labelledby={headingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <span className="aura-pill-teal mb-3">
            {t({ uz: "Onlayn navbat • 24/7", ru: "Онлайн-запись • 24/7", en: "Online Booking • 24/7" })}
          </span>
          <h1 id={headingId} className="font-display text-3xl font-bold text-brand-ink sm:text-4xl">
            {t(UI_COPY.hero.ctaPrimary)}
          </h1>
        </div>
      </section>

      <InlineBookingSection />
      <SmileAssessmentWizard />
    </>
  );
};
