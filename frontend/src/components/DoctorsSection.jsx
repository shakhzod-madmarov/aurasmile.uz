import { useId } from "react";
import { Link } from "react-router-dom";
import { DOCTORS, getDoctorsForService } from "../constants/doctors";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { DoctorCard } from "./DoctorCard";

/**
 * Doctors grid. With `serviceSlug`, shows only the doctors who perform that
 * service (used on service pages); otherwise the whole team.
 */
export const DoctorsSection = ({
  serviceSlug = null,
  showAllLink = false,
  compact = false,
  className = "bg-surface-warm",
}) => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const doctors = serviceSlug ? getDoctorsForService(serviceSlug) : DOCTORS;
  if (doctors.length === 0) return null;

  // Keep card size constant so a service with 1–2 doctors doesn't get oversized portraits.
  const gridCols = doctors.length === 1 ? "max-w-sm" : "sm:grid-cols-2 lg:grid-cols-3";
  // Compact: a swipeable row on phones, five across on desktop.
  const listClass = compact
    ? "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5"
    : `grid gap-6 ${gridCols}`;

  return (
    <section aria-labelledby={headingId} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="aura-pill-teal">
              {serviceSlug
                ? t({ uz: "Bu xizmatni bajaradi", ru: "Эту услугу выполняют", en: "Who performs this" })
                : t({ uz: "Shifokorlarimiz", ru: "Наши врачи", en: "Our doctors" })}
            </span>
            <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {serviceSlug
                ? t({ uz: "Sizni davolaydigan shifokorlar", ru: "Врачи, которые вас примут", en: "The doctors you'll see" })
                : t({ uz: "Tanishing: Aura Smile jamoasi", ru: "Знакомьтесь: команда Aura Smile", en: "Meet the Aura Smile team" })}
            </h2>
            {!serviceSlug ? (
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {t({
                  uz: "Har bir shifokor o'z yo'nalishida ishlaydi. Kerakli xizmatni bosib, uni kim bajarishini ko'ring yoki to'g'ridan-to'g'ri shifokorga yoziling.",
                  ru: "Каждый врач работает в своём направлении. Нажмите на услугу, чтобы узнать подробнее, или запишитесь сразу к нужному врачу.",
                  en: "Each doctor works in their own field. Tap a service to learn more, or book directly with the doctor you want.",
                })}
              </p>
            ) : null}
          </div>
          {showAllLink ? (
            <Link to={localizePath("/shifokorlar", lang)} className="btn-aura-gold self-start md:self-auto">
              {t({ uz: "Barcha shifokorlar", ru: "Все врачи", en: "All doctors" })} →
            </Link>
          ) : null}
        </header>

        <ul className={listClass}>
          {doctors.map((doc) => (
            <li key={doc.id} className={compact ? "flex w-[68%] shrink-0 snap-start sm:w-auto" : "flex"}>
              <DoctorCard doctor={doc} highlightService={serviceSlug} compact={compact} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
