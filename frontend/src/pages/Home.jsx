import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { DoctorsSection } from "../components/DoctorsSection";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PhoneIcon, VolumeMuteIcon, VolumeUpIcon } from "../components/MedicalIcons";
import { PatientCareGuides } from "../components/PatientCareGuides";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { SymptomIndex } from "../components/SymptomIndex";
import { WhyAuraSmileSection } from "../components/WhyAuraSmileSection";
import { CLINIC } from "../constants/clinic";
import { CLINIC_FAQS } from "../constants/faq";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

const SOUND_LABELS = {
  on: { uz: "Ovozni yoqish", ru: "Включить звук", en: "Turn sound on" },
  off: { uz: "Ovozni o'chirish", ru: "Выключить звук", en: "Turn sound off" },
};

export const Home = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const meta = getSeoMeta("/", lang);
  const bgVideoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const heroHeadingId = useId();
  const servicesHeadingId = useId();

  // Play the clinic video only while it is on screen, and never for people who prefer less motion.
  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = bgVideoRef.current;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) video.play().catch(() => {});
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

      <section aria-labelledby={heroHeadingId} className="bg-surface-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
          <div>
            <h1
              id={heroHeadingId}
              className="font-display text-[2rem] font-bold leading-[1.12] text-brand-ink sm:text-5xl xl:text-[3.25rem]"
            >
              {t(UI_COPY.hero.title)}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">{t(UI_COPY.hero.lead)}</p>
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <button type="button" onClick={() => openBooking({ source: "hero" })} className="btn-aura-primary text-base">
                {t(UI_COPY.nav.bookBtn)}
              </button>
              <a href={CLINIC.phones[0].href} className="btn-aura-secondary text-base">
                <PhoneIcon className="h-4 w-4" />
                <span>{CLINIC.phones[0].display}</span>
              </a>
            </div>
            <p className="mt-5 text-sm text-ink-muted">{t(CLINIC.address)}</p>
          </div>

          <figure className="relative m-0">
            <video
              ref={bgVideoRef}
              src="/aura_clinic_hero.mp4?v=1"
              poster="/aura_clinic_hero_poster.webp"
              width={848}
              height={464}
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="aspect-[4/3] w-full rounded-2xl bg-brand-aquaLight object-cover"
            />
            <button
              type="button"
              onClick={toggleSound}
              aria-label={t(isMuted ? SOUND_LABELS.on : SOUND_LABELS.off)}
              className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white text-brand-ink transition-colors hover:text-brand-tealDark"
            >
              {isMuted ? <VolumeMuteIcon className="h-5 w-5" /> : <VolumeUpIcon className="h-5 w-5" />}
            </button>
            <figcaption className="sr-only">
              {t({
                uz: "Aura Smile klinikasining qabulxonasi va davolash kabinetlari videosi",
                ru: "Видео ресепшена и лечебных кабинетов клиники Aura Smile",
                en: "Video of the Aura Smile reception and treatment rooms",
              })}
            </figcaption>
          </figure>
        </div>
      </section>

      <WhyAuraSmileSection />

      <section aria-labelledby={servicesHeadingId} className="bg-surface-mist py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <h2 id={servicesHeadingId} className="section-title">
              {t(UI_COPY.sections.servicesTitle)}
            </h2>
            <Link to={localizePath("/xizmatlar", lang)} className="link-action">
              {t(UI_COPY.sections.allServicesBtn)}
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} bookingSource="home-card" />
            ))}
          </div>
        </div>
      </section>

      <SymptomIndex />
      <DoctorsSection compact />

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
