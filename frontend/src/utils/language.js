import {
  DEFAULT_LANG,
  LANGS,
  localizeRoutePath,
  stripLangPrefix,
  toCanonicalHref,
} from "../constants/siteConfig";

export { DEFAULT_LANG, LANGS, localizeRoutePath, stripLangPrefix };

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

export const localizePath = localizeRoutePath;

/**
 * Formats an internal path with trailing slash for canonical / sitemap parity with GitHub Pages.
 */
export const toCanonicalUrl = (siteUrl, path = "/", lang = DEFAULT_LANG) =>
  toCanonicalHref(path, lang, siteUrl);
