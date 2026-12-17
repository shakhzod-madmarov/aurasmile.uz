import { CertificatesSection } from "../components/CertificatesSection";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Doctors = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/shifokorlar", lang);

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/shifokorlar")), path: "/shifokorlar" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/shifokorlar",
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
        pathname="/shifokorlar"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Aura Smile shifokorlari", ru: "Врачи Aura Smile", en: "Aura Smile doctors" })}
        lead={t({
          uz: "Har bir shifokor o'z yo'nalishida ishlaydi. Kerakli shifokorni tanlab, to'g'ridan-to'g'ri unga yoziling.",
          ru: "Каждый врач работает в своём направлении. Выберите нужного и запишитесь прямо к нему.",
          en: "Each doctor works in their own field. Choose the one you need and book with them directly.",
        })}
      />

      <DoctorsSection hideTitle className="bg-white" />
      <CertificatesSection />
      <InlineBookingSection />
    </>
  );
};
