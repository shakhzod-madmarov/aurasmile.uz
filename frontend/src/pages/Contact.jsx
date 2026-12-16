import { useId } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { ClinicLocationMap } from "../components/ClinicLocationMap";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { TravelingPatientsSection } from "../components/TravelingPatientsSection";
import { ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Contact = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/aloqa", lang);
  const heroHeadingId = useId();

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/aloqa")), path: "/aloqa" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/aloqa",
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
        pathname="/aloqa"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section aria-labelledby={heroHeadingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <span className="aura-pill-teal">{t(CLINIC.hours.badge)}</span>
          <h1 id={heroHeadingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            {t({
              uz: "Aura Smile bilan",
              ru: "Свяжитесь с",
              en: "Connect with Aura Smile",
            })}{" "}
            <span className="font-highlight-teal">
              {t({
                uz: "24/7 bog'laning",
                ru: "Aura Smile 24/7",
                en: "anytime 24/7",
              })}
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ink-muted">
            {t({
              uz: "Tish og'risa yoki ko'rikka yozilmoqchi bo'lsangiz — qo'ng'iroq qiling, Telegramda yozing yoki saytdan qabulga yoziling. Kechasi ham javob beramiz.",
              ru: "Болит зуб или хотите на осмотр — позвоните, напишите в Telegram или запишитесь на сайте. Отвечаем и ночью.",
              en: "Toothache, or just due a check-up? Call, message us on Telegram or book on this site. We answer at night too.",
            })}
          </p>

          <h2 className="sr-only">
            {t({ uz: "Bog'lanish usullari", ru: "Способы связи", en: "Contact channels" })}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC.phones.map((phone) => (
              <article key={phone.raw}>
                <a href={phone.href} className="aura-card flex h-full flex-col justify-between p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#478D8B]/20 bg-[#F1F9F8] text-[#377270]">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  <div className="mt-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {t(phone.label)}
                    </h3>
                    <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                      {phone.display}
                    </div>
                  </div>
                </a>
              </article>
            ))}

            <article>
              <a
                href={CLINIC.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="aura-card flex h-full flex-col justify-between p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8BBFBD]/60 bg-brand-skySoft text-[#244E4D]">
                  <TelegramIcon className="h-4 w-4" />
                </span>
                <div className="mt-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Telegram</h3>
                  <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                    {CLINIC.social.telegramHandle}
                  </div>
                </div>
              </a>
            </article>

            <article>
              <a
                href={CLINIC.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="aura-card flex h-full flex-col justify-between p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-orange/25 bg-[#FFF8E6] text-brand-orangeDark">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <div className="mt-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Instagram</h3>
                  <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                    {CLINIC.social.instagramHandle}
                  </div>
                </div>
              </a>
            </article>
          </div>

          <address className="not-italic mt-6 space-y-2 rounded-2xl border border-[#478D8B]/20 bg-white p-5 text-sm font-semibold text-brand-ink shadow-sm">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-[#478D8B]" />
                <time dateTime="Mo-Su 00:00-24:00">{t(CLINIC.hours.schedule)}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-brand-orangeDark" />
                <span>{t(CLINIC.address)}</span>
              </span>
            </div>
            <p className="text-xs font-medium text-ink-muted">{t(CLINIC.landmarks)}</p>
          </address>
        </div>
      </section>

      <ClinicLocationMap />
      <TravelingPatientsSection />
      <InlineBookingSection />
    </>
  );
};
