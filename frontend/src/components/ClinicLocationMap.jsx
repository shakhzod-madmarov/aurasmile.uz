import { useId } from "react";
import { CLINIC } from "../constants/clinic";
import { useLanguage } from "../context/LanguageContext";
import { LazyYandexMap } from "./LazyYandexMap";

const LABELS = {
  title: { uz: "Bizni qanday topish mumkin", ru: "Как нас найти", en: "How to find us" },
  address: { uz: "Manzil", ru: "Адрес", en: "Address" },
  landmark: { uz: "Mo'ljal", ru: "Ориентир", en: "Landmark" },
  hours: { uz: "Ish vaqti", ru: "Режим работы", en: "Opening hours" },
  route: { uz: "Yo'lni ko'rsatish", ru: "Построить маршрут", en: "Get directions" },
  reviews: { uz: "Yandex'dagi sharhlar", ru: "Отзывы в Яндексе", en: "Reviews on Yandex" },
  googleReviews: { uz: "Google'dagi sharhlar", ru: "Отзывы в Google", en: "Reviews on Google" },
};

const Row = ({ label, children }) => (
  <div>
    <dt className="text-sm text-ink-muted">{label}</dt>
    <dd className="mt-0.5 text-base font-semibold text-brand-ink [text-wrap:balance]">{children}</dd>
  </div>
);

export const ClinicLocationMap = () => {
  const { t } = useLanguage();
  const headingId = useId();

  return (
    <section id="manzil" aria-labelledby={headingId} className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="section-title">
          {t(LABELS.title)}
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div>
            <address className="not-italic">
              <dl className="space-y-5">
                <Row label={t(LABELS.address)}>{t(CLINIC.address)}</Row>
                <Row label={t(LABELS.landmark)}>{t(CLINIC.landmarks)}</Row>
                <Row label={t(LABELS.hours)}>
                  <time dateTime="Mo-Su 00:00-24:00">{t(CLINIC.hours.schedule)}</time>
                </Row>
              </dl>
            </address>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={CLINIC.maps.yandexRouteUrl} target="_blank" rel="noopener noreferrer" className="btn-aura-primary">
                {t(LABELS.route)}
              </a>
              <a href={CLINIC.maps.yandexReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-action">
                {t(LABELS.reviews)}
              </a>
              <a href={CLINIC.maps.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="link-action">
                {t(LABELS.googleReviews)}
              </a>
            </div>
          </div>

          <div className="h-[320px] overflow-hidden rounded-2xl border border-brand-teal/20 sm:h-[420px] lg:col-span-2">
            <LazyYandexMap />
          </div>
        </div>
      </div>
    </section>
  );
};
