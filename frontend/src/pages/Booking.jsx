import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { Seo } from "../components/Seo";
import { SymptomIndex } from "../components/SymptomIndex";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Booking = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/qabul", lang);

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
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

      <InlineBookingSection headingLevel="h1" breadcrumb={<BreadcrumbNav items={breadcrumbs} />} />
      <SymptomIndex />
    </>
  );
};
