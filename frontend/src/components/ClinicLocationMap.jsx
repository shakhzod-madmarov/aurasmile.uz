import { useId } from "react";
import { CLINIC } from "../constants/clinic";
import { useLanguage } from "../context/LanguageContext";
import { LazyYandexMap } from "./LazyYandexMap";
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
  reviewsBtn: {
    uz: "Yandex'da sharhlar",
    ru: "Отзывы в Яндексе",
    en: "Reviews on Yandex",
  },
  orgBtn: {
    uz: "Yandex Xaritada ochish",
    ru: "Открыть в Яндекс Картах",
    en: "Open in Yandex Maps",
  },
  hoursLabel: { uz: "Ish vaqti", ru: "Режим работы", en: "Working hours" },
  addressLabel: { uz: "Manzil", ru: "Адрес", en: "Address" },
  landmarksLabel: {
    uz: "Mo'ljal",
    ru: "Ориентир",
    en: "Landmark",
  },
  phonesLabel: { uz: "Telefon, 24/7", ru: "Телефон, 24/7", en: "Phone, 24/7" },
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
          <div className="aura-card flex min-w-0 flex-col justify-between bg-surface-warm p-5 sm:p-8 lg:col-span-5">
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
                {[
                  { href: CLINIC.maps.yandexOrgUrl, label: LABELS.orgBtn },
                  { href: CLINIC.maps.yandexReviewsUrl, label: LABELS.reviewsBtn },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#478D8B]/25 bg-white px-3 py-2 text-center text-[11px] font-semibold text-brand-ink transition-colors hover:border-[#478D8B] hover:bg-[#F3FAFA] sm:px-4 sm:text-xs"
                  >
                    <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#377270]" />
                    <span>{t(l.label)}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Exact Yandex Maps Embed Frame */}
          <figure className="aura-photo-frame m-0 min-w-0 bg-white lg:col-span-7">
            <div className="relative h-[320px] w-full overflow-hidden rounded-xl sm:h-[400px] lg:h-full lg:min-h-[460px]">
              <LazyYandexMap />
            </div>
            <figcaption className="sr-only">{t(CLINIC.landmarks)}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
