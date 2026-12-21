import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ALL_LOCALIZED_ROUTES } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(FRONTEND_DIR, "dist");
const SSR_ENTRY = path.join(FRONTEND_DIR, "dist-ssr", "entry-server.js");

const escapeAttr = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/**
 * Safely injects replacement HTML/text without evaluating `$$` / `$&` / `$1` tokens.
 */
const replaceOrInject = (html, regex, replacement) => {
  if (regex.test(html)) {
    return html.replace(regex, () => replacement);
  }
  return html.replace("</head>", () => `    ${replacement}\n  </head>`);
};

const stripTags = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const applySeoHead = (templateHtml, seo, fallbackLang) => {
  let out = templateHtml;
  const lang = seo?.lang || fallbackLang || "uz";

  out = out.replace(/<html\s+lang=["'][^"']*["']/, () => `<html lang="${escapeAttr(lang)}"`);

  if (seo?.title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeAttr(seo.title)}</title>`);
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:title["'][^>]*>/i,
      `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    );
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:image:alt["'][^>]*>/i,
      `<meta property="og:image:alt" content="${escapeAttr(seo.title)}" />`,
    );
    out = replaceOrInject(
      out,
      /<meta\s+name=["']twitter:title["'][^>]*>/i,
      `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    );
  }

  if (seo?.description) {
    out = replaceOrInject(
      out,
      /<meta\s+name=["']description["'][^>]*content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    );
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:description["'][^>]*content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    );
    out = replaceOrInject(
      out,
      /<meta\s+name=["']twitter:description["'][^>]*content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    );
  }

  if (seo?.keywords) {
    out = replaceOrInject(
      out,
      /<meta\s+name=["']keywords["'][^>]*content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`,
    );
  }

  const robotsContent =
    seo?.robotsContent ||
    (seo?.noindex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  out = replaceOrInject(
    out,
    /<meta\s+name=["']robots["'][^>]*>/i,
    `<meta name="robots" content="${escapeAttr(robotsContent)}" />`,
  );
  out = replaceOrInject(
    out,
    /<meta\s+name=["']googlebot["'][^>]*>/i,
    `<meta name="googlebot" content="${escapeAttr(robotsContent)}" />`,
  );
  out = replaceOrInject(
    out,
    /<meta\s+name=["']yandex["'][^>]*>/i,
    `<meta name="yandex" content="${escapeAttr(robotsContent)}" />`,
  );

  if (seo?.geoPlacename) {
    out = replaceOrInject(
      out,
      /<meta\s+name=["']geo\.placename["'][^>]*>/i,
      `<meta name="geo.placename" content="${escapeAttr(seo.geoPlacename)}" />`,
    );
  }

  if (seo?.canonicalUrl) {
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:url["'][^>]*>/i,
      `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`,
    );
  }

  // Strip ALL baseline hreflang alternates cleanly (CRLF-safe) before adding route-specific canonical + hreflang.
  out = out.replace(/[ \t]*<link\b[^>]*\bhreflang=["'][^"']*["'][^>]*\/?>[ \t]*\r?\n?/gi, "");
  if (seo?.canonicalUrl && !seo?.noindex) {
    out = replaceOrInject(
      out,
      /<link\s+rel=["']canonical["'][^>]*>/i,
      `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`,
    );
  } else if (seo?.noindex) {
    out = out.replace(/[ \t]*<link\s+rel=["']canonical["'][^>]*\/?>[ \t]*\r?\n?/gi, "");
  }

  const ogLocale = seo?.ogLocale || (lang === "ru" ? "ru_RU" : lang === "en" ? "en_US" : "uz_UZ");
  out = replaceOrInject(
    out,
    /<meta\s+property=["']og:locale["'][^>]*>/i,
    `<meta property="og:locale" content="${escapeAttr(ogLocale)}" />`,
  );
  out = out.replace(/[ \t]*<meta\s+property=["']og:locale:alternate["'][^>]*\/?>[ \t]*\r?\n?/gi, "");
  const altLocales = Array.isArray(seo?.alternateLocales)
    ? seo.alternateLocales
    : ["uz_UZ", "ru_RU", "en_US"].filter((loc) => loc !== ogLocale);
  if (altLocales.length > 0) {
    const altMetaTags = altLocales
      .map((loc) => `<meta property="og:locale:alternate" content="${escapeAttr(loc)}" />`)
      .join("\n    ");
    out = out.replace(/<meta\s+property=["']og:locale["'][^>]*>/i, (m) => `${m}\n    ${altMetaTags}`);
  }

  if (Array.isArray(seo?.alternates) && seo.alternates.length > 0 && !seo?.noindex) {
    const hreflangLinks = seo.alternates
      .map(
        (alt) =>
          `<link rel="alternate" hreflang="${escapeAttr(alt.hreflang)}" href="${escapeAttr(alt.href)}" />`,
      )
      .join("\n    ");
    out = out.replace(/<link\s+rel=["']canonical["'][^>]*>/i, (m) => `${m}\n    ${hreflangLinks}`);
  }

  // Always strip baseline schema tags first so `404.html` never leaks homepage structured data.
  out = out.replace(
    /^\s*<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*\n?/gim,
    "",
  );
  if (seo?.jsonLd && !seo?.noindex) {
    const ldScript = `<script id="seo-schema-json" type="application/ld+json">\n${JSON.stringify(
      seo.jsonLd,
    )}\n    </script>`;
    out = out.replace("</head>", () => `    ${ldScript}\n  </head>`);
  }

  return out;
};

const run = async () => {
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(`Missing SSR bundle at ${SSR_ENTRY}`);
  }
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
  const { render } = await import(pathToFileURL(SSR_ENTRY).href);
  const builtAssets = fs.existsSync(path.join(DIST_DIR, "assets"))
    ? fs.readdirSync(path.join(DIST_DIR, "assets"))
    : [];
  const playfairLatin = builtAssets.find((f) => /^playfair-display-latin-wght-italic-.*\.woff2$/.test(f));
  const playfairCyr = builtAssets.find((f) => /^playfair-display-cyrillic-wght-italic-.*\.woff2$/.test(f));

  for (const route of ALL_LOCALIZED_ROUTES) {
    const { html, seo } = await render(new URL(route.canonicalUrl).pathname);
    const textLen = stripTags(html).length;
    if (textLen < 200) {
      throw new Error(`Rendered content too short (${textLen} chars) for ${route.urlPath}`);
    }
    if (!/<main\b[^>]*>[\s\S]*?<h1[\s>][\s\S]*?<\/main>/i.test(html)) {
      throw new Error(`Missing <h1> inside static <main> on route ${route.urlPath}`);
    }

    // Deduplicate React 19's hoisted hero image preload inside `#root`; keep a single <head> preload instead.
    const dedupedHtml = html.replace(
      /<link\s+rel="preload"\s+as="image"\s+href="\/aura_clinic_hero_poster\.webp"[^>]*\/?>/gi,
      "",
    );
    const withBody = templateHtml.replace('<div id="root"></div>', () => `<div id="root">${dedupedHtml}</div>`);
    let finalHtml = applySeoHead(withBody, seo, route.lang);
    if (route.urlPath === "/" || route.urlPath === "/ru/" || route.urlPath === "/en/") {
      const heroFont = route.urlPath === "/ru/" ? playfairCyr : playfairLatin;
      const preloads = [
        heroFont
          ? `<link rel="preload" href="/assets/${heroFont}" as="font" type="font/woff2" crossorigin />`
          : "",
        '<link rel="preload" as="image" href="/aura_clinic_hero_poster.webp" fetchpriority="high" />',
      ]
        .filter(Boolean)
        .join("\n    ");
      finalHtml = finalHtml.replace(/<title>/i, () => `${preloads}\n    <title>`);
    }

    const outPath =
      route.urlPath === "/"
        ? path.join(DIST_DIR, "index.html")
        : path.join(DIST_DIR, route.urlPath.replace(/^\/+/, ""), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, "utf8");
  }

  const notFoundRender = await render("/__not-found__");
  const notFoundBody = templateHtml.replace(
    '<div id="root"></div>',
    () => `<div id="root">${notFoundRender.html}</div>`,
  );
  const final404 = applySeoHead(notFoundBody, notFoundRender.seo, "uz");
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), final404, "utf8");

  console.log(`Prerendered ${ALL_LOCALIZED_ROUTES.length} routes + 404.html successfully.`);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
