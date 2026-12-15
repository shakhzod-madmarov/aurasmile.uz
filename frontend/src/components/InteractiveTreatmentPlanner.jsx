import { useId, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { DentalSticker } from "./DentalSticker";
import { Interactive3DTilt } from "./Interactive3DTilt";
import { ServiceIcon, ShieldCheckIcon } from "./MedicalIcons";

const PLANNER_LABELS = {
  uz: {
    eyebrow: "Interaktiv davolash rejasi",
    titleStart: "Muolaja vaqti va",
    titleItalic: "klinik protokolni hisoblang",
    subtitle:
      "Kerakli xizmat turini va tishlar sonini tanlang — tashriflar soni, kreslodagi taxminiy vaqt va katalog diagnostikasi avtomatik hisoblanadi.",
    step1: "1. Mutaxassislik xizmatini tanlang:",
    step2: "2. Tishlar sonini belgilang:",
    decrease: "Kamaytirish",
    increase: "Oshirish",
    unit: "ta tish",
    fullArch: "To'liq jag' qatori",
    panelTag: "Rejalashtirilgan parametrlar",
    visits: "Klinikaga tashrif:",
    time: "Taxminiy vaqt:",
    warranty: "Rasmiy kafolat:",
    tools: "Katalog uskunasi:",
    bookBtn: "Shu reja bo'yicha qabulga yozilish →",
    note: "Aniq klinik reja shaxsiy ko'rik va raqamli diagnostikada tasdiqlanadi.",
  },
  ru: {
    eyebrow: "Интерактивный план лечения",
    titleStart: "Рассчитайте визиты и",
    titleItalic: "клинический протокол",
    subtitle:
      "Выберите направление и количество зубов, чтобы заранее увидеть число визитов, ориентировочное время в кресле и протокол по каталогу.",
    step1: "1. Выберите направление:",
    step2: "2. Укажите количество зубов:",
    decrease: "Уменьшить",
    increase: "Увеличить",
    unit: "зуб(а)",
    fullArch: "Весь зубной ряд",
    panelTag: "Параметры вашего плана",
    visits: "Визиты в клинику:",
    time: "Время в кресле:",
    warranty: "Официальная гарантия:",
    tools: "Оборудование каталога:",
    bookBtn: "Записаться с этим планом →",
    note: "Окончательный план утверждается на очном приёме и цифровой диагностике.",
  },
  en: {
    eyebrow: "Interactive Care Planner",
    titleStart: "Estimate Visits &",
    titleItalic: "Your Clinical Protocol",
    subtitle:
      "Select a dental specialty and tooth count to preview clinic visits, chairside time, and catalog diagnostics before booking.",
    step1: "1. Choose treatment specialty:",
    step2: "2. Set tooth count:",
    decrease: "Decrease teeth count",
    increase: "Increase teeth count",
    unit: "teeth",
    fullArch: "Full Arch Case",
    panelTag: "Planned Clinical Summary",
    visits: "Clinic visits:",
    time: "Chair time:",
    warranty: "Written warranty:",
    tools: "Catalog stack:",
    bookBtn: "Book With This Plan →",
    note: "Exact treatment plan is finalized chairside during your exam and digital diagnostics.",
  },
};

const PLANNER_SERVICES = [
  {
    id: "implantatsiya",
    iconName: "implant",
    supportsCount: true,
    minCount: 1,
    maxCount: 12,
    minutesPerUnit: 40,
    title: { uz: "Implantatsiya", ru: "Имплантация", en: "Implants" },
    visits: { uz: "2 bosqich • rentgen nazorat", ru: "2 этапа • контроль", en: "2 stages • guided" },
    warranty: { uz: "Shartnoma + 6 oylik gigiyena", ru: "Договор + гигиена 6 мес.", en: "Contract + 6-mo checkup" },
    tools: "Eighteeth NanoPix RVG",
  },
  {
    id: "breketlar",
    iconName: "braces",
    supportsCount: false,
    minCount: 1,
    maxCount: 1,
    minutesPerUnit: 55,
    title: { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
    visits: { uz: "O'rnatish + oylik aktivatsiya", ru: "Фиксация + активации", en: "Bonding + monthly visits" },
    warranty: { uz: "WebCeph raqamli reja", ru: "Цифровой план WebCeph", en: "WebCeph tracing plan" },
    tools: "WebCeph • 4.5 mm Kalibr • Dinamometr",
  },
  {
    id: "tish-davolash",
    iconName: "therapy",
    supportsCount: true,
    minCount: 1,
    maxCount: 8,
    minutesPerUnit: 50,
    title: { uz: "Tish davolash", ru: "Лечение каналов", en: "Root Canals" },
    visits: { uz: "1–2 tashrif", ru: "1–2 визита", en: "1–2 visits" },
    warranty: { uz: "Rentgen & foto arxivi", ru: "Рентген и фотоархив", en: "X-ray & photo archive" },
    tools: "Kofferdam • Aktivator • 3.5x-420",
  },
  {
    id: "metalkeramika-sirkon",
    iconName: "crowns",
    supportsCount: true,
    minCount: 1,
    maxCount: 16,
    minutesPerUnit: 45,
    title: { uz: "Sirkon & Toj", ru: "Цирконий и коронки", en: "Zirconia Crowns" },
    visits: { uz: "2–3 tashrif (vaqtinchalik toj)", ru: "2–3 визита (с временной)", en: "2–3 visits (w/ temp)" },
    warranty: { uz: "20 µm chet aniqligi", ru: "Точность края 20 мкм", en: "20 µm biological seal" },
    tools: "0.5 mm Silikon Indeksi • Dioksidsirkon",
  },
  {
    id: "vinirlar",
    iconName: "veneers",
    supportsCount: true,
    minCount: 2,
    maxCount: 12,
    minutesPerUnit: 40,
    title: { uz: "Vinirlar", ru: "Виниры", en: "Veneers" },
    visits: { uz: "2–3 tashrif", ru: "2–3 визита", en: "2–3 visits" },
    warranty: { uz: "Emal minimal prep kafolati", ru: "Эмалевый протокол + договор", en: "Enamel-only prep warranty" },
    tools: "Smile Design • Emal Minimal Prep",
  },
  {
    id: "chistka",
    iconName: "hygiene",
    supportsCount: false,
    minCount: 1,
    maxCount: 1,
    minutesPerUnit: 45,
    title: { uz: "Chistka AirFlow", ru: "Чистка AirFlow", en: "AirFlow Hygiene" },
    visits: { uz: "1 tashrif (har 6 oyda)", ru: "1 визит (раз в 6 мес.)", en: "1 visit (every 6 mos)" },
    warranty: { uz: "Indikator bilan tekshirilgan", ru: "Контроль индикатором налёта", en: "Double dye-checked clean" },
    tools: "6-Nuqta Milk • AirFlow • Polirovka",
  },
];

export const InteractiveTreatmentPlanner = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();

  const [activeIdx, setActiveIdx] = useState(0);
  const [count, setCount] = useState(1);
  const headingId = useId();

  const l = PLANNER_LABELS[lang] || PLANNER_LABELS.uz;
  const activeSvc = PLANNER_SERVICES[activeIdx] || PLANNER_SERVICES[0];

  const handleSelectSvc = (idx) => {
    setActiveIdx(idx);
    const nextSvc = PLANNER_SERVICES[idx];
    setCount(nextSvc.minCount);
  };

  const totalMinutes = activeSvc.supportsCount
    ? activeSvc.minutesPerUnit * Math.min(count, 4) + Math.max(0, count - 4) * 18
    : activeSvc.minutesPerUnit;

  const hourUnit = { uz: "soat", ru: "ч", en: "h" }[lang] || "h";
  const minUnit = { uz: "daq", ru: "мин", en: "min" }[lang] || "min";
  const formattedTime =
    totalMinutes >= 90
      ? `~${(totalMinutes / 60).toFixed(1)} ${hourUnit}`
      : `${totalMinutes} ${minUnit}`;

  return (
    <section aria-labelledby={headingId} className="border-t border-[#478D8B]/15 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="aura-pill-teal">{l.eyebrow}</span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
            {l.titleStart}{" "}
            <span className="font-editorial text-[#2E6A68]">{l.titleItalic}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{l.subtitle}</p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#478D8B]/20 bg-[#FBFDFD] p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <p className="mb-3 font-display text-sm font-bold text-brand-ink">{l.step1}</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {PLANNER_SERVICES.map((svc, idx) => {
                    const selected = idx === activeIdx;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleSelectSvc(idx)}
                        className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-xs font-bold transition-all sm:text-[13px] ${
                          selected
                            ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                            : "border-[#478D8B]/15 bg-white text-brand-ink hover:border-[#478D8B]"
                        }`}
                      >
                        <ServiceIcon
                          name={svc.iconName}
                          className={`h-4 w-4 shrink-0 ${selected ? "text-[#FFEE91]" : "text-[#478D8B]"}`}
                        />
                        <span className="truncate">{t(svc.title)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[#478D8B]/15 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-bold text-brand-ink">{l.step2}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{l.note}</p>
                  </div>

                  {activeSvc.supportsCount ? (
                    <div className="inline-flex items-center gap-3 rounded-full border border-[#478D8B]/25 bg-[#F1F9F8] px-3 py-1.5">
                      <button
                        type="button"
                        aria-label={l.decrease}
                        onClick={() => setCount((c) => Math.max(activeSvc.minCount, c - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base font-bold text-[#377270] shadow-xs transition-colors hover:bg-[#478D8B] hover:text-white"
                      >
                        −
                      </button>
                      <span className="min-w-[68px] text-center font-display text-sm font-extrabold text-brand-ink">
                        {count} {l.unit}
                      </span>
                      <button
                        type="button"
                        aria-label={l.increase}
                        onClick={() => setCount((c) => Math.min(activeSvc.maxCount, c + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base font-bold text-[#377270] shadow-xs transition-colors hover:bg-[#478D8B] hover:text-white"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <span className="aura-pill-teal">{l.fullArch}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#478D8B]/10 pt-5 text-xs font-semibold text-ink-muted">
              <span>{CLINIC.legalEntity}</span>
              <span className="text-[#377270]">Fotoprotokol • 24/7</span>
            </div>
          </div>

          {/* Right Live Output Spec Card with 3D Tilt */}
          <div className="lg:col-span-5">
            <Interactive3DTilt className="h-full">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#478D8B]/30 bg-gradient-to-br from-[#F3FAFA] via-white to-[#FFF7DA] p-6 shadow-card sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="aura-pill-teal">{l.panelTag}</span>
                    <DentalSticker icon="crest" variant="crest" size={44} />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-brand-ink">
                    {t(activeSvc.title)}
                    {activeSvc.supportsCount && (
                      <span className="ml-2 font-editorial text-xl text-[#377270]">
                        ({count} {l.unit})
                      </span>
                    )}
                  </h3>

                  <dl className="mt-6 space-y-3.5 text-sm">
                    <div className="flex items-center justify-between border-b border-[#478D8B]/10 pb-2.5">
                      <dt className="text-ink-muted">{l.visits}</dt>
                      <dd className="font-bold text-brand-ink">{t(activeSvc.visits)}</dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#478D8B]/10 pb-2.5">
                      <dt className="text-ink-muted">{l.time}</dt>
                      <dd className="font-bold text-[#377270]">
                        <time dateTime={`PT${totalMinutes}M`}>{formattedTime}</time>
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#478D8B]/10 pb-2.5">
                      <dt className="text-ink-muted">{l.warranty}</dt>
                      <dd className="inline-flex items-center gap-1.5 font-bold text-brand-ink">
                        <ShieldCheckIcon className="h-4 w-4 text-[#478D8B]" />
                        <span>{t(activeSvc.warranty)}</span>
                      </dd>
                    </div>
                    <div className="pt-1">
                      <dt className="block text-xs font-bold uppercase tracking-wider text-ink-muted">
                        {l.tools}
                      </dt>
                      <dd className="mt-1 inline-block font-semibold text-[#244E4D]">
                        {activeSvc.tools}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      serviceId: activeSvc.id,
                      notes: activeSvc.supportsCount
                        ? `${t(activeSvc.title)} — ${count} ${l.unit}`
                        : t(activeSvc.title),
                      source: "planner",
                    })
                  }
                  className="btn-aura-primary mt-7 w-full justify-center py-4 text-sm"
                >
                  {l.bookBtn}
                </button>
              </div>
            </Interactive3DTilt>
          </div>
        </div>
      </div>
    </section>
  );
};
