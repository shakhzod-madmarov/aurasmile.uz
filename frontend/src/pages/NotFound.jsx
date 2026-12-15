import { useId } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { UI_COPY } from "../constants/nav";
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

      <section aria-labelledby={headingId} className="aura-mesh-bg py-28 text-center">
        <div className="mx-auto max-w-xl px-4">
          <span className="font-display text-5xl font-extrabold text-[#478D8B]">404</span>
          <h1 id={headingId} className="mt-3 font-display text-4xl font-bold text-brand-ink sm:text-5xl">
            {t({
              uz: "Bu sahifa topilmadi",
              ru: "Страница не найдена",
              en: "Page not found",
            })}
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            {t({
              uz: "Siz qidirgan manzil o'zgargan bo'lishi mumkin. Bosh sahifa yoki onlayn qabul bo'limiga o'ting.",
              ru: "Возможно, ссылка устарела. Перейдите на главную страницу или к онлайн-записи.",
              en: "The address may have moved. Head back home or open our 24/7 appointment page.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={localizePath("/", lang)} className="btn-aura-primary">
              {t(UI_COPY.nav.links[0].label)}
            </Link>
            <Link to={localizePath("/qabul", lang)} className="btn-aura-gold">
              {t(UI_COPY.nav.bookBtn)}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
