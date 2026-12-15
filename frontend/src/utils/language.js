export const LANGS = ["uz", "ru", "en"];
export const DEFAULT_LANG = "uz";

/**
 * Extracts active language prefix (`uz`, `ru`, or `en`) from URL pathname.
 * Unprefixed paths resolve to default Uzbek (`uz`).
 */
export const langFromPath = (pathname = "/") => {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const first = clean.split("/").filter(Boolean)[0];
  if (first === "ru" || first === "en") return first;
  return DEFAULT_LANG;
};

/**
 * Removes leading `/ru` or `/en` language segment while preserving trailing subpath/hash.
 */
export const stripLangPrefix = (pathname = "/") => {
  let clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean.length > 1) clean = clean.replace(/\/+$/, "") || "/";
  for (const code of ["ru", "en"]) {
    if (clean === `/${code}`) return "/";
    if (clean.startsWith(`/${code}/`)) return clean.slice(code.length + 1) || "/";
  }
  return clean || "/";
};

/**
 * Prefixes any clean internal route with `/ru` or `/en` while keeping `uz` root-unprefixed.
 */
export const localizePath = (path = "/", lang = DEFAULT_LANG) => {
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

/**
 * Formats an internal path with trailing slash for canonical / sitemap parity with GitHub Pages.
 */
export const toCanonicalUrl = (siteUrl, path = "/", lang = DEFAULT_LANG) => {
  const loc = localizePath(path, lang).split("#")[0];
  if (loc === "/") return `${siteUrl}/`;
  return loc.endsWith("/") ? `${siteUrl}${loc}` : `${siteUrl}${loc}/`;
};
