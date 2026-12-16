import { useId, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { CLINIC_ROOMS } from "../constants/clinicRooms";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

export const ClinicTourShowcase = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);
  const headingId = useId();

  const activeRoom = CLINIC_ROOMS[activeIndex] || CLINIC_ROOMS[0];
  const cityLabel = CLINIC.addressParts.locality[lang] || CLINIC.addressParts.locality.uz;
  const streetLabel = CLINIC.addressParts.streetAddress[lang] || CLINIC.addressParts.streetAddress.uz;

  return (
    <section aria-labelledby={headingId} className="aura-mesh-bg py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-amber-900/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="aura-pill-teal">
              {cityLabel} • {streetLabel}
            </span>
            <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({ uz: "Klinikamizning", ru: "Реальные", en: "Inside Our" })}{" "}
              <span className="font-editorial text-[#2E6A68]">
                {t({ uz: "real kabinetlari", ru: "кабинеты клиники", en: "Jizzakh suites" })}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openBooking({ source: "tour" })}
            className="btn-aura-primary self-start"
          >
            {t({ uz: "Tashrif belgilash", ru: "Записаться на визит", en: "Schedule a Visit" })}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Active Room Photo */}
          <div className="min-w-0 lg:col-span-7">
            <figure className="aura-photo-frame m-0 bg-white">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                <img
                  src={activeRoom.image}
                  alt={t(activeRoom.title)}
                  decoding="async"
                  className="aura-photo-img h-full w-full object-cover object-center transition-all duration-500"
                />
              </div>
              <figcaption className="px-4 py-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#478D8B]">
                  {t(activeRoom.badge)}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-brand-ink sm:text-xl">
                  {t(activeRoom.title)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{t(activeRoom.desc)}</p>
              </figcaption>
            </figure>
          </div>

          {/* Room Selector List */}
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {CLINIC_ROOMS.map((room, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? "border-[#478D8B]/60 bg-gradient-to-r from-[#EEF9F9] via-white to-[#FFF8D8]/70 shadow-card"
                      : "border-[#478D8B]/15 bg-white/85 hover:bg-white"
                  }`}
                >
                  <img
                    src={room.image}
                    alt={t(room.title)}
                    className="aura-photo-img h-16 w-20 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#478D8B]">
                      <span>0{idx + 1}</span>
                      <span>• {t(room.badge)}</span>
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-brand-ink">
                      {t(room.title)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
