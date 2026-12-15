import { useMemo, useState } from "react";
import { ASSETS } from "../assets/assets";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { CloseIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { useModalA11y } from "../hooks/useModalA11y";
import { buildDentistSchemaGraph } from "../utils/structuredData";

const CLINIC_PHOTOS = [
  { key: "room1", src: ASSETS.clinic.room1, title: { uz: "Davolash kabineti №1", ru: "Кабинет №1", en: "Treatment Room 1" } },
  { key: "room2", src: ASSETS.clinic.room2, title: { uz: "Davolash kabineti №2", ru: "Кабинет №2", en: "Treatment Room 2" } },
  { key: "lobby", src: ASSETS.clinic.lobby, title: { uz: "Kutish xonasi", ru: "Зона ожидания", en: "Patient Lounge" } },
  { key: "reception", src: ASSETS.clinic.reception, title: { uz: "24/7 Qabulxona", ru: "Регистратура 24/7", en: "24/7 Reception" } },
];

const CATALOG_FILTERS = [
  { id: "all", label: { uz: "Barchasi (19)", ru: "Весь каталог (19)", en: "All Pages (19)" } },
  { id: "standards", label: { uz: "Standartlar & Kafolat", ru: "Стандарты и договор", en: "Standards & Contract" } },
  { id: "ortho-implant", label: { uz: "Breket & Implant", ru: "Брекеты и импланты", en: "Braces & Implants" } },
  { id: "endo-crowns", label: { uz: "Davolash & Protez", ru: "Каналы и коронки", en: "Therapy & Crowns" } },
  { id: "hygiene-esthetics", label: { uz: "Estetika & Gigiyena", ru: "Виниры и гигиена", en: "Veneers & Hygiene" } },
];

/* 19 official catalog pages from Aura Smile catalog (final QR page intentionally omitted) */
const POSTER_ITEMS = [
  {
    src: ASSETS.posters.catalogCover,
    cat: "standards",
    title: { uz: "01. Aura Smile rasmiy katalogi", ru: "01. Официальный каталог Aura Smile", en: "01. Aura Smile Clinic Catalog" },
  },
  {
    src: ASSETS.posters.mission,
    cat: "standards",
    title: { uz: "02. Ustuvor maqsadimiz & 3.5x optika", ru: "02. Приоритет и оптика 3.5x-420", en: "02. Mission & 3.5x-420 Loupes" },
  },
  {
    src: ASSETS.posters.sterile,
    cat: "standards",
    title: { uz: "03. Tor mutaxassislar & shaxsiy steril paket", ru: "03. Узкие специалисты и стерильный пакет", en: "03. Specialist Teams & Sterile Packs" },
  },
  {
    src: ASSETS.posters.qualityLoupes,
    cat: "standards",
    title: { uz: "04. Karies indikator & 2.5x / 3.5x binokulyar", ru: "04. Кариес-индикатор и оптика 2.5x / 3.5x", en: "04. Caries Indicator & Loupes" },
  },
  {
    src: ASSETS.posters.databaseRestoration,
    cat: "standards",
    title: { uz: "05. MyClinic baza & plomba vs restavratsiya", ru: "05. База MyClinic и анатомия реставрации", en: "05. MyClinic Archive & Restorations" },
  },
  {
    src: ASSETS.posters.consultation,
    cat: "standards",
    title: { uz: "06. Doimiy aloqa va profilaktika nazorati", ru: "06. Постоянная связь со специалистами", en: "06. Continuous Patient Follow-Up" },
  },
  {
    src: ASSETS.posters.warrantyContract,
    cat: "standards",
    title: { uz: "07. Rasmiy shartnoma va yuridik kafolat", ru: "07. Официальный договор и гарантия", en: "07. Legal Contract & Warranty" },
  },
  {
    src: ASSETS.posters.bracesDiagnostics,
    cat: "ortho-implant",
    title: { uz: "08. Breket: WebCeph, 4.5 mm kalibr va dinamometr", ru: "08. Брекеты: WebCeph, калибр и динамометр", en: "08. Braces: WebCeph & Dynamometer" },
  },
  {
    src: ASSETS.posters.bracesProgress,
    cat: "ortho-implant",
    title: { uz: "09. Dr. Abrorbek Usarov: 2 va 3 oylik natija", ru: "09. Dr. Abrorbek Usarov: динамика 2–3 мес.", en: "09. Dr. Abrorbek Usarov: 2–3 Mo Progress" },
  },
  {
    src: ASSETS.posters.endoKofferdam,
    cat: "endo-crowns",
    title: { uz: "10. Kofferdam izolyatsiya va kanal o'lchovi", ru: "10. Коффердам и замер длины каналов", en: "10. Kofferdam Isolation & Root Sizing" },
  },
  {
    src: ASSETS.posters.endoActivator,
    cat: "endo-crowns",
    title: { uz: "11. Aktivator bilan kanal yuvish & rentgen nazorat", ru: "11. Ультразвуковой активатор и рентген", en: "11. Ultrasonic Aktivator & X-Ray Control" },
  },
  {
    src: ASSETS.posters.implant3d,
    cat: "ortho-implant",
    title: { uz: "12. Implant: 3D rentgen, Eighteeth RVG va 6 oylik gigiyena", ru: "12. Имплант: 3D-рентген, Eighteeth и гигиена", en: "12. Implant: 3D Plan & Eighteeth RVG" },
  },
  {
    src: ASSETS.posters.bridgePrep,
    cat: "endo-crowns",
    title: { uz: "13. Ko'priksimon protez & silikon indeksi", ru: "13. Мостовидный протез и силиконовый индекс", en: "13. Minimal Bridge Prep & Silicone Guide" },
  },
  {
    src: ASSETS.posters.crownFit,
    cat: "endo-crowns",
    title: { uz: "14. Tojning 20 µm chet aniqligi va milk himoyasi", ru: "14. Точность края коронки 20 мкм и защита дёсен", en: "14. 20 µm Crown Fit & Gingival Health" },
  },
  {
    src: ASSETS.posters.zirconiaMetal,
    cat: "endo-crowns",
    title: { uz: "15. Metalkeramika vs Sirkon & quyma / shisha shtift", ru: "15. Металлокерамика vs Цирконий и штифты", en: "15. PFM vs Zirconia & Core Posts" },
  },
  {
    src: ASSETS.posters.veneers,
    cat: "hygiene-esthetics",
    title: { uz: "16. Estetik vinirlar — faqat emal charxlash", ru: "16. Эстетические виниры (в пределах эмали)", en: "16. Porcelain Veneers — Enamel Only" },
  },
  {
    src: ASSETS.posters.hygieneProbing,
    cat: "hygiene-esthetics",
    title: { uz: "17. Gigiyena: 6 nuqtali milk o'lchovi & indikator", ru: "17. Гигиена: 6-точечный замер и индикатор", en: "17. Hygiene: 6-Point Probing & Dye" },
  },
  {
    src: ASSETS.posters.hygieneAirflow,
    cat: "hygiene-esthetics",
    title: { uz: "18. Chistka: AirFlow, nazorat va Polirovka", ru: "18. Чистка AirFlow, контроль и полировка", en: "18. AirFlow, Second Check & Polirovka" },
  },
  {
    src: ASSETS.posters.smileTransformation,
    cat: "hygiene-esthetics",
    title: { uz: "19. Sog'lom va ishonchli tabassum sari", ru: "19. Здоровая и уверенная улыбка в Aura Smile", en: "19. Pain-Free Healthy Smile" },
  },
];

export const Gallery = () => {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState("clinic");
  const [catalogFilter, setCatalogFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const dialogRef = useModalA11y(Boolean(selected), () => setSelected(null));

  const visiblePosters = useMemo(
    () => (catalogFilter === "all" ? POSTER_ITEMS : POSTER_ITEMS.filter((p) => p.cat === catalogFilter)),
    [catalogFilter],
  );

  const meta = getSeoMeta("/galereya", lang);
  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/galereya",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs: [
      { name: t(UI_COPY.nav.links[0].label), path: "/" },
      { name: t(UI_COPY.nav.links[3].label), path: "/galereya" },
    ],
  });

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

      <section className="aura-mesh-bg py-14 sm:py-20 border-b border-[#478D8B]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="aura-pill-teal">{t(UI_COPY.nav.links[3].label)}</span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            {t({
              uz: "Klinika interyeri va",
              ru: "Интерьер клиники и",
              en: "Clinic Suites &",
            })}{" "}
            <span className="font-highlight-teal">
              {t({
                uz: "klinik katalog (19 sahifa)",
                ru: "клинический каталог (19 стр.)",
                en: "19-page visual catalog",
              })}
            </span>
          </h1>

          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("clinic")}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                tab === "clinic"
                  ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                  : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
              }`}
            >
              {t({ uz: "Klinika kabinetlari (4)", ru: "Кабинеты клиники (4)", en: "Clinic Suites (4)" })}
            </button>
            <button
              type="button"
              onClick={() => setTab("posters")}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                tab === "posters"
                  ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                  : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
              }`}
            >
              {t({ uz: "Klinik katalog (19)", ru: "Клинический каталог (19)", en: "Clinical Catalog (19)" })}
            </button>
          </div>

          {tab === "posters" && (
            <div className="mt-4 flex flex-wrap gap-2">
              {CATALOG_FILTERS.map((f) => {
                const active = catalogFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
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

      <section className="py-16 bg-surface-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {tab === "clinic" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CLINIC_PHOTOS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelected({ src: item.src, title: t(item.title) })}
                  className="aura-card overflow-hidden text-left"
                >
                  <img
                    src={item.src}
                    alt={t(item.title)}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <div className="p-4 font-display text-sm font-bold text-brand-ink">
                    {t(item.title)}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visiblePosters.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelected({ src: item.src, title: t(item.title) })}
                  className="aura-card overflow-hidden p-3 text-left"
                >
                  <img
                    src={item.src}
                    alt={t(item.title)}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded-xl object-contain bg-[#EEF9F9]/40"
                  />
                  <div className="mt-3 px-1 font-display text-sm font-bold text-brand-ink">
                    {t(item.title)}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="font-display text-base font-bold text-brand-ink">{selected.title}</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-surface-warm text-brand-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <img
              src={selected.src}
              alt={selected.title}
              className="mx-auto max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}

      <InlineBookingSection />
    </>
  );
};
