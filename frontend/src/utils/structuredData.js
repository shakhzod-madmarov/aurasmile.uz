import { CLINIC } from "../constants/clinic";
import { CLINIC_PHOTO_URLS } from "../constants/clinicPhotos";
import { DOCTORS } from "../constants/doctors";
import { SERVICES } from "../constants/services";
import { SITE_LASTMOD } from "../constants/siteConfig";
import { toCanonicalUrl } from "../utils/language";

/** Schema.org Person for one Aura Smile doctor, linked back to the clinic entity. */
export const buildDoctorPerson = (doc, lang = "uz") => ({
  "@type": "Person",
  "@id": `${CLINIC.siteUrl}/shifokorlar/#${doc.id}`,
  name: doc.name,
  alternateName: doc.fullName,
  jobTitle: doc.role[lang] || doc.role.uz,
  image: `${CLINIC.siteUrl}${doc.photo.src}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: doc.education[lang] || doc.education.uz },
  worksFor: { "@id": `${CLINIC.siteUrl}/#clinic` },
  knowsAbout: doc.services.map((slug) => SERVICES.find((s) => s.slug === slug)?.title[lang] || slug),
  ...(doc.instagram ? { sameAs: [doc.instagram] } : {}),
});

const PAGE_TYPE_BY_ROUTE = {
  "/shifokorlar": "CollectionPage",
  "/tish-muammolari": "CollectionPage",
  "/xizmatlar": "CollectionPage",
  "/galereya": "CollectionPage",
  "/biz-haqimizda": "AboutPage",
  "/aloqa": "ContactPage",
};

/**
 * Generates clean, valid Schema.org `@graph` JSON-LD entities for each route and language,
 * tuned for local Jizzakh healthcare search intent and Google/Yandex rich snippets.
 */
