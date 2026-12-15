import { useContext, useEffect } from "react";
import { CLINIC } from "../constants/clinic";
import { PrerenderContext, SEO_MARKER_TYPE } from "../context/SeoCollector";
import { LANGS, toCanonicalUrl } from "../utils/language";

const upsertMeta = (attrName, attrValue, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel, href, extraAttrs = {}) => {
  const selector = Object.entries(extraAttrs)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join("");
  let el = document.head.querySelector(`link[rel="${rel}"]${selector}`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Synchronizes page `<title>`, canonical URL, Open Graph tags, `hreflang` alternates,
 * and Schema.org JSON-LD both in browser DOM and during static SSR prerendering.
 */
export const Seo = ({
  title,
  description,
  keywords,
  pathname = "/",
  lang = "uz",
  noindex = false,
  jsonLd = null,
}) => {
  const isPrerendering = useContext(PrerenderContext);
  const canonicalUrl = toCanonicalUrl(CLINIC.siteUrl, pathname, lang);

  const alternates = LANGS.map((code) => ({
    hreflang: code,
    href: toCanonicalUrl(CLINIC.siteUrl, pathname, code),
  }));
  alternates.push({
    hreflang: "x-default",
    href: toCanonicalUrl(CLINIC.siteUrl, pathname, "uz"),
  });

  useEffect(() => {
    if (isPrerendering || typeof document === "undefined") return;

    document.documentElement.lang = lang;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", `${CLINIC.siteUrl}/aurasmile_og.jpg`);
    upsertMeta("property", "og:locale", lang === "ru" ? "ru_RU" : lang === "en" ? "en_US" : "uz_UZ");

    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    if (!noindex) {
      upsertLink("canonical", canonicalUrl);
      alternates.forEach((alt) => upsertLink("alternate", alt.href, { hreflang: alt.hreflang }));
    }

    if (jsonLd) {
      let scriptEl = document.head.querySelector('script[data-route-jsonld="true"]');
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.type = "application/ld+json";
        scriptEl.setAttribute("data-route-jsonld", "true");
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    }
  }, [alternates, canonicalUrl, description, isPrerendering, jsonLd, keywords, lang, noindex, title]);

  if (!isPrerendering) return null;

  return (
    <script
      type={SEO_MARKER_TYPE}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          lang,
          title,
          description,
          keywords,
          canonicalUrl,
          noindex,
          alternates: noindex ? [] : alternates,
          jsonLd,
        }),
      }}
    />
  );
};
