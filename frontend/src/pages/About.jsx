import { useId } from "react";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { CLINIC_PHOTOS } from "../constants/clinicPhotos";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const About = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/biz-haqimizda", lang);
  const standardsHeadingId = useId();
  const equipmentHeadingId = useId();
  const team = CLINIC_PHOTOS.team;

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

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Aura Smile klinikasi haqida", ru: "О клинике Aura Smile", en: "About Aura Smile" })}
        lead={t({
          uz: "Jizzax shahri, Gavhar ko'chasi 85-uydagi stomatologiya klinikasi. Og'riqni vaqtincha bosmaymiz, uning sababini topib davolaymiz.",
          ru: "Стоматологическая клиника в Джизаке, улица Гавхар, 85. Мы не заглушаем боль на время, а находим причину и лечим её.",
          en: "A dental clinic at 85 Gavhar Street, Jizzakh. We don't just numb the pain. We find the cause and treat it.",
        })}
      />

      <section aria-labelledby={standardsHeadingId} className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <img
            src={team.src}
            srcSet={team.srcSet}
            sizes="(min-width: 1024px) 580px, 100vw"
            width={team.width}
            height={team.height}
            alt={t({
              uz: "Aura Smile Jizzax stomatologiya klinikasi shifokorlari",
              ru: "Врачи стоматологии Aura Smile в Джизаке",
              en: "The Aura Smile dental team in Jizzakh",
            })}
            decoding="async"
            className="w-full rounded-2xl object-cover"
          />
          <div>
            <h2 id={standardsHeadingId} className="section-title">
              {t({ uz: "Biz qanday ishlaymiz", ru: "Как мы работаем", en: "How we work" })}
            </h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-relaxed text-brand-ink marker:text-brand-teal">
              {(CLINIC.features[lang] || CLINIC.features.uz).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DoctorsSection compact />

      <section aria-labelledby={equipmentHeadingId} className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={equipmentHeadingId} className="section-title">
            {t({ uz: "Uskunalar va usullar", ru: "Оборудование и методы", en: "Equipment and methods" })}
          </h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC.technologies.map((tech) => (
              <div key={tech.name.en}>
                <dt className="font-display text-lg font-bold text-brand-ink">{t(tech.name)}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-ink-muted">{t(tech.detail)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="border-t border-brand-teal/15">
        <ClinicTourShowcase />
      </div>
      <InlineBookingSection />
    </>
  );
};