export const buildDentistSchemaGraph = ({
  lang = "uz",
  pathname = "/",
  pageTitle,
  pageDescription,
  service = null,
  faqs = [],
  breadcrumbs = [],
  includeHeroVideo = false,
  includeCatalog = false,
  condition = null,
  itemList = null,
}) => {
  const canonicalUrl = toCanonicalUrl(CLINIC.siteUrl, pathname, lang);
  const clinicId = `${CLINIC.siteUrl}/#clinic`;
  const websiteId = `${CLINIC.siteUrl}/#website`;
  const cleanRoute = pathname.replace(/\/+$/, "") || "/";
  const addrParts = CLINIC.addressParts;

  const pageType = service || condition
    ? "MedicalWebPage"
    : PAGE_TYPE_BY_ROUTE[cleanRoute] || "WebPage";

  const websiteEntity = {
    "@type": "WebSite",
    "@id": websiteId,
    name: CLINIC.brandName,
    alternateName: CLINIC.legalName,
    url: `${CLINIC.siteUrl}/`,
    inLanguage: ["uz", "ru", "en"],
    publisher: { "@id": clinicId },
  };

  const dentistEntity = {
    "@type": ["Dentist", "DentalClinic", "MedicalClinic", "LocalBusiness"],
    "@id": clinicId,
    name: CLINIC.brandName,
    legalName: CLINIC.legalEntity,
    alternateName: CLINIC.alternateNames,
    description: CLINIC.subTagline[lang] || CLINIC.subTagline.uz,
    slogan: CLINIC.tagline[lang] || CLINIC.tagline.uz,
    url: `${CLINIC.siteUrl}/`,
    image: [`${CLINIC.siteUrl}/aurasmile_og.jpg`, ...CLINIC_PHOTO_URLS(CLINIC.siteUrl)],
    photo: CLINIC_PHOTO_URLS(CLINIC.siteUrl).map((url) => ({ "@type": "ImageObject", url })),
    logo: {
      "@type": "ImageObject",
      url: `${CLINIC.siteUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    telephone: CLINIC.phones[0].raw,
    priceRange: "$$",
    currenciesAccepted: "UZS",
    paymentAccepted: "Cash, Uzcard, Humo, Visa, Mastercard",
    isAcceptingNewPatients: true,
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
      streetAddress: addrParts.streetAddress[lang] || addrParts.streetAddress.uz,
      addressLocality: addrParts.locality[lang] || addrParts.locality.uz,
      addressRegion: addrParts.region[lang] || addrParts.region.uz,
      postalCode: addrParts.postalCode,
      addressCountry: addrParts.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.geo.lat,
      longitude: CLINIC.geo.lng,
    },
    areaServed: [
      {
        "@type": "City",
        name: addrParts.locality[lang] || addrParts.locality.uz,
        sameAs: "https://en.wikipedia.org/wiki/Jizzakh",
      },
      ...CLINIC.areaServed.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
      ...CLINIC.regionsServed.map((r) => ({
        "@type": r.type,
        name: r[lang] || r.uz,
      })),
    ],
    medicalSpecialty: ["https://schema.org/Dentistry", "https://schema.org/Pediatric"],
    knowsAbout: [
      "Dental Implantology",
      "Orthodontics",
      "Endodontics",
      "Prosthodontics",
      "Porcelain Veneers",
      "Teeth Whitening",
      "AirFlow Dental Hygiene",
      "Toothache treatment",
      "Root canal treatment",
      "Dental fillings",
      "Zirconia crowns",
      "Dental bridges",
      "Aligners",
      "Bleeding gums",
      "Tartar removal",
      "Emergency dentist 24/7",
      "Pediatric dentistry",
      "Children's toothache",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CLINIC.phones[0].raw,
        contactType: "customer service",
        hoursAvailable: "Mo-Su 00:00-23:59",
        areaServed: ["UZ", "TJ", "KZ", "KG", "TM", "AF"],
        availableLanguage: ["Uzbek", "Russian", "English"],
      },
    ],
    employee: DOCTORS.map((doc) => buildDoctorPerson(doc, lang)),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "24/7 Emergency Dental Care", value: true },
      { "@type": "LocationFeatureSpecification", name: "Digital dental X-ray", value: true },
      { "@type": "LocationFeatureSpecification", name: "Magnifying loupes for treatment", value: true },
      { "@type": "LocationFeatureSpecification", name: "Female dentist available", value: true },
      { "@type": "LocationFeatureSpecification", name: "Uzbek, Russian and English spoken", value: true },
      { "@type": "LocationFeatureSpecification", name: "Written Contract Warranty", value: true },
    ],
    hasMap: CLINIC.maps.yandexOrgUrl,
    sameAs: [
      CLINIC.social.telegram,
      CLINIC.social.instagram,
      CLINIC.social.orthodontistUrl,
      CLINIC.maps.yandexOrgUrl,
      CLINIC.maps.yandexShortUrl,
      CLINIC.maps.yandexReviewsUrl,
      CLINIC.maps.yandexHouseUrl,
    ],
    availableLanguage: ["Uzbek", "Russian", "English"],
  };

  if (includeCatalog) {
    dentistEntity.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: {
        uz: "Aura Smile stomatologiya xizmatlari katalogi",
        ru: "Каталог стоматологических услуг Aura Smile",
        en: "Aura Smile Dental Service Catalog",
      }[lang],
      itemListElement: SERVICES.map((svc, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "MedicalProcedure",
          name: svc.title[lang] || svc.title.uz,
          description: svc.shortDesc[lang] || svc.shortDesc.uz,
          url: toCanonicalUrl(CLINIC.siteUrl, `/xizmatlar/${svc.slug}`, lang),
          procedureType: svc.schemaProcedureType || "NoninvasiveProcedure",
        },
      })),
    };
  }

  const webPageEntity = {
    "@type": pageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: lang,
    dateModified: SITE_LASTMOD,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${CLINIC.siteUrl}/aurasmile_og.jpg`,
    },
    isPartOf: { "@id": websiteId },
    about: { "@id": clinicId },
  };

  const hasMultiBreadcrumb = Array.isArray(breadcrumbs) && breadcrumbs.length > 1;
  if (hasMultiBreadcrumb) {
    webPageEntity.breadcrumb = { "@id": `${canonicalUrl}#breadcrumb` };
  }

  if (cleanRoute === "/qabul") {
    webPageEntity.potentialAction = {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: canonicalUrl,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: pageTitle,
      },
    };
  }

  const graph = [websiteEntity, dentistEntity, webPageEntity];

  if (hasMultiBreadcrumb) {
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

  if (includeHeroVideo) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${canonicalUrl}#clinic-tour-video`,
      name: {
        uz: "Aura Smile klinikasi — qabulxona va davolash xonalari video sharhi",
        ru: "Клиника Aura Smile в Джизаке — видеообзор ресепшена и кабинетов",
        en: "Aura Smile Jizzakh — Clinic Reception & Glass Treatment Suites Tour",
      }[lang],
      description: CLINIC.subTagline[lang] || CLINIC.subTagline.uz,
      thumbnailUrl: `${CLINIC.siteUrl}/aura_clinic_hero_poster.webp`,
      contentUrl: `${CLINIC.siteUrl}/aura_clinic_hero.mp4`,
      encodingFormat: "video/mp4",
      duration: "PT19S",
      uploadDate: "2026-12-18T00:00:00+05:00",
      inLanguage: lang,
      publisher: { "@id": clinicId },
    });
  }

  if (condition) {
    webPageEntity.about = { "@id": `${canonicalUrl}#condition` };
    webPageEntity.mainEntity = { "@id": `${canonicalUrl}#condition` };
    webPageEntity.audience = { "@type": "Patient" };
    webPageEntity.lastReviewed = SITE_LASTMOD;
    webPageEntity.reviewedBy = { "@id": clinicId };
    graph.push({
      "@type": "MedicalCondition",
      "@id": `${canonicalUrl}#condition`,
      name: condition.title[lang] || condition.title.uz,
      description: condition.description[lang] || condition.description.uz,
      signOrSymptom: condition.signs.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s[lang] || s.uz })),
      possibleTreatment: {
        "@type": "MedicalProcedure",
        name: condition.serviceTitle,
        url: toCanonicalUrl(CLINIC.siteUrl, `/xizmatlar/${condition.serviceSlug}`, lang),
        provider: { "@id": clinicId },
      },
      relevantSpecialty: "https://schema.org/Dentistry",
    });
  }

  if (itemList?.length) {
    webPageEntity.mainEntity = {
      "@type": "ItemList",
      itemListElement: itemList.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...(item.id ? { item: { "@id": item.id } } : { name: item.name, url: item.url }),
      })),
    };
  }

  if (service) {
    graph.push({
      "@type": "MedicalProcedure",
      "@id": `${canonicalUrl}#procedure`,
      name: service.title[lang] || service.title.uz,
      description: service.shortDesc[lang] || service.shortDesc.uz,
      url: canonicalUrl,
      procedureType: service.schemaProcedureType || "NoninvasiveProcedure",
      relevantSpecialty: service.relevantSpecialty || "https://schema.org/Dentistry",
      provider: { "@id": clinicId },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "UZS",
        url: canonicalUrl,
      },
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
