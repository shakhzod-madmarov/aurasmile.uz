import { Link } from "react-router-dom";
import { DOCTOR_UI } from "../constants/doctors";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const SERVICE_BY_SLUG = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

const Detail = ({ label, children }) => (
  <div>
    <dt className="text-sm text-ink-muted">{label}</dt>
    <dd className="text-sm font-semibold text-brand-ink">{children}</dd>
  </div>
);

/**
 * One doctor. `compact` shows photo, name, role and a booking button; the full
 * card adds experience, education, bio and the services they perform.
 */
export const DoctorCard = ({ doctor, highlightService = null, compact = false }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const extras = doctor.extraSkills?.[lang] || doctor.extraSkills?.uz || [];

  return (
    <article id={doctor.id} className="aura-card flex w-full scroll-mt-28 flex-col overflow-hidden">
      <img
        src={doctor.photo.src}
        srcSet={doctor.photo.srcSet}
        sizes={
          compact
            ? "(min-width: 1024px) 240px, (min-width: 640px) 33vw, 70vw"
            : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        }
        width={doctor.photo.width}
        height={doctor.photo.height}
        alt={`${doctor.name}, ${t(doctor.role)}, Aura Smile Jizzax`}
        loading="lazy"
        decoding="async"
        className="aspect-[4/5] w-full bg-surface-mist object-cover"
      />

      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5 sm:p-6"}`}>
        <h3 className={`font-display font-bold leading-snug text-brand-ink ${compact ? "text-base" : "text-xl"}`}>
          {compact ? (
            <Link to={`${localizePath("/shifokorlar", lang)}#${doctor.id}`} className="hover:text-brand-tealDark">
              {doctor.name}
            </Link>
          ) : (
            doctor.name
          )}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{t(doctor.role)}</p>
        {doctor.female ? (
          <p className="mt-1 text-sm font-semibold text-brand-tealDark">{t(DOCTOR_UI.femaleBadge)}</p>
        ) : null}

        {compact ? null : (
          <>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">{t(doctor.bio)}</p>

            <dl className="mt-4 space-y-3">
              {doctor.experienceYears ? (
                <Detail label={t(DOCTOR_UI.experienceLabel)}>{t(DOCTOR_UI.experience(doctor.experienceYears))}</Detail>
              ) : null}
              <Detail label={t(DOCTOR_UI.educationLabel)}>{t(doctor.education)}</Detail>
              <Detail label={t(DOCTOR_UI.services)}>
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {doctor.services.map((slug) => (
                    <li key={slug}>
                      <Link
                        to={localizePath(`/xizmatlar/${slug}`, lang)}
                        className="text-brand-tealDark underline decoration-brand-teal/40 underline-offset-4 hover:decoration-brand-tealDark"
                      >
                        {t(SERVICE_BY_SLUG[slug].shortTitle)}
                      </Link>
                    </li>
                  ))}
                  {extras.map((label) => (
                    <li key={label}>{label}</li>
                  ))}
                </ul>
              </Detail>
            </dl>

            {doctor.instagram ? (
              <a href={doctor.instagram} target="_blank" rel="noopener noreferrer" className="link-action mt-1 self-start">
                Instagram
              </a>
            ) : null}
          </>
        )}

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() =>
              openBooking({
                source: "doctor",
                doctorId: doctor.id,
                serviceId: highlightService || doctor.services[0],
              })
            }
            className="btn-aura-secondary w-full !px-4"
          >
            {t(DOCTOR_UI.book)}
          </button>
        </div>
      </div>
    </article>
  );
};
