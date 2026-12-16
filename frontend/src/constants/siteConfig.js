export const SITE_URL = "https://aura-smile.uz";
export const LANGS = ["uz", "ru", "en"];
export const DEFAULT_LANG = "uz";
export const SITE_LASTMOD = "2026-12-16";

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

export const STATIC_ROUTES = [
  "/",
  "/xizmatlar",
  "/shifokorlar",
  "/biz-haqimizda",
  "/galereya",
  "/aloqa",
  "/qabul",
  "/baho",
];

export const BASE_ROUTES = [
  ...STATIC_ROUTES,
  ...SERVICE_SLUGS.map((slug) => `/xizmatlar/${slug}`),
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
