import { useId, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { CLINIC_ROOMS } from "../constants/clinicRooms";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

const NAV_LABELS = {
  prev: { uz: "Oldingi rasm", ru: "Предыдущее фото", en: "Previous photo" },
  next: { uz: "Keyingi rasm", ru: "Следующее фото", en: "Next photo" },
  thumbs: { uz: "Klinika rasmlari", ru: "Фотографии клиники", en: "Clinic photos" },
};

export const ClinicTourShowcase = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);
  const headingId = useId();
  const total = CLINIC_ROOMS.length;

  const activeRoom = CLINIC_ROOMS[activeIndex] || CLINIC_ROOMS[0];
  const cityLabel = CLINIC.addressParts.locality[lang] || CLINIC.addressParts.locality.uz;
  const streetLabel = CLINIC.addressParts.streetAddress[lang] || CLINIC.addressParts.streetAddress.uz;

  const go = (delta) => setActiveIndex((i) => (i + delta + total) % total);

  return (
    <section aria-labelledby={headingId} className="aura-mesh-bg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col justify-between gap-4 border-b border-[#478D8B]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="aura-pill-teal">
              {cityLabel} • {streetLabel}
            </span>
            <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({ uz: "Klinikamizning", ru: "Реальные", en: "Inside Our" })}{" "}
              <span className="font-editorial text-[#2E6A68]">
                {t({ uz: "haqiqiy kabinetlari", ru: "кабинеты клиники", en: "Jizzakh clinic" })}
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {t({
                uz: "Hech qanday stok rasm yo'q — bular Aura Smile klinikasining o'zi. Tashrifdan oldin qayerga kelishingizni ko'ring.",
                ru: "Никаких стоковых фото — это настоящая клиника Aura Smile. Посмотрите, куда вы придёте, ещё до визита.",
                en: "No stock photos — this is the real Aura Smile clinic. See exactly where you are coming before your visit.",
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openBooking({ source: "tour" })}
            className="btn-aura-primary self-start md:self-auto"
          >
            {t({ uz: "Tashrif belgilash", ru: "Записаться на визит", en: "Schedule a Visit" })}
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <figure className="aura-photo-frame m-0 min-w-0 bg-white lg:col-span-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EEF9F9]">
              <img
                key={activeRoom.id}
                src={activeRoom.image}
                srcSet={activeRoom.srcSet}
                sizes="(min-width: 1024px) 760px, 100vw"
                width={activeRoom.width}
                height={activeRoom.height}
                alt={t(activeRoom.title)}
                decoding="async"
                className="aura-photo-img h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#132929]/80 px-3 py-1 text-xs font-bold tabular-nums text-white">
                  {activeIndex + 1} / {total}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t(NAV_LABELS.prev)}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/95 text-lg font-bold text-brand-ink shadow-md transition hover:bg-white"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t(NAV_LABELS.next)}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/95 text-lg font-bold text-brand-ink shadow-md transition hover:bg-white"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
            <figcaption className="px-3 py-4 sm:px-4" aria-live="polite">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#377270]">
                {t(activeRoom.badge)}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-brand-ink sm:text-xl">
                {t(activeRoom.title)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{t(activeRoom.desc)}</p>
            </figcaption>
          </figure>

          <ul
            aria-label={t(NAV_LABELS.thumbs)}
            className="no-scrollbar -mx-4 flex min-w-0 snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:col-span-4 lg:grid-cols-2 lg:content-start"
          >
            {CLINIC_ROOMS.map((room, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={room.id} className="w-36 shrink-0 snap-start sm:w-auto">
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-label={t(room.title)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group block w-full overflow-hidden rounded-2xl border-2 bg-white text-left transition-all ${
                      selected
                        ? "border-[#478D8B] shadow-card"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={room.image}
                      srcSet={room.srcSet}
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 144px"
                      width={room.width || 768}
                      height={room.height || 1024}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aura-photo-img aspect-[4/3] w-full object-cover"
                    />
                    <span className="block truncate px-2.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#377270]">
                      {t(room.badge)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
