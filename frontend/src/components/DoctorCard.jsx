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
 * service the visitor is currently reading about.
 */
export const DoctorCard = ({ doctor, highlightService = null, headingLevel = "h3" }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const Heading = headingLevel;
  const extras = doctor.extraSkills?.[lang] || doctor.extraSkills?.uz || [];

  return (
    <article
      id={doctor.id}
      className="aura-card flex scroll-mt-28 flex-col overflow-hidden"
    >
      <div className="relative">
        <img
          src={doctor.photo.src}
          srcSet={doctor.photo.srcSet}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          width={doctor.photo.width}
          height={doctor.photo.height}
          alt={`${doctor.name} — ${t(doctor.role)}, Aura Smile Jizzax`}
          loading="lazy"
          decoding="async"
         
          className="aspect-[4/5] w-full bg-[#EEF9F9] object-cover"
        />
        {doctor.experienceYears ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#244E4D] shadow-sm">
            {t(DOCTOR_UI.experience(doctor.experienceYears))}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Heading className="font-display text-xl font-bold text-brand-ink">
          {doctor.name}
        </Heading>
        <p className="mt-0.5 text-sm font-semibold text-[#377270]">
          {t(doctor.role)}
        </p>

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

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {t(doctor.bio)}
        </p>

        {doctor.quote ? (
          <blockquote className="mt-3 border-l-2 border-brand-gold pl-3 font-editorial text-sm text-brand-ink">
            «{t(doctor.quote)}»
          </blockquote>
        ) : null}

        <div className="mt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            {t(DOCTOR_UI.services)}
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {doctor.services.map((slug) => {
              const svc = SERVICE_BY_SLUG[slug];
              if (!svc) return null;
              const active = slug === highlightService;
              return (
                <li key={slug}>
                  <Link
                    to={localizePath(`/xizmatlar/${slug}`, lang)}
                    className={`inline-block rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#478D8B] bg-[#478D8B] text-white"
                        : "border-[#478D8B]/25 bg-[#F1F9F8] text-[#244E4D] hover:border-[#478D8B]"
                    }`}
                  >
                    {t(svc.title)}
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

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          <button
            type="button"
            onClick={() =>
              openBooking({
                source: "doctor",
                doctorId: doctor.id,
                serviceId: highlightService || doctor.services[0],
              })
            }
            className="btn-aura-primary flex-1 justify-center px-5 py-3 text-xs sm:text-sm"
          >
            {t(DOCTOR_UI.bookWith)}
          </button>
          {doctor.instagram ? (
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
