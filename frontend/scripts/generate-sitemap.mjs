import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE_ROUTES, LANGS, toCanonicalHref } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
const today = new Date().toISOString().slice(0, 10);

const getPriority = (basePath) => {
  if (basePath === "/") return "1.0";
  if (basePath === "/xizmatlar" || basePath === "/qabul") return "0.9";
  if (basePath.startsWith("/xizmatlar/")) return "0.85";
  return "0.75";
};

const urls = BASE_ROUTES.flatMap((basePath) => {
  const alternates = LANGS.map(
    (code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${toCanonicalHref(basePath, code)}" />`,
  );
  alternates.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${toCanonicalHref(basePath, "uz")}" />`,
  );

  return LANGS.map((lang) => {
    const loc = toCanonicalHref(basePath, lang);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>${getPriority(basePath)}</priority>`,
      ...alternates,
      "  </url>",
    ].join("\n");
  });
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} localized URLs.`);
