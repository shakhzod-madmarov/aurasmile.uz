import { useId } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { navLabel, UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

export const NotFound = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  const title = {
    uz: "Sahifa topilmadi (404) — Aura Smile",
    ru: "Страница не найдена (404) — Aura Smile",
    en: "Page Not Found (404) — Aura Smile",
  }[lang];

  const description = {
    uz: "Aura Smile Jizzax stomatologiya klinikasi — bu sahifa topilmadi.",
    ru: "Стоматологическая клиника Aura Smile в Джизаке — страница не найдена.",
    en: "Aura Smile Dental Clinic Jizzakh — requested page not found.",
  }[lang];

  return (
    <>
      <Seo
        title={title}
        description={description}
        pathname="/404"
        lang={lang}
        noindex
      />

      <section aria-labelledby={headingId} className="bg-surface-mist py-28 text-center">
        <div className="mx-auto max-w-xl px-4">
          <h1 id={headingId} className="page-title">
            {t({
              uz: "Bu sahifa topilmadi",
              ru: "Страница не найдена",
              en: "Page not found",
            })}
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            {t({
              uz: "Havola eskirgan bo'lishi mumkin. Bosh sahifaga qayting yoki qabulga yoziling.",
              ru: "Возможно, ссылка устарела. Вернитесь на главную или запишитесь на приём.",
              en: "The link may be out of date. Go back to the home page or book a visit.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={localizePath("/", lang)} className="btn-aura-primary">
              {t(navLabel("/"))}
            </Link>
            <Link to={localizePath("/qabul", lang)} className="btn-aura-secondary">
              {t(UI_COPY.nav.bookBtn)}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
