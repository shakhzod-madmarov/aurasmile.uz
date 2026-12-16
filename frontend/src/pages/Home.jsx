import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ClinicalStandardsComparison } from "../components/ClinicalStandardsComparison";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { InteractiveTreatmentPlanner } from "../components/InteractiveTreatmentPlanner";
import { PhoneIcon, VolumeMuteIcon, VolumeUpIcon } from "../components/MedicalIcons";
import { PatientCareGuides } from "../components/PatientCareGuides";
import { QualityProtocolFeatures } from "../components/QualityProtocolFeatures";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { SmileAssessmentWizard } from "../components/SmileAssessmentWizard";
import { TrustStickers } from "../components/TrustStickers";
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
  uz: { unmute: "Ovozni yoqish", mute: "Ovozni o'chirish", shortMuted: "Ovoz", shortOn: "Ovoz yoniq" },
  ru: { unmute: "Включить звук", mute: "Выключить звук", shortMuted: "Звук", shortOn: "Звук вкл." },
  en: { unmute: "Unmute video", mute: "Mute video", shortMuted: "Sound", shortOn: "Sound on" },
};

export const Home = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const meta = getSeoMeta("/", lang);
  const bgVideoRef = useRef(null);
  const heroSectionRef = useRef(null);
  const isHeaderInViewRef = useRef(true);
  const userExplicitlyMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const servicesHeadingId = useId();

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return undefined;

    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      video.pause();
      return undefined;
    }

    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});

    const heroEl = heroSectionRef.current;
    let observer = null;
    if (heroEl && typeof window !== "undefined" && typeof window.IntersectionObserver === "function") {
      observer = new window.IntersectionObserver(
        ([entry]) => {
          isHeaderInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting && !document.hidden) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(heroEl);
    }

    const handleVisibilityChange = () => {
      if (document.hidden || !isHeaderInViewRef.current) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const syncVideoMuteState = (nextMuted) => {
    const video = bgVideoRef.current;
    if (!video) return;
    video.muted = nextMuted;
    userExplicitlyMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      video.play().catch(() => {});
    }
  };

  const handleHeroClick = (e) => {
    if (e.target.closest("a, button")) return;
    if (isMuted && !userExplicitlyMutedRef.current) {
      syncVideoMuteState(false);
    }
  };

  const handleToggleSound = (e) => {
    e.stopPropagation();
    syncVideoMuteState(!isMuted);
  };

  const soundCopy = SOUND_LABELS[lang] || SOUND_LABELS.uz;

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/",
    pageTitle: meta.title,
    pageDescription: meta.description,
    faqs: CLINIC_FAQS,
    includeHeroVideo: true,
    includeCatalog: true,
  });

  const heroStats = {
    uz: [
      { value: "24/7", label: "Tunu-kun qabul", accent: "text-[#ABE0F0]" },
      { value: "3.5×", label: "Binokulyar lupa", accent: "text-[#F5C857]" },
      { value: "100%", label: "Shartnoma kafolati", accent: "text-white" },
    ],
    ru: [
      { value: "24/7", label: "Круглосуточно", accent: "text-[#ABE0F0]" },
      { value: "3.5×", label: "Оптика 2.5–3.5×", accent: "text-[#F5C857]" },
      { value: "100%", label: "Договор гарантии", accent: "text-white" },
    ],
    en: [
      { value: "24/7", label: "Round-the-Clock", accent: "text-[#ABE0F0]" },
      { value: "3.5×", label: "Optical Loupes", accent: "text-[#F5C857]" },
      { value: "100%", label: "Written Warranty", accent: "text-white" },
    ],
  }[lang];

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

      {/* Fullscreen Video Header Background Hero (Deep Coastal Teal + Real Clinic Tour Reel) */}
      <section
        ref={heroSectionRef}
        onClick={handleHeroClick}
        className="relative flex min-h-[520px] items-center overflow-hidden bg-[#132929] pt-8 pb-16 text-white sm:min-h-[580px] sm:pt-12 sm:pb-20 lg:min-h-[min(82vh,740px)] lg:py-16 xl:py-20"
      >
        {/* Right-Anchored Full-Height Clinic Video Showcase (Instant LCP Poster + Non-Blocking Video) */}
        <figure className="pointer-events-none absolute inset-y-0 right-0 z-0 m-0 h-full w-full select-none overflow-hidden md:w-[70%] lg:w-[62%] xl:w-[58%]">
          <img
            src="/aura_clinic_hero_poster.webp"
            alt=""
            aria-hidden="true"
            width={848}
            height={464}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center opacity-50 sm:opacity-65 md:opacity-90 lg:opacity-95"
          />
          <video
            ref={bgVideoRef}
            src="/aura_clinic_hero.mp4?v=1"
            poster="/aura_clinic_hero_poster.webp"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            aria-hidden="true"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
              videoReady ? "opacity-50 sm:opacity-65 md:opacity-90 lg:opacity-95" : "opacity-0"
            }`}
          />

          {/* Mobile Dark Teal Legibility Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#132929]/85 via-[#132929]/55 to-[#132929]/90 md:hidden"
          />

          {/* Desktop Left-to-Right Directional Scrim Blending Into Coastal Teal Canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#132929] via-[#132929]/75 via-[28%] to-transparent md:block"
          />

          {/* Top & Bottom Soft Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132929]/80 via-transparent to-[#132929]/45"
          />

          <figcaption className="sr-only">
            {t({
              uz: "Aura Smile stomatologiya klinikasining qabulxona va shisha davolash xonalari video ekskursiyasi",
              ru: "Видеообзор ресепшена и стеклянных лечебных кабинетов стоматологической клиники Aura Smile",
              en: "Video tour of Aura Smile dental clinic reception and glass treatment suites in Jizzakh",
            })}
          </figcaption>
        </figure>

        {/* Left Editorial Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#8BBFBD]/35 bg-[#163433]/90 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFEE91] sm:px-4 sm:text-[11px] sm:tracking-[0.14em] md:bg-white/10 md:backdrop-blur-md">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">{t(UI_COPY.hero.pill)}</span>
            </div>

            <h1 className="font-display text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm min-[380px]:text-[2.2rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.6rem]">
              {t(UI_COPY.hero.titlePart1)}{" "}
              <span className="font-editorial text-[#ABE0F0]">
                {t(UI_COPY.hero.titleHighlight)}
              </span>{" "}
              <span className="mt-2 block text-base font-semibold tracking-normal text-[#FFEE91] min-[380px]:text-lg sm:mt-2.5 sm:text-2xl">
                {t(UI_COPY.hero.titlePart2)}
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-[1.05rem]">
              {t(CLINIC.subTagline)}
            </p>

            <div className="flex flex-col flex-wrap items-stretch gap-3 pt-1 min-[420px]:flex-row min-[420px]:items-center">
              <button
                type="button"
                onClick={() => openBooking({ source: "hero" })}
                className="btn-aura-primary justify-center px-6 py-3.5 shadow-[0_14px_34px_-10px_rgba(226,133,46,0.65)] sm:px-8 sm:py-4"
              >
                <span>{t(UI_COPY.hero.ctaPrimary)}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href={CLINIC.phones[0].href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#163433]/90 px-5 py-3.5 text-sm font-bold text-white transition-all hover:border-[#ABE0F0]/60 hover:bg-white/20 sm:py-4 md:bg-white/10 md:backdrop-blur-md"
              >
                <PhoneIcon className="h-4 w-4 text-[#F5C857]" />
                <span>{CLINIC.phones[0].display}</span>
              </a>
            </div>

            {/* 3 Adaptive Metric Cards (GPU-light on mobile, frosted glass on desktop) */}
            <div className="grid max-w-xl grid-cols-3 gap-2 pt-2 sm:gap-4">
              {heroStats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-white/15 bg-[#153130]/90 px-2.5 py-2.5 sm:px-4 sm:py-3.5 md:bg-white/10 md:backdrop-blur-md"
                >
                  <span className={`block font-serif text-xl font-bold leading-none min-[380px]:text-2xl sm:text-3xl ${st.accent}`}>
                    {st.value}
                  </span>
                  <span className="mt-1.5 block text-[10px] font-semibold leading-tight text-white/80 min-[380px]:text-[11px] sm:text-xs">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-Right Floating Video Sound Toggle Button */}
        <button
          id="header-sound-btn"
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? soundCopy.unmute : soundCopy.mute}
          title={isMuted ? soundCopy.unmute : soundCopy.mute}
          aria-pressed={!isMuted}
          className={`group absolute bottom-3.5 right-3.5 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold shadow-xl transition-all duration-300 sm:bottom-6 sm:right-6 sm:py-2.5 md:backdrop-blur-md ${
            isMuted
              ? "border-white/25 bg-[#132929]/85 text-white hover:border-[#ABE0F0]/60 hover:bg-[#132929]/95"
              : "border-[#ABE0F0]/70 bg-[#478D8B] text-white shadow-[0_0_24px_rgba(171,224,240,0.45)]"
          }`}
        >
          {isMuted ? (
            <VolumeMuteIcon className="h-4 w-4 text-[#FFEE91]" />
          ) : (
            <VolumeUpIcon className="h-4 w-4 text-white" />
          )}
          <span>{isMuted ? soundCopy.shortMuted : soundCopy.shortOn}</span>
        </button>
      </section>

      <TrustStickers />

      {/* 8 Specialties Editorial Grid */}
      <section aria-labelledby={servicesHeadingId} className="bg-surface-warm py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#478D8B]/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="aura-pill-teal">{t(UI_COPY.sections.servicesEyebrow)}</span>
              <h2 id={servicesHeadingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
                {t(UI_COPY.sections.servicesTitle)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {t(UI_COPY.sections.servicesSubtitle)}
              </p>
            </div>
            <Link to={localizePath("/xizmatlar", lang)} className="btn-aura-gold self-start">
              {t(UI_COPY.sections.allServicesBtn)} →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc, idx) => (
              <ServiceCard
                key={svc.slug}
                service={svc}
                index={idx}
                variant="compact"
                bookingSource="home-card"
              />
            ))}
          </div>
        </div>
      </section>

      <div className="aura-cv-section">
        <QualityProtocolFeatures />
      </div>
      <div className="aura-cv-section">
        <ClinicalStandardsComparison />
      </div>
      <div className="aura-cv-section">
        <InteractiveTreatmentPlanner />
      </div>
      <div className="aura-cv-section">
        <ClinicTourShowcase />
      </div>
      <div className="aura-cv-section">
        <SmileAssessmentWizard />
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
