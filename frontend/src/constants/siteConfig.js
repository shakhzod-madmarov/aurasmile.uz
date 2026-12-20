export const SITE_URL = "https://aura-smile.uz";
export const LANGS = ["uz", "ru", "en"];
export const DEFAULT_LANG = "uz";
export const SITE_LASTMOD = "2026-12-20";

/**
 * Search engine ownership codes and visit statistics. Each value is the code
 * the service shows when you add the site (only the code, not the whole tag).
 * An empty value adds nothing to the pages. None of these are secret.
 */
export const SEARCH_ENGINES = {
  // Google Search Console → HTML tag → content="..."
  googleVerification: "gi1M81h4Q57ow2llGTv_FvQfyzsn16nML3hiDCPoZ2U",
  // Yandex Webmaster → Meta tag → content="..."
  yandexVerification: "a1f2df54b4519aae",
  // Bing Webmaster Tools → HTML Meta Tag → content="..."
  bingVerification: "",
  // Yandex Metrika counter number, for example 98765432
  yandexMetrikaId: "115180749",
  // Google Analytics 4 measurement ID, for example G-XXXXXXXXXX
  googleAnalyticsId: "",
};

/** IndexNow key: lets Yandex and Bing hear about changed pages right after a deploy. */
export const INDEXNOW_KEY = "ad1f1998bb9c9bffabf0a93966836d68";

export const SERVICE_SLUGS = [
  "implantatsiya",
  "breketlar",
  "tish-davolash",
  "bolalar-stomatologiyasi",
  "restavratsiya-plomba",
  "metalkeramika-sirkon",
  "vinirlar",
  "oqartirish",
  "chistka",
];

export const PROBLEM_SLUGS = [
  "tish-ogrigi",
  "bolada-tish-ogrigi",
  "milk-shishi-flyus",
  "milk-qonashi",
  "tish-sindi",
  "tish-sezuvchanligi",
  "aql-tishi",
  "ogiz-hidi",
];

export const STATIC_ROUTES = [
  "/",
  "/xizmatlar",
  "/tish-muammolari",
  "/shifokorlar",
  "/biz-haqimizda",
  "/galereya",
  "/aloqa",
  "/jizzaxga-safar",
  "/qabul",
  "/baho",
];

export const BASE_ROUTES = [
  ...STATIC_ROUTES,
  ...SERVICE_SLUGS.map((slug) => `/xizmatlar/${slug}`),
  ...PROBLEM_SLUGS.map((slug) => `/tish-muammolari/${slug}`),
];

export const stripLangPrefix = (pathname = "/") => {
  let clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean.length > 1) clean = clean.replace(/\/+$/, "") || "/";
  for (const code of ["ru", "en"]) {
    if (clean === `/${code}`) return "/";
    if (clean.startsWith(`/${code}/`)) return clean.slice(code.length + 1) || "/";
  }
  return clean || "/";
};

export const localizeRoutePath = (path = "/", lang = DEFAULT_LANG) => {
  if (!path || path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }
  const [rawPath, hashPart] = path.split("#");
  const basePath = stripLangPrefix(rawPath || "/");
  const normalized = basePath === "/" ? "/" : basePath.startsWith("/") ? basePath : `/${basePath}`;

  let localized;
  if (lang === DEFAULT_LANG || !LANGS.includes(lang)) {
    localized = normalized;
  } else {
    localized = normalized === "/" ? `/${lang}` : `/${lang}${normalized}`;
  }

  return hashPart ? `${localized}#${hashPart}` : localized;
};

export const toCanonicalHref = (path = "/", lang = DEFAULT_LANG, siteUrl = SITE_URL) => {
  const loc = localizeRoutePath(path, lang).split("#")[0];
  if (loc === "/") return `${siteUrl}/`;
  return loc.endsWith("/") ? `${siteUrl}${loc}` : `${siteUrl}${loc}/`;
};

export const ALL_LOCALIZED_ROUTES = BASE_ROUTES.flatMap((basePath) =>
  LANGS.map((lang) => ({
    basePath,
    lang,
    urlPath: localizeRoutePath(basePath, lang),
    canonicalUrl: toCanonicalHref(basePath, lang, SITE_URL),
  })),
);
