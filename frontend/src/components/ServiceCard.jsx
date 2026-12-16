import { Link } from "react-router-dom";
import { ASSETS } from "../assets/assets";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { PhotoSealSticker } from "./DentalSticker";
import { Interactive3DTilt } from "./Interactive3DTilt";
import { ServiceIcon } from "./MedicalIcons";

const PROTOCOL_TAG = {
  uz: "PROTOKOL",
  ru: "ПРОТОКОЛ",
  en: "PROTOCOL",
};

/**
 * Reusable 3D-tilted treatment summary card shared by Home and Services pages.
 */
export const ServiceCard = ({ service, index, variant = "compact", bookingSource = "home-card" }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const detailPath = localizePath(`/xizmatlar/${service.slug}`, lang);
  const titleText = t(service.title);
  const HeadingTag = "h3";

  return (
    <Interactive3DTilt>
      <article className="group aura-card flex h-full flex-col overflow-hidden">
        <Link
          to={detailPath}
          className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#EEF9F9] via-white to-[#FFF8D8]/60 p-1.5 pb-0"
        >
          <img
            src={ASSETS.treatments[service.imageKey]}
            alt={titleText}
            loading="lazy"
            decoding="async"
            className="aura-photo-img h-full w-full rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute left-3 top-3 z-10">
            <PhotoSealSticker
              title={service.stickerLabel || t(service.badge)}
              sub={`0${index + 1} • ${PROTOCOL_TAG[lang] || PROTOCOL_TAG.uz}`}
              tone={index % 2 === 0 ? "teal" : "gold"}
            />
          </div>
        </Link>

        <div className={`flex flex-1 flex-col justify-between ${variant === "detailed" ? "p-6" : "p-5"}`}>
          <div>
            <div className="flex items-start gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8BBFBD]/40 bg-[#EEF9F9] text-[#377270]">
                <ServiceIcon name={service.iconName} className="h-5 w-5" />
              </span>
              <HeadingTag
                className={`font-display font-bold leading-snug text-brand-ink ${
                  variant === "detailed" ? "text-xl" : "text-[17px]"
                }`}
              >
                <Link to={detailPath} className="transition-colors hover:text-[#377270]">
                  {titleText}
                </Link>
              </HeadingTag>
            </div>

            <p className={`mt-2.5 leading-relaxed text-ink-muted ${variant === "detailed" ? "text-sm" : "text-xs sm:text-[13px]"}`}>
              {t(service.shortDesc)}
            </p>

            {variant === "detailed" && (
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full border border-[#8BBFBD]/55 bg-[#EEF9F9] px-3 py-1 text-[#244E4D]">
                  {t(service.duration)}
                </span>
                <span className="rounded-full border border-[#478D8B]/15 bg-surface-warm px-3 py-1 text-brand-ink">
                  {t(service.warrantyNote)}
                </span>
              </div>
            )}
          </div>

          {variant === "detailed" ? (
            <div className="mt-6 flex gap-2.5 border-t border-[#478D8B]/10 pt-5">
              <Link to={detailPath} className="btn-aura-gold flex-1 justify-center py-2.5 text-xs">
                {t(UI_COPY.sections.detailsBtn)}
              </Link>
              <button
                type="button"
                onClick={() => openBooking({ serviceId: service.bookingId, source: bookingSource })}
                className="btn-aura-primary flex-1 justify-center py-2.5 text-xs"
              >
                {t(UI_COPY.nav.bookBtn)}
              </button>
            </div>
          ) : (
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#478D8B]/10 pt-4">
              <Link
                to={detailPath}
                className="text-xs font-bold text-[#377270] transition-colors hover:text-brand-orangeDark"
              >
                {t(UI_COPY.sections.detailsBtn)} →
              </Link>
              <button
                type="button"
                onClick={() => openBooking({ serviceId: service.bookingId, source: bookingSource })}
                className="rounded-full border border-brand-orange/25 bg-brand-cream/40 px-3.5 py-1 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-orangeDark hover:bg-brand-orangeDark hover:text-white"
              >
                {t(UI_COPY.nav.bookBtn)}
              </button>
            </div>
          )}
        </div>
      </article>
    </Interactive3DTilt>
  );
};
