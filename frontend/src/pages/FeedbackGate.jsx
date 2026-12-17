import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

/** Review page. The site cannot store reviews, so it points to Yandex and the phone. */
export const FeedbackGate = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/baho", lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(UI_COPY.footer.leaveReview), path: "/baho" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/baho",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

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

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Qabul qanday o'tdi?", ru: "Как прошёл приём?", en: "How was your visit?" })}
        lead={t({
          uz: "Yandex Xaritada fikringizni yozing. Sharhlar boshqa bemorlarga klinika tanlashda yordam beradi.",
          ru: "Оставьте отзыв в Яндекс Картах. Отзывы помогают другим пациентам выбрать клинику.",
          en: "Leave a review on Yandex Maps. Reviews help other patients choose a clinic.",
        })}
      >
        <a
          href={CLINIC.maps.yandexReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-aura-primary mt-6 text-base"
        >
          {t({ uz: "Yandex'da sharh qoldirish", ru: "Оставить отзыв в Яндексе", en: "Leave a review on Yandex" })}
        </a>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted">
          {t({
            uz: "Biror narsa yoqmagan bo'lsa, administratorga ayting, hal qilishga harakat qilamiz:",
            ru: "Если что-то не понравилось, скажите администратору, постараемся всё решить:",
            en: "If something wasn't right, tell our administrator and we'll try to fix it:",
          })}{" "}
          <a href={CLINIC.phones[0].href} className="whitespace-nowrap font-bold text-brand-tealDark hover:underline">
            {CLINIC.phones[0].display}
          </a>
        </p>
      </PageHeader>
    </>
  );
};
