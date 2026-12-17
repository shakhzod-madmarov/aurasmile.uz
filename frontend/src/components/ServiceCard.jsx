import { Link } from "react-router-dom";
import { ASSETS } from "../assets/assets";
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
    <article className="aura-card flex h-full flex-col overflow-hidden">
      <Link to={detailPath} tabIndex={-1} aria-hidden="true">
        <img
          src={ASSETS.treatments[service.imageKey]}
          alt=""
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-brand-ink">
          <Link to={detailPath} className="hover:text-brand-tealDark">
            {t(service.title)}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(service.shortDesc)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-4">
          <Link to={detailPath} className="link-action">
            {t(UI_COPY.sections.detailsBtn)}
          </Link>
          <button
            type="button"
            onClick={() => openBooking({ serviceId: service.bookingId, source: bookingSource })}
            className="link-action !text-brand-orangeAction"
          >
            {t(UI_COPY.nav.bookBtn)}
          </button>
        </div>
      </div>
    </article>
  );
};
