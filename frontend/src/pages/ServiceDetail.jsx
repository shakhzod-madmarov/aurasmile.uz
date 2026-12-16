import { useId, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { FaqAccordion } from "../components/FaqAccordion";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { ServiceIcon, ShieldCheckIcon } from "../components/MedicalIcons";
import { PosterLightboxModal } from "../components/PosterLightboxModal";
import { Seo } from "../components/Seo";
import { CATALOG_POSTER_BY_KEY } from "../constants/catalogPosters";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { getServiceBySlug, SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";
import { NotFound } from "./NotFound";

export const ServiceDetail = () => {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [zoomPoster, setZoomPoster] = useState(null);
  const heroHeadingId = useId();
  const protocolHeadingId = useId();
  const relatedHeadingId = useId();

  const service = getServiceBySlug(slug);
  if (!service) return <NotFound />;

  const pathname = `/xizmatlar/${service.slug}`;
  const meta = getSeoMeta(pathname, lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/xizmatlar")), path: "/xizmatlar" },
    { name: t(service.title), path: pathname },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname,
    pageTitle: meta.title,
    pageDescription: meta.description,
    service,
    faqs: service.faqs || [],
    breadcrumbs,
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

      <section aria-labelledby={heroHeadingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} className="mb-8" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <span className="aura-pill-teal">
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                <span>{t(service.badge)}</span>
              </span>

              <h1 id={heroHeadingId} className="font-display text-3xl font-bold text-brand-ink sm:text-5xl">
                {t(service.title)}
              </h1>

              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">{t(service.overview)}</p>

              <dl className="grid gap-3 pt-1 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#478D8B]/15 bg-white p-4 text-xs shadow-sm">
                  <dt className="font-bold uppercase tracking-wider text-ink-muted">
                    {t({ uz: "Davomiyligi", ru: "Длительность", en: "Duration" })}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-brand-ink">
                    {t(service.duration)}
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#478D8B]/15 bg-white p-4 text-xs shadow-sm">
                  <dt className="font-bold uppercase tracking-wider text-ink-muted">
                    {t({ uz: "Qulaylik", ru: "Комфорт", en: "Comfort" })}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-brand-ink">
                    {t(service.anesthesia)}
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#478D8B]/20 bg-[#F2FAFA] p-4 text-xs shadow-sm">
                  <dt className="font-bold uppercase tracking-wider text-[#377270]">
                    {t({ uz: "Kafolat", ru: "Гарантия", en: "Warranty" })}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#244E4D]">
                    {t(service.warrantyNote)}
                  </dd>
                </div>
              </dl>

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

            <div className="min-w-0 lg:col-span-5">
              <figure className="aura-photo-frame m-0 bg-white">
                <img
                  src={ASSETS.treatments[service.imageKey]}
                  alt={t(service.title)}
                  decoding="async"
                  className="aura-photo-img aspect-[4/3] w-full rounded-xl object-cover"
                />
                <figcaption className="sr-only">{t(service.shortDesc)}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby={protocolHeadingId} className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <h2 id={protocolHeadingId} className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">
                {t({
                  uz: "Aura Smile klinik davolash bosqichlari",
                  ru: "Клинический протокол в Aura Smile",
                  en: "Step-by-Step Clinical Protocol",
                })}
              </h2>
              <ol className="space-y-4">
                {service.protocols.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-2xl border border-[#478D8B]/15 bg-gradient-to-br from-[#F7FBFB] to-white p-5 shadow-xs"
                  >
                    <h3 className="font-display text-base font-bold text-[#244E4D]">
                      {t(step.title)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t(step.desc)}</p>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="lg:col-span-5">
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
            </aside>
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
                {service.posterKeys.map((key) => {
                  const posterMeta = CATALOG_POSTER_BY_KEY[key];
                  const posterTitle = posterMeta ? t(posterMeta.title) : t(service.title);
                  const posterSrc = posterMeta?.src || ASSETS.posters[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setZoomPoster({ src: posterSrc, title: posterTitle })}
                      className="group overflow-hidden rounded-2xl border border-[#478D8B]/15 bg-[#F4FBFB] p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#478D8B]/40 hover:shadow-md"
                    >
                      <figure className="m-0">
                        <img
                          src={posterSrc}
                          alt={`${t(service.title)} — ${posterTitle}`}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto max-h-[420px] max-w-full w-auto rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                        <figcaption className="mt-3 px-1 font-display text-xs font-bold text-[#244E4D]">
                          {posterTitle}
                        </figcaption>
                      </figure>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <PosterLightboxModal
        isOpen={Boolean(zoomPoster)}
        onClose={() => setZoomPoster(null)}
        title={zoomPoster?.title || t(service.title)}
        src={zoomPoster?.src}
        alt={zoomPoster ? `${t(service.title)} — ${zoomPoster.title}` : ""}
      />

      {service.faqs?.length > 0 && <FaqAccordion items={service.faqs} />}
      <DoctorsSection serviceSlug={service.slug} className="border-t border-[#478D8B]/15 bg-surface-warm" />

      <InlineBookingSection defaultServiceId={service.bookingId} />

      <section aria-labelledby={relatedHeadingId} className="border-t border-stone-200/80 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={relatedHeadingId} className="font-display text-2xl font-bold text-brand-ink">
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
                  decoding="async"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-brand-ink">{t(item.title)}</h3>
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
