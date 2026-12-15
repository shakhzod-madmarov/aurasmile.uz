import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { PhotoSealSticker } from "../components/DentalSticker";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { Interactive3DTilt } from "../components/Interactive3DTilt";
import { ServiceIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICE_CATEGORIES, SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Services = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [category, setCategory] = useState("all");

  const meta = getSeoMeta("/xizmatlar", lang);
  const filtered = useMemo(
    () => (category === "all" ? SERVICES : SERVICES.filter((s) => s.category === category)),
    [category],
  );

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/xizmatlar",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs: [
      { name: t(UI_COPY.nav.links[0].label), path: "/" },
      { name: t(UI_COPY.nav.links[1].label), path: "/xizmatlar" },
    ],
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/xizmatlar"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="aura-mesh-bg py-14 sm:py-20 border-b border-[#478D8B]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="aura-pill-teal">{t(UI_COPY.sections.servicesEyebrow)}</span>
          <h1 className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-5xl">
            {t(UI_COPY.sections.servicesTitle)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            {t(UI_COPY.sections.servicesSubtitle)}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                      : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((svc, idx) => (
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

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8BBFBD]/40 bg-[#EEF9F9] text-[#377270]">
                          <ServiceIcon name={svc.iconName} className="h-5 w-5" />
                        </span>
                        <h2 className="font-display text-xl font-bold leading-snug text-brand-ink">
                          <Link
                            to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                            className="transition-colors hover:text-[#377270]"
                          >
                            {t(svc.title)}
                          </Link>
                        </h2>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{t(svc.shortDesc)}</p>

                      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                        <span className="rounded-full border border-[#8BBFBD]/55 bg-[#EEF9F9] px-3 py-1 text-[#244E4D]">
                          {t(svc.duration)}
                        </span>
                        <span className="rounded-full border border-[#478D8B]/15 bg-surface-warm px-3 py-1 text-brand-ink">
                          {t(svc.warrantyNote)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-2.5 border-t border-[#478D8B]/10 pt-5">
                      <Link
                        to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                        className="btn-aura-gold flex-1 justify-center py-2.5 text-xs"
                      >
                        {t(UI_COPY.sections.detailsBtn)}
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking({ serviceId: svc.bookingId, source: "services-grid" })}
                        className="btn-aura-primary flex-1 justify-center py-2.5 text-xs"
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

      <InlineBookingSection />
    </>
  );
};
