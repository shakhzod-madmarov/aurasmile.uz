import { useId, useMemo, useState } from "react";
import { FilterPills } from "../components/FilterPills";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { SymptomIndex } from "../components/SymptomIndex";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICE_CATEGORIES, SERVICES } from "../constants/services";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Services = () => {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState("all");
  const gridHeadingId = useId();

  const meta = getSeoMeta("/xizmatlar", lang);
  const filtered = useMemo(
    () => (category === "all" ? SERVICES : SERVICES.filter((s) => s.category === category)),
    [category],
  );

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/xizmatlar")), path: "/xizmatlar" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/xizmatlar",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
    includeCatalog: true,
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/xizmatlar"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t(UI_COPY.sections.servicesTitle)}
        lead={t(UI_COPY.sections.servicesSubtitle)}
      />

      <section aria-labelledby={gridHeadingId} className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {t(UI_COPY.sections.allServicesBtn)}
          </h2>
          <FilterPills
            label={t(A11Y_LABELS.serviceCategories)}
            options={SERVICE_CATEGORIES.map((cat) => ({ id: cat.id, label: t(cat.label) }))}
            value={category}
            onChange={setCategory}
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} bookingSource="services-grid" />
            ))}
          </div>
        </div>
      </section>

      <SymptomIndex className="border-t border-brand-teal/15 bg-white" />
      <InlineBookingSection />
    </>
  );
};
