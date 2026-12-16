import { useId } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { CertificatesSection } from "../components/CertificatesSection";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { Seo } from "../components/Seo";
import { DOCTORS } from "../constants/doctors";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Doctors = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/shifokorlar", lang);
  const headingId = useId();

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

  const seniorCount = DOCTORS.filter((d) => (d.experienceYears || 0) >= 8).length;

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

      <section aria-labelledby={headingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <span className="aura-pill-teal">
            {t({ uz: `${DOCTORS.length} nafar shifokor`, ru: `${DOCTORS.length} врачей`, en: `${DOCTORS.length} doctors` })}
          </span>
          <h1 id={headingId} className="mt-4 max-w-3xl font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            {t({ uz: "Aura Smile", ru: "Стоматологи", en: "The dentists of" })}{" "}
            <span className="font-editorial text-[#2E6A68]">
              {t({ uz: "shifokorlari", ru: "Aura Smile", en: "Aura Smile" })}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {t({
              uz: `Ortodontiya, implantologiya, davolash va gigiyena — har bir yo'nalishni o'z mutaxassisi olib boradi. Jamoamizdagi ${seniorCount} nafar shifokor Toshkentda 8 yildan ortiq ishlagan.`,
              ru: `Ортодонтия, имплантология, лечение и гигиена — каждое направление ведёт свой специалист. ${seniorCount} врача нашей команды более 8 лет работали в Ташкенте.`,
              en: `Orthodontics, implants, treatment and hygiene — each field is led by its own specialist. ${seniorCount} of our doctors have 8+ years of experience, including practice in Tashkent.`,
            })}
          </p>
        </div>
      </section>

      <DoctorsSection className="bg-white" />
      <CertificatesSection />
      <InlineBookingSection />
    </>
  );
};
