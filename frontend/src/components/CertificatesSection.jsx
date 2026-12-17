import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ALL_CERTIFICATES } from "../constants/doctors";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { PosterLightboxModal } from "./PosterLightboxModal";

/**
 * Doctors' course certificates as a photo grid; each opens full-size in the lightbox.
 */
export const CertificatesSection = ({ className = "bg-surface-mist" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const [open, setOpen] = useState(null);

  if (ALL_CERTIFICATES.length === 0) return null;

  return (
    <section id="sertifikatlar" aria-labelledby={headingId} className={`scroll-mt-24 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="section-title">
          {t({ uz: "Shifokorlarimiz sertifikatlari", ru: "Сертификаты наших врачей", en: "Our doctors' certificates" })}
        </h2>
        <p className="section-lead">
          {t({
            uz: "Breket, vinir, toj va restavratsiya bo'yicha kurslar. Asl nusxalarini klinikada ko'rishingiz mumkin.",
            ru: "Курсы по брекетам, винирам, коронкам и реставрации. Оригиналы можно увидеть в клинике.",
            en: "Courses in braces, veneers, crowns and restorations. You can see the originals at the clinic.",
          })}
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CERTIFICATES.map((c) => (
            <li key={c.slug}>
              <figure className="aura-card flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className="block overflow-hidden bg-surface-mist"
                  aria-label={`${t(c.title)} — ${t({ uz: "kattalashtirish", ru: "увеличить", en: "enlarge" })}`}
                >
                  <img
                    src={c.thumb}
                    width={640}
                    height={480}
                    alt={`${c.doctorName}: ${t(c.title)}, ${c.issuer}, ${c.year}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
                <figcaption className="flex flex-1 flex-col p-4">
                  <p className="text-base font-semibold leading-snug text-brand-ink">{t(c.title)}</p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {c.issuer}, {c.year}
                  </p>
                                      <Link
                      to={`${localizePath("/shifokorlar", lang)}#${c.doctorId}`}
                      className="link-action mt-auto self-start"
                    >
                      {c.doctorName}
                    </Link>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <PosterLightboxModal
        isOpen={Boolean(open)}
        onClose={() => setOpen(null)}
        title={open ? `${open.doctorName} — ${t(open.title)}` : ""}
        src={open?.src}
        alt={open ? `${open.doctorName}: ${t(open.title)}, ${open.issuer}, ${open.year}` : ""}
      />
    </section>
  );
};
