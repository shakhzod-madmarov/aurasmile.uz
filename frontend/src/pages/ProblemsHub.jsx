import { useId } from "react";
import { Link } from "react-router-dom";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { navLabel } from "../constants/nav";
import { PROBLEMS, PROBLEMS_HUB } from "../constants/problems";
import { useLanguage } from "../context/LanguageContext";
import { localizePath, toCanonicalUrl } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

const PHONE = CLINIC.phones[0];

export const ProblemsHub = () => {
  const { lang, t } = useLanguage();
  const listId = useId();
  const pathname = "/tish-muammolari";
  const meta = { title: t(PROBLEMS_HUB.seoTitle), description: t(PROBLEMS_HUB.description), keywords: t(PROBLEMS_HUB.keywords) };
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(PROBLEMS_HUB.title), path: pathname },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname,
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
    itemList: PROBLEMS.map((p) => ({
      name: t(p.title),
      url: toCanonicalUrl(CLINIC.siteUrl, `/tish-muammolari/${p.slug}`, lang),
    })),
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname={pathname}
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader breadcrumbs={breadcrumbs} title={t(PROBLEMS_HUB.title)} lead={t(PROBLEMS_HUB.lead)}>
        <a href={PHONE.href} className="mt-5 inline-block whitespace-nowrap font-bold text-brand-tealDark hover:underline">
          24/7: {PHONE.display}
        </a>
      </PageHeader>

      <section aria-labelledby={listId} className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={listId} className="sr-only">
            {t(PROBLEMS_HUB.title)}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((p) => (
              <li key={p.slug}>
                <Link
                  to={localizePath(`/tish-muammolari/${p.slug}`, lang)}
                  className="group flex h-full flex-col rounded-2xl border border-brand-teal/20 bg-white p-5 transition-colors hover:border-brand-tealDark"
                >
                  <h3 className="font-display text-lg font-bold text-brand-ink group-hover:text-brand-tealDark">
                    {t(p.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(p.intro).split(/(?<=[.!?])\s/)[0]}</p>
                  {p.urgent ? (
                    <p className="mt-auto pt-3 text-sm font-semibold text-red-800">
                      {t({ uz: "Shoshilinch bo'lishi mumkin", ru: "Может быть срочно", en: "Can be urgent" })}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <InlineBookingSection defaultServiceId="konsultatsiya-24-7" />
    </>
  );
};
