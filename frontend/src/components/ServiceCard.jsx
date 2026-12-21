import { Link } from "react-router-dom";
import { ASSETS, treatmentSrcSet } from "../assets/assets";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/** Treatment card used on Home and Services. */
export const ServiceCard = ({ service, bookingSource }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const detailPath = localizePath(`/xizmatlar/${service.slug}`, lang);

  return (
    <article className="aura-card relative flex h-full flex-col overflow-hidden">
      <img
        src={ASSETS.treatments[service.imageKey]}
        srcSet={treatmentSrcSet(service.imageKey)}
        sizes="(min-width: 1280px) 392px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, calc(100vw - 32px)"
        alt={t(service.imageAlt)}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-brand-ink">
          <Link to={detailPath} className="hover:text-brand-tealDark after:absolute after:inset-0">
            {t(service.title)}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(service.shortDesc)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-4">
          <span className="link-action" aria-hidden="true">
            {t(UI_COPY.sections.detailsBtn)}
          </span>
          <button
            type="button"
            onClick={() => openBooking({ serviceId: service.bookingId, source: bookingSource })}
            aria-label={`${t(UI_COPY.nav.bookBtn)} — ${t(service.title)}`}
            className="link-action relative !text-brand-orangeAction"
          >
            {t(UI_COPY.nav.bookBtn)}
          </button>
        </div>
      </div>
    </article>
  );
};
