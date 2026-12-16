import { useId, useMemo, useState } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { CertificatesSection } from "../components/CertificatesSection";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PosterLightboxModal } from "../components/PosterLightboxModal";
import { Seo } from "../components/Seo";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CATALOG_POSTER_LIST } from "../constants/catalogPosters";
import { CLINIC_ROOMS } from "../constants/clinicRooms";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

const CATALOG_FILTERS = [
  { id: "all", label: { uz: `Barchasi (${CATALOG_POSTER_LIST.length})`, ru: `Все страницы (${CATALOG_POSTER_LIST.length})`, en: `All pages (${CATALOG_POSTER_LIST.length})` } },
  { id: "standards", label: { uz: "Klinika va kafolat", ru: "Клиника и гарантия", en: "Clinic & warranty" } },
  { id: "ortho-implant", label: { uz: "Breket va implant", ru: "Брекеты и импланты", en: "Braces & implants" } },
  { id: "endo-crowns", label: { uz: "Davolash va tojlar", ru: "Лечение и коронки", en: "Treatment & crowns" } },
  { id: "hygiene-esthetics", label: { uz: "Vinir va chistka", ru: "Виниры и чистка", en: "Veneers & cleaning" } },
];

export const Gallery = () => {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState("clinic");
  const [catalogFilter, setCatalogFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const heroHeadingId = useId();
  const gridHeadingId = useId();

  const visiblePosters = useMemo(
    () => (catalogFilter === "all" ? CATALOG_POSTER_LIST : CATALOG_POSTER_LIST.filter((p) => p.cat === catalogFilter)),
    [catalogFilter],
  );

  const meta = getSeoMeta("/galereya", lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/galereya")), path: "/galereya" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/galereya",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const clinicTabLabel = `${t({
    uz: "Klinika rasmlari",
    ru: "Фото клиники",
    en: "Clinic Photos",
  })} (${CLINIC_ROOMS.length})`;
  const catalogTabLabel = `${t({
    uz: "Klinik katalog",
    ru: "Клинический каталог",
    en: "Clinical Catalog",
  })} (${CATALOG_POSTER_LIST.length})`;
  const tabIds = { clinic: `${gridHeadingId}-tab-clinic`, posters: `${gridHeadingId}-tab-posters` };
  const panelId = `${gridHeadingId}-panel`;

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/galereya"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section aria-labelledby={heroHeadingId} className="aura-mesh-bg border-b border-[#478D8B]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <span className="aura-pill-teal">{t(navLabel("/galereya"))}</span>
          <h1 id={heroHeadingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            {t({
              uz: "Klinika xonalari va",
              ru: "Кабинеты клиники и",
              en: "Clinic rooms and",
            })}{" "}
            <span className="font-highlight-teal">
              {t({
                uz: `ma'lumot varaqalari (${CATALOG_POSTER_LIST.length})`,
                ru: `памятки (${CATALOG_POSTER_LIST.length})`,
                en: `info sheets (${CATALOG_POSTER_LIST.length})`,
              })}
            </span>
          </h1>

          <div
            role="tablist"
            aria-label={t(A11Y_LABELS.galleryViewTabs)}
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              id={tabIds.clinic}
              aria-controls={panelId}
              aria-selected={tab === "clinic"}
              onClick={() => setTab("clinic")}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                tab === "clinic"
                  ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                  : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
              }`}
            >
              {clinicTabLabel}
            </button>
            <button
              type="button"
              role="tab"
              id={tabIds.posters}
              aria-controls={panelId}
              aria-selected={tab === "posters"}
              onClick={() => setTab("posters")}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                tab === "posters"
                  ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                  : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
              }`}
            >
              {catalogTabLabel}
            </button>
          </div>

          {tab === "posters" && (
            <div
              role="group"
              aria-label={t(A11Y_LABELS.serviceCategories)}
              className="mt-4 flex flex-wrap gap-2"
            >
              {CATALOG_FILTERS.map((f) => {
                const active = catalogFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCatalogFilter(f.id)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "border-[#478D8B] bg-[#EEF9F9] text-[#244E4D]"
                        : "border-stone-200 bg-white/80 text-ink-muted hover:border-[#8BBFBD]"
                    }`}
                  >
                    {t(f.label)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby={gridHeadingId} className="bg-surface-warm py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {tab === "clinic" ? clinicTabLabel : catalogTabLabel}
          </h2>
          {tab === "clinic" ? (
            <div role="tabpanel" id={panelId} aria-labelledby={tabIds.clinic} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CLINIC_ROOMS.map((room) => {
                const roomTitle = t(room.badge);
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelected({ src: room.image, title: `${roomTitle} — ${t(room.title)}` })}
                    className="aura-card overflow-hidden text-left"
                  >
                    <figure className="m-0">
                      <img
                        src={room.image}
                        srcSet={room.srcSet}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                        width={room.width || 768}
                        height={room.height || 1024}
                        alt={t(room.title)}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="p-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#377270]">
                          {roomTitle}
                        </span>
                        <span className="mt-1 block font-display text-sm font-bold leading-snug text-brand-ink">
                          {t(room.title)}
                        </span>
                      </figcaption>
                    </figure>
                  </button>
                );
              })}
            </div>
          ) : (
            <div role="tabpanel" id={panelId} aria-labelledby={tabIds.posters} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visiblePosters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelected({ src: item.src, title: t(item.title) })}
                  className="aura-card overflow-hidden p-3 text-left"
                >
                  <figure className="m-0">
                    <img
                      src={item.src}
                      alt={t(item.title)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] w-full rounded-xl bg-[#EEF9F9]/40 object-contain"
                    />
                    <figcaption className="mt-3 px-1 font-display text-sm font-bold text-brand-ink">
                      {t(item.title)}
                    </figcaption>
                  </figure>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <PosterLightboxModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        src={selected?.src}
      />

      <CertificatesSection className="bg-white" />
      <InlineBookingSection />
    </>
  );
};
