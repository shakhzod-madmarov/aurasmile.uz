import { useId, useState } from "react";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { DentalSticker } from "../components/DentalSticker";
import { MapPinIcon, PhoneIcon, TelegramIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { notify } from "../utils/notify";
import { sanitizeInput } from "../utils/security";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const FeedbackGate = () => {
  const { lang, t } = useLanguage();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittedPrivate, setSubmittedPrivate] = useState(false);
  const headingId = useId();
  const commentId = useId();

  const meta = getSeoMeta("/baho", lang);
  const breadcrumbs = [
    { name: t(UI_COPY.nav.links[0].label), path: "/" },
    { name: t(UI_COPY.footer.leaveReview), path: "/baho" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/baho",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const isPositive = rating >= 4;

  const handlePrivateSubmit = async (e) => {
    e.preventDefault();
    const clean = sanitizeInput(comment, 400);
    if (!clean) return;
    try {
      await navigator.clipboard.writeText(`Aura Smile Feedback (${rating}/5): ${clean}`);
    } catch {
      // Ignore clipboard failures.
    }
    setSubmittedPrivate(true);
    notify.success(
      t({
        uz: "Fikringiz uchun rahmat! Rahbariyat bilan bevosita bog'lanishingiz mumkin.",
        ru: "Спасибо за отзыв! Ваше сообщение готово для отправки администрации.",
        en: "Thank you for sharing! Our care leadership values your direct feedback.",
      }),
    );
  };

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/baho"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section aria-labelledby={headingId} className="aura-mesh-bg py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={breadcrumbs} />
          <div className="aura-card p-6 text-center sm:p-10">
            <div className="flex justify-center">
              <DentalSticker icon="crest" variant="crest" size={64} />
            </div>

            <h1 id={headingId} className="mt-4 font-display text-3xl font-bold text-brand-ink">
              {t({
                uz: "Klinikamizdagi qabuldan qanchalik mamnunsiz?",
                ru: "Оцените ваш визит в Aura Smile",
                en: "How Was Your Visit at Aura Smile?",
              })}
            </h1>

            <div
              role="radiogroup"
              aria-label={t(A11Y_LABELS.feedbackRatingGroup)}
              className="mt-6 flex justify-center gap-2"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  role="radio"
                  aria-checked={star === rating}
                  onClick={() => {
                    setRating(star);
                    setSubmittedPrivate(false);
                  }}
                  aria-label={t({
                    uz: `${star} yulduz`,
                    ru: `${star} из 5 звёзд`,
                    en: `${star} of 5 stars`,
                  })}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl transition-all ${
                    star <= rating
                      ? "border-[#478D8B] bg-[#F5C857] text-[#142D2C] shadow-sm"
                      : "border-[#478D8B]/20 bg-surface-warm text-stone-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            {isPositive ? (
              <div className="mt-8 space-y-4 rounded-2xl border border-[#8BBFBD]/55 bg-[#F1F9F8] p-6">
                <h2 className="font-display text-lg font-bold text-brand-ink">
                  {t({
                    uz: "Yuqori bahoingiz uchun tashakkur!",
                    ru: "Благодарим за высокую оценку!",
                    en: "Thank you for the wonderful rating!",
                  })}
                </h2>
                <p className="text-sm text-ink-muted">
                  {t({
                    uz: "Yandex Xaritadagi sharhingiz Jizzaxdagi boshqa bemorlarga sifatli stomatologiya topishga yordam beradi.",
                    ru: "Ваш отзыв на Яндекс Картах помогает другим пациентам в Джизаке выбрать качественную клинику.",
                    en: "Sharing your experience on Yandex Maps helps patients across Jizzakh discover trusted dental care.",
                  })}
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <a
                    href={CLINIC.maps.yandexReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-aura-primary w-full justify-center text-xs"
                  >
                    <MapPinIcon className="h-4 w-4" />
                    <span>
                      {t({
                        uz: "Yandex Mapsda sharh qoldirish",
                        ru: "Оставить отзыв в Яндекс",
                        en: "Review on Yandex Maps",
                      })}
                    </span>
                  </a>

                  <a
                    href={CLINIC.social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-aura-gold w-full justify-center text-xs"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{CLINIC.social.telegramHandle}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePrivateSubmit} className="mt-8 space-y-4 text-left">
                <h2 className="text-center font-display text-base font-bold text-brand-ink">
                  {t({
                    uz: "Qaysi jihatni yaxshilashimiz mumkin?",
                    ru: "Что мы можем улучшить для вас?",
                    en: "How can our team improve your care?",
                  })}
                </h2>
                <label htmlFor={commentId} className="sr-only">
                  {t(A11Y_LABELS.feedbackInput)}
                </label>
                <textarea
                  id={commentId}
                  rows={4}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t({
                    uz: "Taklif yoki e'tirozingizni yozing...",
                    ru: "Опишите ситуацию...",
                    en: "Write your feedback...",
                  })}
                  className="w-full rounded-2xl border border-[#478D8B]/20 bg-surface-warm p-4 text-sm text-brand-ink focus:border-[#478D8B] focus:outline-none"
                />
                <button type="submit" className="btn-aura-primary w-full justify-center">
                  {t({ uz: "Fikrni tayyorlash", ru: "Подготовить обращение", en: "Submit Feedback" })}
                </button>

                {submittedPrivate && (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-semibold">
                    <a href={CLINIC.phones[0].href} className="btn-aura-sky">
                      <PhoneIcon className="h-4 w-4" />
                      <span>{CLINIC.phones[0].display}</span>
                    </a>
                    <a
                      href={CLINIC.social.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-aura-gold"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{CLINIC.social.telegramHandle}</span>
                    </a>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
