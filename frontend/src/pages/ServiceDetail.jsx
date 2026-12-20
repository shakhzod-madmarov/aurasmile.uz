import { useId } from "react";
import { Link, useParams } from "react-router-dom";
import { ASSETS, treatmentSrcSet } from "../assets/assets";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { FaqAccordion } from "../components/FaqAccordion";
import { DoctorsSection } from "../components/DoctorsSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta, getServiceHeading } from "../constants/seo";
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
  const heroHeadingId = useId();
  const protocolHeadingId = useId();
  const indicationsHeadingId = useId();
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

  const facts = [
    { label: t({ uz: "Davomiyligi", ru: "Длительность", en: "Duration" }), value: t(service.duration) },
    { label: t({ uz: "Og'riqsizlantirish", ru: "Обезболивание", en: "Pain relief" }), value: t(service.anesthesia) },
    { label: t({ uz: "Nazorat", ru: "Контроль", en: "Quality check" }), value: t(service.warrantyNote) },
  ];
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const related = [
    ...others.filter((s) => s.category === service.category),
    ...others.filter((s) => s.category !== service.category),
  ].slice(0, 4);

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

      <section aria-labelledby={heroHeadingId} className="bg-surface-mist py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 id={heroHeadingId} className="page-title">
                {getServiceHeading(service, lang)}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{t(service.overview)}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => openBooking({ serviceId: service.bookingId, source: "service-detail" })}
                  className="btn-aura-primary text-base"
                >
                  {t(UI_COPY.nav.bookBtn)}
                </button>
                <Link to={localizePath("/xizmatlar#narxlar", lang)} className="link-action">
                  {t({ uz: "Narx qanday belgilanadi?", ru: "Как узнать цену?", en: "How pricing works" })}
                </Link>
              </div>
            </div>
            <img
              src={ASSETS.treatments[service.imageKey]}
              srcSet={treatmentSrcSet(service.imageKey)}
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
              fetchPriority="high"
              alt={t(service.title)}
              width={1200}
              height={900}
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-brand-teal/20 pt-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-ink-muted">{fact.label}</dt>
                <dd className="mt-0.5 text-base font-semibold text-brand-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby={protocolHeadingId} className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={protocolHeadingId} className="section-title">
            {t({ uz: "Davolash qanday o'tadi", ru: "Как проходит лечение", en: "How treatment works" })}
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {service.protocols.map((step, idx) => (
              <li key={step.title.en} className="border-t-2 border-brand-teal pt-4">
                <h3 className="font-display text-lg font-bold text-brand-ink">
                  {idx + 1}. {t(step.title)}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{t(step.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby={indicationsHeadingId} className="border-t border-brand-teal/15 bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:gap-10 lg:px-8">
          <h2 id={indicationsHeadingId} className="section-title">
            {t({ uz: "Kimlarga mos keladi", ru: "Кому подходит", en: "Who it's for" })}
          </h2>
          <ul className="grid list-disc gap-x-10 gap-y-3 pl-5 text-base leading-relaxed text-brand-ink marker:text-brand-teal sm:grid-cols-2 lg:col-span-2">
            {service.indications.map((item) => (
              <li key={item.en}>{t(item)}</li>
            ))}
          </ul>
        </div>
      </section>

      {service.faqs?.length > 0 && <FaqAccordion items={service.faqs} />}
      <DoctorsSection serviceSlug={service.slug} className="bg-white" />

      <InlineBookingSection defaultServiceId={service.bookingId} />

      <section aria-labelledby={relatedHeadingId} className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={relatedHeadingId} className="section-title">
            {t({ uz: "Boshqa xizmatlar", ru: "Другие услуги", en: "Other treatments" })}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} bookingSource="related" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
