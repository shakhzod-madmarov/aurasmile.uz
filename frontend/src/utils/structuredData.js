import { CLINIC } from "../constants/clinic";
import { toCanonicalUrl } from "../utils/language";

/**
 * Generates clean, valid Schema.org `@graph` JSON-LD entities for each route and language.
 */
export const buildDentistSchemaGraph = ({
  lang = "uz",
  pathname = "/",
  pageTitle,
  pageDescription,
  service = null,
  faqs = [],
  breadcrumbs = [],
}) => {
  const canonicalUrl = toCanonicalUrl(CLINIC.siteUrl, pathname, lang);
  const clinicId = `${CLINIC.siteUrl}/#clinic`;

  const dentistEntity = {
    "@type": ["Dentist", "DentalClinic", "MedicalClinic"],
    "@id": clinicId,
    name: CLINIC.brandName,
    alternateName: CLINIC.legalName,
    url: `${CLINIC.siteUrl}/`,
    image: `${CLINIC.siteUrl}/aurasmile_og.jpg`,
    logo: {
      "@type": "ImageObject",
      url: `${CLINIC.siteUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    telephone: CLINIC.phones.map((p) => p.raw),
    priceRange: "$$",
    openingHours: "Mo-Su 00:00-23:59",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address[lang] || CLINIC.address.uz,
      addressLocality: CLINIC.city[lang] || CLINIC.city.uz,
      addressRegion: "Jizzakh Region",
      postalCode: "130100",
      addressCountry: "UZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.geo.lat,
      longitude: CLINIC.geo.lng,
    },
    hasMap: CLINIC.maps.yandexOrgUrl,
    sameAs: [
      CLINIC.social.telegram,
      CLINIC.social.instagram,
      CLINIC.maps.yandexOrgUrl,
    ],
    availableLanguage: ["uz", "ru", "en"],
  };

  const webPageEntity = {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: lang,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${CLINIC.siteUrl}/#website`,
      name: CLINIC.brandName,
      url: `${CLINIC.siteUrl}/`,
    },
    about: { "@id": clinicId },
  };

  const graph = [dentistEntity, webPageEntity];

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: toCanonicalUrl(CLINIC.siteUrl, crumb.path, lang),
      })),
    });
  }

  if (service) {
    graph.push({
      "@type": "MedicalProcedure",
      "@id": `${canonicalUrl}#procedure`,
      name: service.title[lang] || service.title.uz,
      description: service.shortDesc[lang] || service.shortDesc.uz,
      procedureType: service.schemaProcedureType || "NoninvasiveProcedure",
      provider: { "@id": clinicId },
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question[lang] || item.question.uz,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer[lang] || item.answer.uz,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};
