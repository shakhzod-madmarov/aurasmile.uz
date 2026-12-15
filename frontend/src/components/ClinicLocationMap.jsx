import { useId } from "react";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { ClockIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "./MedicalIcons";

const LABELS = {
  eyebrow: {
    uz: "Jizzaxdagi manzilimiz",
    ru: "Наш адрес в Джизаке",
    en: "Clinic Location in Jizzakh",
  },
  title: {
    uz: "Aura Smile — Toshloq MFY, Gavhar ko'chasi, 85",
    ru: "Aura Smile — г. Джизак, ул. Гавхар, 85",
    en: "Aura Smile — 85 Gavhar St, Tashlak MFY",
  },
  routeBtn: {
    uz: "Yandex marshrut",
    ru: "Маршрут Яндекс",
    en: "Yandex Directions",
  },
  googleBtn: {
    uz: "Google Maps",
    ru: "Google Карты",
    en: "Google Maps",
  },
  twoGisBtn: {
    uz: "2GIS Jizzax",
    ru: "2GIS Джизак",
    en: "2GIS Jizzakh",
  },
  orgBtn: {
    uz: "Klinika kartasi (Yandex)",
    ru: "Карточка клиники",
    en: "View Yandex Profile",
  },
  hoursLabel: { uz: "Ish vaqti", ru: "Режим работы", en: "Working hours" },
  addressLabel: { uz: "Manzil", ru: "Адрес", en: "Address" },
  landmarksLabel: {
    uz: "Mo'ljal va jamoat transporti",
    ru: "Ориентиры и транспорт",
    en: "Landmarks & Transit",
  },
  phonesLabel: { uz: "24/7 Telefonlar", ru: "Телефоны 24/7", en: "24/7 Phone Lines" },
};

export const ClinicLocationMap = () => {
  const { t } = useLanguage();
  const headingId = useId();

  return (
    <section id="manzil" aria-labelledby={headingId} className="border-t border-[#478D8B]/15 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="aura-pill-teal">{t(LABELS.eyebrow)}</span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-4xl">
            {t(LABELS.title)}
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Semantic Address & Transit Panel */}
          <div className="aura-card flex flex-col justify-between bg-surface-warm p-6 sm:p-8 lg:col-span-5">
            <address className="not-italic">
              <dl className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-brand-orangeDark">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {t(LABELS.addressLabel)}
                    </dt>
                    <dd className="mt-1 font-display text-base font-bold text-brand-ink sm:text-lg">
                      {t(CLINIC.address)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#8BBFBD]/60 bg-[#EEF9F9] text-[#244E4D]">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {t(LABELS.landmarksLabel)}
                    </dt>
                    <dd className="mt-1 text-xs font-medium leading-relaxed text-ink-muted sm:text-[13px]">
                      {t(CLINIC.landmarks)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-sky bg-brand-skySoft text-brand-ink">
                    <ClockIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {t(LABELS.hoursLabel)}
                    </dt>
                    <dd className="mt-1 font-display text-base font-bold text-emerald-800 sm:text-lg">
                      <time dateTime="Mo-Su 00:00-24:00">{t(CLINIC.hours.schedule)}</time>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-brand-orangeDark">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {t(LABELS.phonesLabel)}
                    </dt>
                    <dd className="mt-1 space-y-1.5">
                      {CLINIC.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={phone.href}
                          className="block font-display text-lg font-bold text-brand-ink transition-colors hover:text-brand-orangeDark"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </address>

            <div className="mt-8 space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={CLINIC.maps.yandexRouteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aura-primary w-full text-center text-xs"
                >
                  <MapPinIcon className="h-4 w-4" />
                  <span>{t(LABELS.routeBtn)}</span>
                </a>
                <a
                  href={CLINIC.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aura-sky w-full text-center text-xs"
                >
                  <TelegramIcon className="h-4 w-4" />
                  <span>{CLINIC.social.telegramHandle}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={CLINIC.maps.googleRouteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#478D8B]/25 bg-white px-3 py-2 text-[11px] font-semibold text-brand-ink transition-colors hover:border-[#478D8B] hover:bg-[#F3FAFA] sm:px-4 sm:text-xs"
                >
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#377270]" />
                  <span>{t(LABELS.googleBtn)}</span>
                </a>
                <a
                  href={CLINIC.maps.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#478D8B]/25 bg-white px-3 py-2 text-[11px] font-semibold text-brand-ink transition-colors hover:border-[#478D8B] hover:bg-[#F3FAFA] sm:px-4 sm:text-xs"
                >
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#377270]" />
                  <span>{t(LABELS.twoGisBtn)}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Exact Yandex Maps Embed Frame */}
          <figure className="aura-photo-frame m-0 bg-white lg:col-span-7">
            <div className="flex items-center justify-between rounded-t-xl border-b border-amber-900/10 bg-surface-warm px-5 py-3 text-xs">
              <a
                href={CLINIC.maps.yandexOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-orangeDark hover:underline"
              >
                {t(LABELS.orgBtn)}
              </a>
              <a
                href={CLINIC.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-muted hover:text-brand-ink"
              >
                {CLINIC.geo.lat}, {CLINIC.geo.lng} • {t(LABELS.googleBtn)} →
              </a>
            </div>
            <div className="relative h-[380px] w-full overflow-hidden rounded-b-xl sm:h-[420px]">
              <iframe
                src={CLINIC.maps.yandexWidgetSrc}
                title={t(UI_COPY.footer.mapFrameTitle)}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            </div>
            <figcaption className="sr-only">{t(CLINIC.landmarks)}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
