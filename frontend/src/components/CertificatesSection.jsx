import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ALL_CERTIFICATES } from "../constants/doctors";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { PosterLightboxModal } from "./PosterLightboxModal";

/**
 * Doctors' course certificates as a photo grid; each opens full-size in the lightbox.
 */
export const CertificatesSection = ({ className = "bg-surface-warm", showDoctorLink = true }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const [open, setOpen] = useState(null);

  if (ALL_CERTIFICATES.length === 0) return null;

  return (
    <section id="sertifikatlar" aria-labelledby={headingId} className={`scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-2xl">
          <span className="aura-pill-teal">
            {t({ uz: "Malaka oshirish", ru: "Повышение квалификации", en: "Ongoing training" })}
          </span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
            {t({ uz: "Shifokorlarimiz sertifikatlari", ru: "Сертификаты наших врачей", en: "Our doctors' certificates" })}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {t({
              uz: "Shifokorlarimiz o'qishdan to'xtamaydi: malaka oshirish kurslarida breket, vinir, toj va restavratsiyaning yangi usullarini o'rganib keladi. Asl nusxalarini klinikada ko'rishingiz mumkin.",
              ru: "Наши врачи продолжают учиться: на курсах повышения квалификации осваивают новые методы в брекетах, винирах, коронках и реставрации. Оригиналы можно увидеть в клинике.",
              en: "Our doctors keep learning, taking courses on new techniques for braces, veneers, crowns and restorations. You can see the originals at the clinic.",
            })}
          </p>
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CERTIFICATES.map((c) => (
            <li key={c.slug}>
              <figure className="aura-card group flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className="block overflow-hidden bg-[#F4F1EA]"
                  aria-label={`${t(c.title)} — ${t({ uz: "kattalashtirish", ru: "увеличить", en: "enlarge" })}`}
                >
                  <img
                    src={c.thumb}
                    width={640}
                    height={480}
                    alt={`${c.doctorName}: ${t(c.title)}, ${c.issuer}, ${c.year}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#377270]">
                    {c.issuer} · {c.year}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-ink">{t(c.title)}</p>
                  {showDoctorLink ? (
                    <Link
                      to={`${localizePath("/shifokorlar", lang)}#${c.doctorId}`}
                      className="mt-auto pt-3 text-xs font-semibold text-ink-muted hover:text-[#377270]"
                    >
                      {c.doctorName}
                    </Link>
                  ) : null}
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
