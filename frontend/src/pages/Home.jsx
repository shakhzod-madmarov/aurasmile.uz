import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { ClinicalStandardsComparison } from "../components/ClinicalStandardsComparison";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { PhotoSealSticker } from "../components/DentalSticker";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { Interactive3DTilt } from "../components/Interactive3DTilt";
import { InteractiveTreatmentPlanner } from "../components/InteractiveTreatmentPlanner";
import { PhoneIcon, ServiceIcon, VolumeMuteIcon, VolumeUpIcon } from "../components/MedicalIcons";
import { PatientCareGuides } from "../components/PatientCareGuides";
import { QualityProtocolFeatures } from "../components/QualityProtocolFeatures";
import { Seo } from "../components/Seo";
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

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;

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
    breadcrumbs: [{ name: t(UI_COPY.nav.links[0].label), path: "/" }],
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
        className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#132929] pt-10 pb-16 text-white sm:min-h-[82vh] sm:pt-14 sm:pb-20 lg:min-h-[84vh] lg:py-20"
      >
        {/* Ambient Coastal Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-[#478D8B]/20 blur-3xl"
        />

        {/* Right-Anchored Full-Height Clinic Video Showcase */}
        <figure className="pointer-events-none absolute inset-y-0 right-0 z-0 m-0 h-full w-full select-none overflow-hidden md:w-[70%] lg:w-[62%] xl:w-[58%]">
          <video
            ref={bgVideoRef}
            src="/aura_clinic_hero.mp4?v=1"
            poster="/aura_clinic_hero_poster.webp"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-50 sm:opacity-65 md:opacity-90 lg:opacity-95"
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
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#8BBFBD]/35 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFEE91] backdrop-blur-md">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t(UI_COPY.hero.pill)}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.6rem]">
              {t(UI_COPY.hero.titlePart1)}{" "}
              <span className="font-editorial text-[#ABE0F0]">
                {t(UI_COPY.hero.titleHighlight)}
              </span>{" "}
              <span className="mt-2.5 block text-xl font-semibold tracking-normal text-[#FFEE91] sm:text-2xl">
                {t(UI_COPY.hero.titlePart2)}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-[1.05rem]">
              {t(CLINIC.subTagline)}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openBooking({ source: "hero" })}
                className="btn-aura-primary px-8 py-4 shadow-[0_14px_34px_-10px_rgba(226,133,46,0.65)]"
              >
                <span>{t(UI_COPY.hero.ctaPrimary)}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href={CLINIC.phones[0].href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-[#ABE0F0]/60 hover:bg-white/20"
              >
                <PhoneIcon className="h-4 w-4 text-[#F5C857]" />
                <span>{CLINIC.phones[0].display}</span>
              </a>
            </div>

            {/* 3 Frosted Glass Hero Metrics */}
            <div className="grid max-w-xl grid-cols-3 gap-2.5 pt-2 sm:gap-4">
              {heroStats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-md sm:px-4 sm:py-3.5"
                >
                  <span className={`block font-serif text-2xl font-bold leading-none sm:text-3xl ${st.accent}`}>
                    {st.value}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-semibold text-white/80 sm:text-xs">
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
          className={`group absolute bottom-4 right-4 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-bold shadow-xl backdrop-blur-md transition-all duration-300 sm:bottom-6 sm:right-6 ${
            isMuted
              ? "border-white/25 bg-[#132929]/75 text-white hover:border-[#ABE0F0]/60 hover:bg-[#132929]/95"
              : "border-[#ABE0F0]/70 bg-[#478D8B] text-white shadow-[0_0_24px_rgba(171,224,240,0.45)]"
          }`}
        >
          {isMuted && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full border border-[#F5C857]/40 animate-ping"
            />
          )}
          {isMuted ? (
            <VolumeMuteIcon className="h-4 w-4 text-[#FFEE91]" />
          ) : (
            <VolumeUpIcon className="h-4 w-4 text-white" />
          )}
          <span>{isMuted ? soundCopy.shortMuted : soundCopy.shortOn}</span>
        </button>
      </section>

      <TrustStickers />

      {/* 8 Specialties Editorial Grid with Die-Cut Stickers & Medical Icons */}
      <section className="bg-surface-warm py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#478D8B]/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="aura-pill-teal">{t(UI_COPY.sections.servicesEyebrow)}</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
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
              <Interactive3DTilt key={svc.slug}>
                <article className="group aura-card flex h-full flex-col overflow-hidden">
                  <Link
                    to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                    className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#EEF9F9] via-white to-[#FFF8D8]/60 p-1.5 pb-0"
                  >
                    <img
                      src={ASSETS.treatments[svc.imageKey]}
                      alt={t(svc.title)}
                      loading="lazy"
                      className="aura-photo-img h-full w-full rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute left-3 top-3 z-10">
                      <PhotoSealSticker
                        title={svc.stickerLabel || t(svc.badge)}
                        sub={`0${idx + 1} • PROTOCOL`}
                        tone={idx % 2 === 0 ? "teal" : "gold"}
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8BBFBD]/40 bg-[#EEF9F9] text-[#377270]">
                          <ServiceIcon name={svc.iconName} className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-[17px] font-bold leading-snug text-brand-ink">
                          <Link
                            to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                            className="transition-colors hover:text-[#377270]"
                          >
                            {t(svc.title)}
                          </Link>
                        </h3>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                        {t(svc.shortDesc)}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#478D8B]/10 pt-4">
                      <Link
                        to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                        className="text-xs font-bold text-[#377270] transition-colors hover:text-brand-orangeDark"
                      >
                        {t(UI_COPY.sections.detailsBtn)} →
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking({ serviceId: svc.bookingId, source: "home-card" })}
                        className="rounded-full border border-brand-orange/25 bg-brand-cream/40 px-3.5 py-1 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-orangeDark hover:bg-brand-orangeDark hover:text-white"
                      >
                        {t(UI_COPY.nav.bookBtn)}
                      </button>
                    </div>
                  </div>
                </article>
              </Interactive3DTilt>
            ))}
          </div>
        </div>
      </section>

      <QualityProtocolFeatures />
      <ClinicalStandardsComparison />
      <InteractiveTreatmentPlanner />
      <ClinicTourShowcase />
      <SmileAssessmentWizard />
      <InlineBookingSection />
      <PatientCareGuides />
      <FaqAccordion />
    </>
  );
};
