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

const replaceOrInject = (html, regex, replacement) => {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace("</head>", `  ${replacement}\n  </head>`);
};

const stripTags = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const applySeoHead = (templateHtml, seo, fallbackLang) => {
  let out = templateHtml;
  const lang = seo?.lang || fallbackLang || "uz";

  out = out.replace(/<html\s+lang=["'][^"']*["']/, `<html lang="${escapeAttr(lang)}"`);

  if (seo?.title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(seo.title)}</title>`);
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:title["'][^>]*>/i,
      `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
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

  out = replaceOrInject(
    out,
    /<meta\s+name=["']robots["'][^>]*>/i,
    `<meta name="robots" content="${seo?.noindex ? "noindex, nofollow" : "index, follow"}" />`,
  );

  if (seo?.canonicalUrl && !seo?.noindex) {
    out = replaceOrInject(
      out,
      /<link\s+rel=["']canonical["'][^>]*>/i,
      `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`,
    );
    out = replaceOrInject(
      out,
      /<meta\s+property=["']og:url["'][^>]*>/i,
      `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`,
    );
  } else if (seo?.noindex) {
    out = out.replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "");
  }

  const ogLocale = lang === "ru" ? "ru_RU" : lang === "en" ? "en_US" : "uz_UZ";
  out = replaceOrInject(
    out,
    /<meta\s+property=["']og:locale["'][^>]*>/i,
    `<meta property="og:locale" content="${ogLocale}" />`,
  );

  if (Array.isArray(seo?.alternates) && seo.alternates.length > 0) {
    const hreflangLinks = seo.alternates
      .map(
        (alt) =>
          `<link rel="alternate" hreflang="${escapeAttr(alt.hreflang)}" href="${escapeAttr(alt.href)}" />`,
      )
      .join("\n    ");
    out = out.replace("</head>", `    ${hreflangLinks}\n  </head>`);
  }

  if (seo?.jsonLd) {
    out = out.replace(
      /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,
      "",
    );
    const ldScript = `<script type="application/ld+json" data-prerendered="true">\n${JSON.stringify(
      seo.jsonLd,
    )}\n    </script>`;
    out = out.replace("</head>", `    ${ldScript}\n  </head>`);
  }

  return out;
};

const run = async () => {
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(`Missing SSR bundle at ${SSR_ENTRY}`);
  }
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
  const { render } = await import(pathToFileURL(SSR_ENTRY).href);

  for (const route of ALL_LOCALIZED_ROUTES) {
    const { html, seo } = render(route.urlPath);
    const textLen = stripTags(html).length;
    if (textLen < 200) {
      throw new Error(`Rendered content too short (${textLen} chars) for ${route.urlPath}`);
    }
    if (!/<h1[\s>]/i.test(html)) {
      throw new Error(`Missing <h1> heading on rendered route ${route.urlPath}`);
    }

    const withBody = templateHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const finalHtml = applySeoHead(withBody, seo, route.lang);

    const outPath =
      route.urlPath === "/"
        ? path.join(DIST_DIR, "index.html")
        : path.join(DIST_DIR, route.urlPath.replace(/^\/+/, ""), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, "utf8");
  }

  // Render 404.html fallback
  const notFoundRender = render("/__not-found__");
  const notFoundBody = templateHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${notFoundRender.html}</div>`,
  );
  const final404 = applySeoHead(notFoundBody, notFoundRender.seo, "uz");
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), final404, "utf8");

  console.log(`Prerendered ${ALL_LOCALIZED_ROUTES.length} routes + 404.html successfully.`);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
