import { CertificatesSection } from "../components/CertificatesSection";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { CLINIC } from "../constants/clinic";
import { DOCTORS } from "../constants/doctors";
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
    itemList: DOCTORS.map((doc) => ({ id: `${CLINIC.siteUrl}/shifokorlar/#${doc.id}` })),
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
        title={t({ uz: "Jizzaxdagi Aura Smile tish shifokorlari", ru: "Стоматологи Aura Smile в Джизаке", en: "Aura Smile dentists in Jizzakh" })}
        lead={t({
          uz: "Har bir shifokor o'z yo'nalishida ishlaydi. Qabulga yozilsangiz, muammoingizga mos shifokorni klinika belgilaydi.",
          ru: "Каждый врач работает в своём направлении. Когда вы записываетесь, клиника сама подбирает врача под вашу проблему.",
          en: "Each doctor works in their own field. When you book, the clinic matches you with the right doctor for your problem.",
        })}
      />

      <DoctorsSection hideTitle className="bg-white" />
      <CertificatesSection />
      <InlineBookingSection />
    </>
  );
};
