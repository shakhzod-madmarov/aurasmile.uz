import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { CloseIcon, ServiceIcon, ShieldCheckIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { getServiceBySlug, SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { useModalA11y } from "../hooks/useModalA11y";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";
import { NotFound } from "./NotFound";

export const ServiceDetail = () => {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [zoomPoster, setZoomPoster] = useState(null);
  const modalRef = useModalA11y(Boolean(zoomPoster), () => setZoomPoster(null));

  const service = getServiceBySlug(slug);
  if (!service) return <NotFound />;

  const pathname = `/xizmatlar/${service.slug}`;
  const meta = getSeoMeta(pathname, lang);

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname,
    pageTitle: meta.title,
    pageDescription: meta.description,
    service,
    faqs: service.faqs || [],
    breadcrumbs: [
      { name: t(UI_COPY.nav.links[0].label), path: "/" },
      { name: t(UI_COPY.nav.links[1].label), path: "/xizmatlar" },
      { name: t(service.title), path: pathname },
    ],
  });

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname={pathname}
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="aura-mesh-bg py-14 sm:py-20 border-b border-[#478D8B]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-muted"
          >
            <Link to={localizePath("/", lang)} className="hover:text-[#377270]">
              {t(UI_COPY.nav.links[0].label)}
            </Link>
            <span>/</span>
            <Link to={localizePath("/xizmatlar", lang)} className="hover:text-[#377270]">
              {t(UI_COPY.nav.links[1].label)}
            </Link>
            <span>/</span>
            <span className="text-[#244E4D]">{t(service.title)}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <span className="aura-pill-teal">
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                <span>{t(service.badge)}</span>
              </span>

              <h1 className="font-display text-3xl font-bold text-brand-ink sm:text-5xl">
                {t(service.title)}
              </h1>

              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">{t(service.overview)}</p>

              <div className="grid gap-3 pt-1 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#478D8B]/15 bg-white p-4 text-xs shadow-sm">
                  <div className="font-bold uppercase tracking-wider text-ink-muted">
                    {t({ uz: "Davomiyligi", ru: "Длительность", en: "Duration" })}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-brand-ink">
                    {t(service.duration)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#478D8B]/15 bg-white p-4 text-xs shadow-sm">
                  <div className="font-bold uppercase tracking-wider text-ink-muted">
                    {t({ uz: "Qulaylik", ru: "Комфорт", en: "Comfort" })}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-brand-ink">
                    {t(service.anesthesia)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#478D8B]/20 bg-[#F2FAFA] p-4 text-xs shadow-sm">
                  <div className="font-bold uppercase tracking-wider text-[#377270]">
                    {t({ uz: "Kafolat", ru: "Гарантия", en: "Warranty" })}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#244E4D]">
                    {t(service.warrantyNote)}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openBooking({ serviceId: service.bookingId, source: "service-detail" })}
                  className="btn-aura-primary px-8 py-4"
                >
                  {t(UI_COPY.sections.bookServiceBtn)}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aura-photo-frame bg-white">
                <img
                  src={ASSETS.treatments[service.imageKey]}
                  alt={t(service.title)}
                  className="aura-photo-img aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">
                {t({
                  uz: "Aura Smile klinik davolash bosqichlari",
                  ru: "Клинический протокол в Aura Smile",
                  en: "Step-by-Step Clinical Protocol",
                })}
              </h2>
              <div className="space-y-4">
                {service.protocols.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#478D8B]/15 bg-gradient-to-br from-[#F7FBFB] to-white p-5 shadow-xs"
                  >
                    <h3 className="font-display text-base font-bold text-[#244E4D]">
                      {t(step.title)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t(step.desc)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#8BBFBD]/55 bg-[#EEF9F9]/75 p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-brand-ink">
                  {t({
                    uz: "Qaysi holatlarda tavsiya etiladi?",
                    ru: "Показания к процедуре",
                    en: "Who Benefits Most",
                  })}
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.indications.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink">
                      <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#478D8B]" />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {Array.isArray(service.posterKeys) && service.posterKeys.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold text-brand-ink">
                {t({
                  uz: "Klinik sifat va diagnostika plakatlari",
                  ru: "Инфографика и стандарты клиники",
                  en: "Clinical Standards & Visual Guides",
                })}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {service.posterKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setZoomPoster({ src: ASSETS.posters[key], alt: `${t(service.title)} — ${key}` })}
                    className="group overflow-hidden rounded-2xl border border-[#478D8B]/15 bg-[#F4FBFB] p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#478D8B]/40 hover:shadow-md"
                  >
                    <img
                      src={ASSETS.posters[key]}
                      alt={`${t(service.title)} — ${key}`}
                      loading="lazy"
                      className="mx-auto max-h-[420px] w-auto rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {zoomPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomPoster.alt}
          onClick={() => setZoomPoster(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-display text-sm font-bold text-brand-ink">{t(service.title)}</span>
              <button
                type="button"
                onClick={() => setZoomPoster(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-surface-warm text-brand-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomPoster.src}
              alt={zoomPoster.alt}
              className="mx-auto max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}

      {service.faqs?.length > 0 && <FaqAccordion items={service.faqs} />}
      <InlineBookingSection defaultServiceId={service.bookingId} />

      <section className="py-14 bg-white border-t border-stone-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-ink">
            {t({ uz: "Boshqa xizmatlar", ru: "Другие направления", en: "Related Treatments" })}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={localizePath(`/xizmatlar/${item.slug}`, lang)}
                className="aura-card flex items-center gap-4 p-4"
              >
                <img
                  src={ASSETS.treatments[item.imageKey]}
                  alt={t(item.title)}
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="font-display text-sm font-bold text-brand-ink">{t(item.title)}</div>
                  <div className="mt-1 text-xs font-bold text-brand-orangeDark">
                    {t(item.badge)} →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
