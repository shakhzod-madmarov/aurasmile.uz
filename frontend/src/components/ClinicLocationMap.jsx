import { CLINIC } from "../constants/clinic";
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
    uz: "Yandex Xaritada marshrut",
    ru: "Маршрут в Яндекс Картах",
    en: "Directions on Yandex Maps",
  },
  orgBtn: {
    uz: "Klinika kartasi (Yandex)",
    ru: "Карточка клиники",
    en: "View Yandex Profile",
  },
  hoursLabel: { uz: "Ish vaqti", ru: "Режим работы", en: "Working hours" },
  addressLabel: { uz: "Manzil", ru: "Адрес", en: "Address" },
  phonesLabel: { uz: "24/7 Telefonlar", ru: "Телефоны 24/7", en: "24/7 Phone Lines" },
};

export const ClinicLocationMap = () => {
  const { t } = useLanguage();

  return (
    <section id="manzil" className="py-20 bg-white border-t border-[#478D8B]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="aura-pill-teal">{t(LABELS.eyebrow)}</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-4xl">
            {t(LABELS.title)}
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Info Panel */}
          <div className="aura-card flex flex-col justify-between bg-surface-warm p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-brand-orangeDark">
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {t(LABELS.addressLabel)}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-brand-ink sm:text-lg">
                    {t(CLINIC.address)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-sky bg-brand-skySoft text-brand-ink">
                  <ClockIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {t(LABELS.hoursLabel)}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-emerald-800 sm:text-lg">
                    {t(CLINIC.hours.schedule)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-brand-orangeDark">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {t(LABELS.phonesLabel)}
                  </p>
                  {CLINIC.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="block font-display text-lg font-bold text-brand-ink transition-colors hover:text-brand-orangeDark"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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
          </div>

          {/* Exact Yandex Maps Embed Frame */}
          <div className="aura-photo-frame bg-white lg:col-span-7">
            <div className="flex items-center justify-between rounded-t-xl border-b border-amber-900/10 bg-surface-warm px-5 py-3 text-xs">
              <a
                href={CLINIC.maps.yandexOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-orangeDark hover:underline"
              >
                Aura Smile • Jizzax (Yandex Maps)
              </a>
              <a
                href={CLINIC.maps.yandexHouseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-muted hover:text-brand-ink"
              >
                {t(LABELS.orgBtn)} →
              </a>
            </div>
            <div className="relative h-[380px] w-full overflow-hidden rounded-b-xl sm:h-[420px]">
              <iframe
                src={CLINIC.maps.yandexWidgetSrc}
                title="Aura Smile Jizzakh Yandex Map"
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
