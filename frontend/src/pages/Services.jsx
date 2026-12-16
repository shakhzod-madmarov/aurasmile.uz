import { useId, useMemo, useState } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { InlineBookingSection } from "../components/InlineBookingSection";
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
  const heroHeadingId = useId();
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

      <section aria-labelledby={heroHeadingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <span className="aura-pill-teal">{t(UI_COPY.sections.servicesEyebrow)}</span>
          <h1 id={heroHeadingId} className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-5xl">
            {t(UI_COPY.sections.servicesTitle)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            {t(UI_COPY.sections.servicesSubtitle)}
          </p>

          <div
            role="tablist"
            aria-label={t(A11Y_LABELS.serviceCategories)}
            className="mt-8 flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                      : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby={gridHeadingId} className="bg-surface-warm py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {t(UI_COPY.sections.allServicesBtn)}
          </h2>
          <div role="tabpanel" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((svc, idx) => (
              <ServiceCard
                key={svc.slug}
                service={svc}
                index={idx}
                variant="detailed"
                bookingSource="services-grid"
              />
            ))}
          </div>
        </div>
      </section>

      <SymptomIndex />
      <InlineBookingSection />
    </>
  );
};
