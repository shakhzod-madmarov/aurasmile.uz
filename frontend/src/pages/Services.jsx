import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FilterPills } from "../components/FilterPills";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { SymptomIndex } from "../components/SymptomIndex";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICE_CATEGORIES, SERVICES } from "../constants/services";
import { useLanguage } from "../context/LanguageContext";
import { localizePath, toCanonicalUrl } from "../utils/language";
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
    itemList: SERVICES.map((service) => ({
      name: t(service.title),
      url: toCanonicalUrl(CLINIC.siteUrl, `/xizmatlar/${service.slug}`, lang),
    })),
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
        title={t({ uz: "Jizzaxda stomatologiya xizmatlari", ru: "Услуги стоматологии в Джизаке", en: "Dental treatments in Jizzakh" })}
        lead={t(UI_COPY.sections.servicesSubtitle)}
      >
        <Link to={localizePath("/xizmatlar#narxlar", lang)} className="link-action mt-2">
          {t({ uz: "Tish davolash narxlari qanday belgilanadi?", ru: "Как узнать стоимость лечения?", en: "How much will treatment cost?" })}
        </Link>
      </PageHeader>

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

      <section id="narxlar" aria-labelledby="pricing-heading" className="scroll-mt-20 bg-surface-mist py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="pricing-heading" className="section-title">
            {t({ uz: "Tish davolash narxlari", ru: "Цены на лечение зубов", en: "Dental treatment costs" })}
          </h2>
          <p className="section-lead">
            {t({
              uz: "Narx tishning holati va kerakli muolajalarga bog‘liq. Ko‘rikdan so‘ng shifokor davolash rejasini tushuntiradi. Davolash boshlanishidan oldin siz bilan kelishilgan narx shartnomaga yoziladi.",
              ru: "Стоимость зависит от состояния зуба и необходимых процедур. После осмотра врач объяснит план лечения. Согласованную с вами сумму внесём в договор до начала лечения.",
              en: "The cost depends on the condition of your teeth and the procedures you need. After your exam, the dentist will explain the plan. You’ll agree on a written price before treatment begins.",
            })}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <Link className="link-action" to={localizePath("/qabul", lang)}>{t(UI_COPY.nav.bookBtn)}</Link>
            <a className="link-action" href={CLINIC.phones[0].href}>{CLINIC.phones[0].display}</a>
          </div>
        </div>
      </section>

      <SymptomIndex className="border-t border-brand-teal/15 bg-white" />
      <InlineBookingSection />
    </>
  );
};
