import { VisitGuideLink } from "../components/VisitGuideLink";
import { useId, useRef } from "react";
import { Link } from "react-router-dom";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { DoctorsSection } from "../components/DoctorsSection";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { CloseIcon, MapPinIcon, PhoneIcon } from "../components/MedicalIcons";
import { PatientCareGuides } from "../components/PatientCareGuides";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { SymptomIndex } from "../components/SymptomIndex";
import { WhyAuraSmileSection } from "../components/WhyAuraSmileSection";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { CLINIC_FAQS } from "../constants/faq";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Home = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const meta = getSeoMeta("/", lang);
  const servicesHeadingId = useId();
  const dialogRef = useRef(null);
  const videoRef = useRef(null);

  const playTour = () => {
    dialogRef.current.showModal();
    videoRef.current.play().catch(() => {
      // Native controls remain available if the platform blocks playback.
    });
  };

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/",
    pageTitle: meta.title,
    pageDescription: meta.description,
    faqs: CLINIC_FAQS,
    includeHeroVideo: true,
    includeCatalog: true,
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="clinic-hero" aria-labelledby="clinic-heading">
        <div className="hero-photo">
          <img
            src="/aura_clinic_hero_poster.webp"
            alt={t({
              uz: "Aura Smile klinikasining Jizzaxdagi qabulxonasi",
              ru: "Регистратура клиники Aura Smile в Джизаке",
              en: "Reception at Aura Smile dental clinic in Jizzakh",
            })}
            width={848}
            height={464}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <button type="button" onClick={playTour} aria-haspopup="dialog"
            className="tour-play inline-flex min-h-12 items-center gap-3 rounded-full border border-white/50 px-4 text-sm font-bold">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M5 4a1 1 0 0 1 1.5-.86l14 8a1 1 0 0 1 0 1.72l-14 8A1 1 0 0 1 5 20Z" />
            </svg>
            {t(UI_COPY.hero.tour)}
            <span className="text-xs font-medium text-emerald-100">0:19</span>
          </button>
        </div>

        <div className="hero-inner mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="hero-copy">
            <Link to={localizePath("/aloqa", lang)}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-100 hover:underline">
              <MapPinIcon className="h-[18px] w-[18px] shrink-0 text-[#9df0cd]" />
              {t(CLINIC.addressParts.streetAddress)}
            </Link>
            <h1 id="clinic-heading" className="mt-3 font-display font-bold leading-[1.08] tracking-tight">
              {t(UI_COPY.hero.titlePart1)}{" "}
              <span className="font-editorial block text-[#9df0cd]">{t(UI_COPY.hero.titleHighlight)}</span>
            </h1>
            <p className="mt-6 max-w-lg text-[0.96rem] leading-relaxed text-emerald-50/90 sm:text-[1.0625rem]">
              {t(UI_COPY.hero.lead)}
            </p>
            <div className="hero-actions mt-7 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => openBooking({ source: "hero" })}
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#9df0cd] px-6 text-sm font-extrabold text-[#073d31] transition-colors hover:bg-[#cafbe4]">
                {t(UI_COPY.nav.bookBtn)}
                <span aria-hidden="true" className="text-lg">→</span>
              </button>
              <a href={CLINIC.phones[0].href}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/40 px-5 text-sm font-bold hover:bg-white/10">
                <PhoneIcon className="h-4 w-4 text-[#9df0cd]" />
                {CLINIC.phones[0].display}
              </a>
            </div>
          </div>
        </div>
        <dialog ref={dialogRef} onClose={() => videoRef.current.pause()}
          aria-label={t(UI_COPY.hero.tour)} className="m-auto w-[94vw] max-w-4xl rounded-xl bg-[#092f28] text-white backdrop:bg-black/80">
          <form method="dialog" className="flex items-center justify-between gap-3 px-4 py-1 font-bold">
            {t(UI_COPY.hero.tour)}
            <button className="grid h-11 w-11 place-items-center" aria-label={t(A11Y_LABELS.close)}>
              <CloseIcon />
            </button>
          </form>
          <video ref={videoRef} controls playsInline preload="none" src="/aura_clinic_hero.mp4"
            aria-label={t(UI_COPY.hero.tour)} className="aspect-video max-h-[75dvh] w-full bg-black" />
        </dialog>
      </section>

      <nav aria-label={t({ uz: "Tezkor havolalar", ru: "Быстрые ссылки", en: "Quick links" })}
        className="border-b border-[#c6e6d8] bg-[#e7f7ef]">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 px-3 py-2 sm:px-6 md:grid-cols-4 lg:px-8">
          {UI_COPY.hero.links.map(({ path, label }) => (
            <li key={path}>
              <Link to={localizePath(path, lang)}
                className="flex h-full min-h-14 items-center justify-between gap-2 rounded-lg px-2 text-[13px] font-bold text-[#084638] hover:bg-white/75 sm:px-4 sm:text-[15px]">
                {t(label)}
                <span aria-hidden="true" className="text-lg font-medium">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <WhyAuraSmileSection />

      <section aria-labelledby={servicesHeadingId} className="home-services aura-cv-section bg-surface-mist py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <h2 id={servicesHeadingId} className="section-title">
              {t(UI_COPY.sections.servicesTitle)}
            </h2>
            <Link to={localizePath("/xizmatlar", lang)} className="link-action">
              {t(UI_COPY.sections.allServicesBtn)}
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} bookingSource="home-card" />
            ))}
          </div>
        </div>
      </section>

      <SymptomIndex className="aura-cv-section" />
      <DoctorsSection compact className="aura-cv-section" />
      <VisitGuideLink />

      <div className="aura-cv-section">
        <ClinicTourShowcase />
      </div>
      <div className="aura-cv-section">
        <InlineBookingSection />
      </div>
      <div className="aura-cv-section">
        <PatientCareGuides />
      </div>
      <div className="aura-cv-section">
        <FaqAccordion />
      </div>
    </>
  );
};
