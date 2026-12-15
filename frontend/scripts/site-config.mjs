export const SITE_URL = "https://aura-smile.uz";
export const LANGS = ["uz", "ru", "en"];
export const DEFAULT_LANG = "uz";

export const SERVICE_SLUGS = [
  "implantatsiya",
  "breketlar",
  "tish-davolash",
  "restavratsiya-plomba",
  "metalkeramika-sirkon",
  "vinirlar",
  "oqartirish",
  "chistka",
];

export const BASE_ROUTES = [
  "/",
  "/xizmatlar",
  "/biz-haqimizda",
  "/galereya",
  "/aloqa",
  "/qabul",
  "/baho",
  ...SERVICE_SLUGS.map((slug) => `/xizmatlar/${slug}`),
];

export const localizeRoutePath = (basePath, lang = DEFAULT_LANG) => {
  const clean = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");
  if (lang === DEFAULT_LANG) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
};

export const toCanonicalHref = (basePath, lang = DEFAULT_LANG) => {
  const p = localizeRoutePath(basePath, lang);
  if (p === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${p}/`;
};

export const ALL_LOCALIZED_ROUTES = BASE_ROUTES.flatMap((basePath) =>
  LANGS.map((lang) => ({
    basePath,
    lang,
    urlPath: localizeRoutePath(basePath, lang),
    canonicalUrl: toCanonicalHref(basePath, lang),
  })),
);
