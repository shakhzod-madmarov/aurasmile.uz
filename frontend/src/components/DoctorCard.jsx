import { Link } from "react-router-dom";
import { DOCTOR_UI } from "../constants/doctors";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const SERVICE_BY_SLUG = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

/**
 * One doctor: portrait, role, education, experience, short bio and the services
 * they perform (each linking to its service page). `highlightService` marks the
 * service the visitor is currently reading about. `compact` is the short
 * version for overview sections: photo, name, role, top services, booking.
 */
export const DoctorCard = ({ doctor, highlightService = null, headingLevel = "h3", compact = false }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const Heading = headingLevel;
  const extras = compact ? [] : doctor.extraSkills?.[lang] || doctor.extraSkills?.uz || [];
  const serviceSlugs = compact ? doctor.services.slice(0, 3) : doctor.services;

  return (
    <article
      id={doctor.id}
      className="aura-card flex w-full scroll-mt-28 flex-col overflow-hidden"
    >
      <div className="relative">
        <img
          src={doctor.photo.src}
          srcSet={doctor.photo.srcSet}
          sizes={compact ? "(min-width: 1024px) 240px, (min-width: 640px) 33vw, 70vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          width={doctor.photo.width}
          height={doctor.photo.height}
          alt={`${doctor.name} — ${t(doctor.role)}, Aura Smile Jizzax`}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full bg-[#EEF9F9] object-cover"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {doctor.experienceYears ? (
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#244E4D] shadow-sm">
              {t(DOCTOR_UI.experience(doctor.experienceYears))}
            </span>
          ) : null}
          {doctor.female ? (
            <span className="rounded-full bg-[#9C3D6B] px-3 py-1 text-xs font-bold text-white shadow-sm">
              {t(DOCTOR_UI.femaleBadge)}
            </span>
          ) : null}
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5 sm:p-6"}`}>
        <Heading className={`font-display font-bold text-brand-ink ${compact ? "text-base leading-snug" : "text-xl"}`}>
          {compact ? (
            <Link to={`${localizePath("/shifokorlar", lang)}#${doctor.id}`} className="hover:text-[#377270]">
              {doctor.name}
            </Link>
          ) : (
            doctor.name
          )}
        </Heading>
        <p className={`mt-0.5 font-semibold text-[#377270] ${compact ? "text-xs" : "text-sm"}`}>
          {t(doctor.role)}
        </p>

        {compact ? null : (
        <dl className="mt-3 space-y-1 text-xs text-ink-muted">
          <div className="flex gap-1.5">
            <dt className="sr-only">{t({ uz: "Ta'lim", ru: "Образование", en: "Education" })}</dt>
            <dd>🎓 {t(doctor.education)}</dd>
          </div>
          {doctor.workedIn ? (
            <div className="flex gap-1.5">
              <dt className="sr-only">{t({ uz: "Ish joyi", ru: "Работал", en: "Practised in" })}</dt>
              <dd>📍 {t(doctor.workedIn)}</dd>
            </div>
          ) : null}
        </dl>
        )}

        {compact ? null : (
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {t(doctor.bio)}
          </p>
        )}

        {doctor.quote && !compact ? (
          <blockquote className="mt-3 border-l-2 border-brand-gold pl-3 font-editorial text-sm text-brand-ink">
            «{t(doctor.quote)}»
          </blockquote>
        ) : null}

        <div className={compact ? "mt-3" : "mt-4"}>
          {compact ? null : (
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              {t(DOCTOR_UI.services)}
            </p>
          )}
          <ul className={`flex flex-wrap gap-1.5 ${compact ? "" : "mt-2"}`}>
            {serviceSlugs.map((slug) => {
              const svc = SERVICE_BY_SLUG[slug];
              if (!svc) return null;
              const active = slug === highlightService;
              return (
                <li key={slug}>
                  <Link
                    to={localizePath(`/xizmatlar/${slug}`, lang)}
                    className={`inline-block rounded-full border font-semibold transition-colors ${
                      compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
                    } ${
                      active
                        ? "border-[#478D8B] bg-[#478D8B] text-white"
                        : "border-[#478D8B]/25 bg-[#F1F9F8] text-[#244E4D] hover:border-[#478D8B]"
                    }`}
                  >
                    {compact ? t(svc.shortTitle) : t(svc.title)}
                  </Link>
                </li>
              );
            })}
            {extras.map((label) => (
              <li key={label}>
                <span className="inline-block rounded-full border border-[#478D8B]/25 bg-[#F1F9F8] px-2.5 py-1 text-xs font-semibold text-[#244E4D]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {!compact && doctor.certificates?.length ? (
          <a
            href="#sertifikatlar"
            className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#377270] underline-offset-2 hover:underline"
          >
            🏅 {t(DOCTOR_UI.certificates(doctor.certificates.length))} →
          </a>
        ) : null}

        <div className={`mt-auto flex flex-wrap items-center gap-3 ${compact ? "pt-4" : "pt-5"}`}>
          <button
            type="button"
            onClick={() =>
              openBooking({
                source: "doctor",
                doctorId: doctor.id,
                serviceId: highlightService || doctor.services[0],
              })
            }
            className={`btn-aura-primary flex-1 justify-center text-xs ${compact ? "px-3 py-2.5" : "px-5 py-3 sm:text-sm"}`}
          >
            {compact ? t(DOCTOR_UI.bookShort) : t(DOCTOR_UI.bookWith)}
          </button>
          {doctor.instagram && !compact ? (
            <a
              href={doctor.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#377270] underline-offset-2 hover:underline"
            >
              Instagram
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};
