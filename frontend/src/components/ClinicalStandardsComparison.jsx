import { useState } from "react";
import { Link } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { useModalA11y } from "../hooks/useModalA11y";
import { localizePath } from "../utils/language";
import { DentalSticker } from "./DentalSticker";
import { CameraIcon, CloseIcon, ShieldCheckIcon } from "./MedicalIcons";

const COMPARISONS = [
  {
    id: "restoration",
    slug: "restavratsiya-plomba",
    bookingId: "restavratsiya-plomba",
    poster: ASSETS.posters.databaseRestoration,
    sticker: { icon: "sparkles", variant: "teal" },
    tab: { uz: "Restavratsiya", ru: "Реставрация", en: "Restoration" },
    badge: { uz: "Katalog 04–05 sahifa", ru: "Каталог стр. 04–05", en: "Catalog pp. 04–05" },
    riskTitle: {
      uz: "Oddiy tekis plomba xavfi",
      ru: "Риск обычной плоской пломбы",
      en: "Standard Flat-Filling Risk",
    },
    riskPoints: {
      uz: [
        "Chaynash do'mboqlari shakllanmaydi — ovqat to'liq maydalanmaydi",
        "Tishlar orasida bo'shliq qolib, muntazam ovqat tiqiladi",
        "Yashirin karies qolsa plomba ostidan qayta chirish boshlanadi",
      ],
      ru: [
        "Не воссозданы жевательные бугры и фиссуры — пломба не работает в прикусе",
        "Между зубами застревает пища и воспаляется десна",
        "Без кариес-индикатора под пломбой развивается скрытый рецидив",
      ],
      en: [
        "Flat biting surface lacks natural cusps, reducing chewing efficiency",
        "Loose interdental gap traps food and irritates gums daily",
        "Without caries-indicator dye, invisible decay progresses beneath seals",
      ],
    },
    standardTitle: {
      uz: "Aura Smile anatomik protokoli",
      ru: "Анатомический протокол Aura Smile",
      en: "Aura Smile Biomimetic Protocol",
    },
    standardPoints: {
      uz: [
        "Karies indikator bo'yog'i yordamida ko'zga ko'rinmas chirish 100% tozalanadi",
        "2.5x / 3.5x-420 binokulyar lupa ostida aniq chet germetikligi quriladi",
        "Tabiiy chaynash do'mboqlari, zich kontakt va MyClinic fotohisobot taqdim etiladi",
      ],
      ru: [
        "Кариес-индикатор окрашивает и полностью исключает скрытый распад тканей",
        "Работа под оптикой 2.5x / 3.5x-420 обеспечивает идеальное краевое прилегание",
        "Воссоздание анатомических бугров, плотного контакта и архив фото в MyClinic",
      ],
      en: [
        "Disclosing dye highlights and eliminates 100% of hidden demineralized dentin",
        "2.5x / 3.5x-420 binocular loupes verify clean sealed enamel margins",
        "Sculpted functional cusps, tight contact points, and MyClinic photo archiving",
      ],
    },
  },
  {
    id: "endo",
    slug: "tish-davolash",
    bookingId: "tish-davolash",
    poster: ASSETS.posters.endoKofferdam,
    sticker: { icon: "shield", variant: "sky" },
    tab: { uz: "Ildiz davolash", ru: "Лечение каналов", en: "Root Canals" },
    badge: { uz: "Katalog 10–11 sahifa", ru: "Каталог стр. 10–11", en: "Catalog pp. 10–11" },
    riskTitle: {
      uz: "Izolyatsiyasiz davolash asoratlari",
      ru: "Осложнения при лечении без изоляции",
      en: "Unisolated Root Care Risks",
    },
    riskPoints: {
      uz: [
        "So'lak va mikroblar ildiz kanaliga tushib qayta yallig'lanish keltiradi",
        "Kanal uzunligi o'lchanmasa ildiz uchi bo'sh qolib kista hosil bo'lishi mumkin",
        "Dori vositalari og'iz shilliq qavati va tomoqqa sachrab jarohat yetkazishi xavfi",
      ],
      ru: [
        "Попадание слюны инфицирует корневой канал, вызывая повторное воспаление",
        "Без точного замера длины верхушка остаётся недопломбированной",
        "Растворы без коффердама раздражают слизистую полости рта и горло",
      ],
      en: [
        "Saliva bacteria contaminate sterile canals, causing future flare-ups",
        "Uncalibrated apex depth leaves voids prone to periapical lesions",
        "Antiseptic irrigants can irritate soft mucosa without rubber-dam barrier",
      ],
    },
    standardTitle: {
      uz: "Kofferdam + Aktivator + Rentgen",
      ru: "Коффердам + Активатор + Рентген",
      en: "Kofferdam + Aktivator + X-Ray",
    },
    standardPoints: {
      uz: [
        "Kofferdam pardasi tishni so'lakdan ajratib, nafas yo'llarini himoya qiladi",
        "Kanal uzunligi maxsus apparatda o'lchanib, dorilar Aktivator bilan yuviladi",
        "Eighteeth raqamli rentgeni ildiz uchi to'liq yopilganini tasdiqlaydi",
      ],
      ru: [
        "Коффердам полностью изолирует зуб от слюны и защищает дыхательные пути",
        "Апекслокатор и ультразвуковой активатор глубоко дезинфицируют систему каналов",
        "Контрольный снимок Eighteeth подтверждает герметичную пломбировку до верхушки",
      ],
      en: [
        "Rubber-dam Kofferdam keeps treated tooth dry while shielding patient airway",
        "Electronic apex sizing paired with ultrasonic Aktivator canal disinfection",
        "Digital Eighteeth radiograph verifies dense sealing down to root apex",
      ],
    },
  },
  {
    id: "braces",
    slug: "breketlar",
    bookingId: "breketlar",
    poster: ASSETS.posters.bracesDiagnostics,
    sticker: { icon: "crest", variant: "crest" },
    tab: { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
    badge: { uz: "Katalog 08–09 sahifa", ru: "Каталог стр. 08–09", en: "Catalog pp. 08–09" },
    riskTitle: {
      uz: "Hisob-kitobsiz breket qo'yish oqibati",
      ru: "Риски фиксации без расчётов",
      en: "Unmeasured Bracket Placement Risks",
    },
    riskPoints: {
      uz: [
        "Taxminiy yopishtirilgan breket tishlarni teskari tomonga og'dirishi mumkin",
        "Kuch nazorat qilinmasa tish ildizi va bo'g'imga ortiqcha bosim tushadi",
        "Aniq rejasiz boshlangan davolash yillar davomida cho'zilib ovora qiladi",
      ],
      ru: [
        "Примерное позиционирование «на глаз» приводит к перекосу зубной дуги",
        "Неконтролируемая сила дуги перегружает корни и челюстной сустав",
        "Отсутствие цефалометрии затягивает сроки ношения брекетов",
      ],
      en: [
        "Eye-balled placement tilts roots unpredictably and prolongs treatment",
        "Uncalibrated wire tension overloads roots and temporomandibular joints",
        "Without skeletal X-ray tracing, bite corrections frequently relapse",
      ],
    },
    standardTitle: {
      uz: "WebCeph + 4.5 mm + Dinamometr",
      ru: "WebCeph + Калибр 4.5 мм + Динамометр",
      en: "WebCeph + 4.5mm + Dynamometer",
    },
    standardPoints: {
      uz: [
        "WebCeph tizimida jag' burchaklari tahlil qilinib aniq reja tuziladi",
        "Har bir breket 4.5 mm / 4.0 mm maxsus kalibrda o'lchab qo'yiladi",
        "Tortish kuchi dinamometrda o'lchanib, Dr. Abrorbek Usarov nazoratida kuzatiladi",
      ],
      ru: [
        "Цефалометрический анализ WebCeph перед установкой брекет-системы",
        "Точная высота фиксации калибром 4.5 / 4.0 мм на каждый зуб",
        "Контроль силы тяги динамометром и фотоотчёт прогресса каждые 2–3 месяца",
      ],
      en: [
        "Digital WebCeph cephalometric measurement defines skeletal & root goals",
        "Each bracket is seated precisely via intraoral 4.5mm / 4.0mm height gauges",
        "Orthodontic dynamometer calibrates safe archwire tension with documented milestones",
      ],
    },
  },
  {
    id: "crowns",
    slug: "metalkeramika-sirkon",
    bookingId: "metalkeramika-sirkon",
    poster: ASSETS.posters.crownFit,
    sticker: { icon: "gold", variant: "gold" },
    tab: { uz: "Sirkon & Toj", ru: "Коронки и цирконий", en: "Crowns" },
    badge: { uz: "Katalog 13–15 sahifa", ru: "Каталог стр. 13–15", en: "Catalog pp. 13–15" },
    riskTitle: {
      uz: "Noto'g'ri o'rnashgan qoplama xavfi",
      ru: "Проблемы неточного прилегания коронки",
      en: "Ill-Fitting Crown Complications",
    },
    riskPoints: {
      uz: [
        "Toj milkni ezib qo'ysa qon aylanishi buzilib milk ko'kimtir tusga kiradi",
        "Ochiq qolgan chetda bakteriya yig'ilib yomon hid va tish chirishini chaqiradi",
        "Silikon indekssiz ortiqcha charxlash tirik tish to'qimasini zaiflashtiradi",
      ],
      ru: [
        "Глубокое давление на десну нарушает кровоток, вызывая синюшность и кровоточивость",
        "Щель у края коронки провоцирует неприятный запах и вторичный кариес",
        "Избыточная обточка без индекса ослабляет опорный зуб",
      ],
      en: [
        "Over-compressed margins choke gingival blood flow, causing bluish inflamed gums",
        "Open cement gaps collect bacteria, odor, and secondary root decay",
        "Aggressive shaping without depth guides sacrifices healthy core structure",
      ],
    },
    standardTitle: {
      uz: "0.5 mm indeksi + 20 µm biologik fit",
      ru: "Индекс 0.5 мм + точность 20 мкм",
      en: "0.5mm Index + 20 µm Gum-Safe Fit",
    },
    standardPoints: {
      uz: [
        "Silikon indeksi yordamida minimal charxlash va vaqtinchalik himoya qoplamasi",
        "20 µm aniqlikdagi toj cheti milkni ezmasdan biologik chegarada o'tiradi",
        "Dioksidsirkon, Metalkeramika va quyma/steklovolokon shtift bilan tiklash",
      ],
      ru: [
        "Минимальная обработка по силиконовому индексу и обязательные временные коронки",
        "Край с точностью 20 мкм сохраняет здоровое кровообращение и розовый контур десны",
        "Диоксид циркония, металлокерамика, стекловолоконные и литые штифты",
      ],
      en: [
        "Silicone index restricts tooth shaping strictly to conservative 0.5mm tolerances",
        "20 µm precision crown seating prevents gum recession, bleeding, or dark halos",
        "Biocompatible zirconia, metal-ceramic, fiberglass posts, and protective temporaries",
      ],
    },
  },
  {
    id: "hygiene",
    slug: "chistka",
    bookingId: "chistka",
    poster: ASSETS.posters.hygieneAirflow,
    sticker: { icon: "camera", variant: "teal" },
    tab: { uz: "Chistka AirFlow", ru: "Гигиена AirFlow", en: "Hygiene" },
    badge: { uz: "Katalog 17–18 sahifa", ru: "Каталог стр. 17–18", en: "Catalog pp. 17–18" },
    riskTitle: {
      uz: "Indikator va silliqlashsiz chistka",
      ru: "Чистка без индикации и полировки",
      en: "Unverified Cleaning Drawbacks",
    },
    riskPoints: {
      uz: [
        "Ko'rinmas bakterial karash qolib ketsa bir necha haftada yana tosh to'planadi",
        "G'adir-budur qolgan emal yuzasi choy-qahva pigmentini tez shimib oladi",
        "Milk cho'ntaklari tekshirilmasa yashirin parodontit e'tibordan chetda qoladi",
      ],
      ru: [
        "Без индикатора налёта микроплёнка остаётся в труднодоступных зонах",
        "Неполированная поверхность быстро притягивает пигмент и новый камень",
        "Без замера карманов с 6 сторон можно пропустить начальный пародонтит",
      ],
      en: [
        "Hidden biofilm between molars lingers invisibly and hardens rapidly back into tartar",
        "Unpolished enamel roughness attracts tea and coffee staining immediately",
        "Skipping periodontal pocket measurements hides early gum bone loss",
      ],
    },
    standardTitle: {
      uz: "6-Nuqta + Indikator + Polirovka",
      ru: "Замер 6 точек + Индикатор + Полировка",
      en: "6-Point + Dye QC + Polirovka",
    },
    standardPoints: {
      uz: [
        "Har bir tish 6 tomonidan milk cho'ntagi o'lchanib holat aniqlanadi",
        "Boshida va oxirida ikki karra karash indikatori bilan tozalik tekshiriladi",
        "AirFlow + silliq Polirovka bosqichidan so'ng yangi karash yopishishi sekinlashadi",
      ],
      ru: [
        "Замер десневых карманов с 6 сторон каждого зуба до начала процедуры",
        "Двойная проверка индикатором налёта: до очистки и для контроля результата",
        "Деликатный AirFlow и зеркальная Polirovka замедляют образование налёта",
      ],
      en: [
        "Six-point periodontal probing maps gum pocket health prior to hygiene care",
        "Pre- and post-treatment disclosing dye guarantees zero residual plaque remains",
        "AirFlow stain lifting followed by glass-smooth Polirovka delays biofilm adhesion",
      ],
    },
  },
];

export const ClinicalStandardsComparison = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useModalA11y(modalOpen, () => setModalOpen(false));

  const item = COMPARISONS[activeIdx] || COMPARISONS[0];

  return (
    <section className="border-t border-[#478D8B]/15 bg-[#F1F9F8] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="aura-pill-teal">
            {t({ uz: "Katalog dalillari", ru: "Сравнение протоколов", en: "Catalog Evidence" })}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
            {t({
              uz: "Oddiy yondashuv vs",
              ru: "Обычный подход vs",
              en: "Conventional Risk vs",
            })}{" "}
            <span className="font-editorial text-[#2E6A68]">
              {t({
                uz: "Aura Smile standarti",
                ru: "стандарт Aura Smile",
                en: "Aura Smile Standard",
              })}
            </span>
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            {t({
              uz: "Klinik katalogimizdagi real muolaja mezonlarini tanlab taqqoslang va standart varaqani ko'ring.",
              ru: "Выберите направление и сравните клинический протокол из официального каталога клиники.",
              en: "Select a treatment specialty to inspect the diagnostic safeguards documented in our clinical catalog.",
            })}
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {COMPARISONS.map((entry, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                    : "border-[#478D8B]/20 bg-[#F7FBFB] text-brand-ink hover:border-[#478D8B]/50"
                }`}
              >
                {t(entry.tab)}
              </button>
            );
          })}
        </div>

        {/* Comparison Bento Layout */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Risk vs Standard Split Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            <div className="rounded-3xl border border-rose-200/80 bg-[#FFF8F6] p-6 sm:p-7">
              <span className="inline-block rounded-full border border-rose-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-rose-800">
                {t({ uz: "Asorat xavfi", ru: "Риск осложнений", en: "Common Pitfall" })}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-brand-ink">
                {t(item.riskTitle)}
              </h3>
              <ul className="mt-4 space-y-3">
                {(item.riskPoints[lang] || item.riskPoints.uz).map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#478D8B]/25 bg-gradient-to-br from-[#F2FAFA] via-white to-[#FFFBEB] p-6 shadow-sm sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="aura-pill-teal">{t(item.badge)}</span>
                  <DentalSticker icon={item.sticker.icon} variant={item.sticker.variant} size={42} />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#244E4D]">
                  {t(item.standardTitle)}
                </h3>
                <ul className="mt-4 space-y-3">
                  {(item.standardPoints[lang] || item.standardPoints.uz).map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-brand-ink">
                      <ShieldCheckIcon className="mt-1 h-4 w-4 shrink-0 text-[#478D8B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#478D8B]/15 pt-5">
                <button
                  type="button"
                  onClick={() => openBooking({ serviceId: item.bookingId, source: "comparison" })}
                  className="btn-aura-primary px-5 py-2.5 text-xs"
                >
                  {t({ uz: "Qabulga yozilish", ru: "Записаться", en: "Book Treatment" })}
                </button>
                <Link
                  to={localizePath(`/xizmatlar/${item.slug}`, lang)}
                  className="btn-aura-sky px-4 py-2.5 text-xs"
                >
                  {t({ uz: "Batafsil", ru: "Подробнее", en: "Protocol" })} →
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Clickable Catalog Sheet Preview */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#478D8B]/20 bg-[#F4FBFB] p-4 text-left shadow-sm transition-all hover:border-[#478D8B]/50 hover:shadow-card"
            >
              <div className="relative flex-1 overflow-hidden rounded-2xl bg-white p-2">
                <img
                  src={item.poster}
                  alt={t(item.standardTitle)}
                  loading="lazy"
                  className="mx-auto max-h-[340px] w-auto rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs font-bold text-[#377270]">
                <span className="inline-flex items-center gap-2">
                  <CameraIcon className="h-3.5 w-3.5 text-[#478D8B]" />
                  <span>
                    {t({ uz: "Katalog sahifasini kattalashtirish", ru: "Увеличить лист каталога", en: "Zoom catalog page" })}
                  </span>
                </span>
                <span>→</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(item.standardTitle)}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-display text-base font-bold text-brand-ink">
                {t(item.standardTitle)}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-surface-warm text-brand-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <img
              src={item.poster}
              alt={t(item.standardTitle)}
              className="mx-auto max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
