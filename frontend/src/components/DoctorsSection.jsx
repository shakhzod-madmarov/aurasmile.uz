import { useId } from "react";
import { Link } from "react-router-dom";
import { DOCTORS, getDoctorsForService } from "../constants/doctors";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { DoctorCard } from "./DoctorCard";

/**
 * Doctors grid. With `serviceSlug`, shows only the doctors who perform that
 * service (used on service pages); otherwise the whole team. `compact` is the
 * short version for overview pages and links on to the doctors page.
 * `hideTitle` keeps the heading for screen readers only.
 */
export const DoctorsSection = ({ serviceSlug = null, compact = false, hideTitle = false, className = "bg-surface-mist" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const doctors = serviceSlug ? getDoctorsForService(serviceSlug) : DOCTORS;
  if (doctors.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className={`py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={hideTitle ? "sr-only" : "flex flex-wrap items-end justify-between gap-x-6 gap-y-1"}>
          <h2 id={headingId} className="section-title">
            {serviceSlug
              ? t({ uz: "Bu xizmatni bajaradigan shifokorlar", ru: "Врачи, которые оказывают эту услугу", en: "Doctors who provide this treatment" })
              : t({ uz: "Shifokorlarimiz", ru: "Наши врачи", en: "Our doctors" })}
          </h2>
          {compact ? (
            <Link to={localizePath("/shifokorlar", lang)} className="link-action">
              {t({ uz: "Barcha shifokorlar", ru: "Все врачи", en: "All doctors" })}
            </Link>
          ) : null}
        </div>

        {/* Compact is a swipeable row on phones and five across on desktop. */}
        <ul
          className={
            compact
              ? "no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5"
              : `grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${hideTitle ? "" : "mt-6"}`
          }
        >
          {doctors.map((doctor) => (
            <li key={doctor.id} className={compact ? "flex w-[68%] shrink-0 snap-start sm:w-auto" : "flex"}>
              <DoctorCard doctor={doctor} highlightService={serviceSlug} compact={compact} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
