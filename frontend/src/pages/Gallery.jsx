import { useId, useMemo, useState } from "react";
import { CertificatesSection } from "../components/CertificatesSection";
import { FilterPills } from "../components/FilterPills";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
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
  { id: "all", label: { uz: "Barchasi", ru: "Все", en: "All" } },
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

  const tabs = [
    { id: "clinic", label: t({ uz: "Klinika rasmlari", ru: "Фото клиники", en: "Clinic photos" }) },
    { id: "posters", label: t({ uz: "Bemorlar uchun varaqalar", ru: "Памятки пациентам", en: "Patient info sheets" }) },
  ];
  const items =
    tab === "clinic"
      ? CLINIC_ROOMS.map((room) => ({
          key: room.id,
          src: room.image,
          srcSet: room.srcSet,
          width: room.width,
          height: room.height,
          title: t(room.title),
          alt: t(room.desc),
        }))
      : visiblePosters.map((poster) => ({
          key: poster.key,
          src: poster.src,
          width: 1080,
          height: 1532,
          title: t(poster.title),
          alt: t(poster.title),
        }));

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

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Galereya", ru: "Галерея", en: "Gallery" })}
        lead={t({
          uz: "Klinikamiz xonalari va davolash haqida varaqalar. Kattalashtirish uchun rasmni bosing.",
          ru: "Кабинеты клиники и памятки о лечении. Нажмите на фото, чтобы увеличить.",
          en: "Our rooms and info sheets about treatment. Tap a picture to enlarge it.",
        })}
      />

      <section aria-labelledby={gridHeadingId} className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {tabs.find((option) => option.id === tab).label}
          </h2>
          <FilterPills label={t(A11Y_LABELS.galleryViewTabs)} options={tabs} value={tab} onChange={setTab} />
          {tab === "posters" ? (
            <div className="mt-3 border-t border-brand-teal/15 pt-3">
              <FilterPills
                label={t(A11Y_LABELS.serviceCategories)}
                options={CATALOG_FILTERS.map((filter) => ({ id: filter.id, label: t(filter.label) }))}
                value={catalogFilter}
                onChange={setCatalogFilter}
              />
            </div>
          ) : null}

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {items.map((item, index) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelected(item)}
                className={`text-left ${tab === "clinic" && index === 0 ? "col-span-2 lg:row-span-2" : ""}`}
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes={
                    tab === "clinic" && index === 0
                      ? "(min-width: 1024px) 48vw, 96vw"
                      : "(min-width: 1024px) 23vw, 46vw"
                  }
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full rounded-2xl bg-surface-mist ${
                    tab === "clinic" ? "block aspect-[4/3] h-full object-cover" : "aspect-[3/4] object-contain"
                  }`}
                />
                {tab === "posters" ? (
                  <span className="mt-2 block text-sm font-semibold leading-snug text-brand-ink">{item.title}</span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </section>

      <PosterLightboxModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        src={selected?.src}
      />

      <CertificatesSection className="border-t border-brand-teal/15 bg-white" />
      <InlineBookingSection />
    </>
  );
};
