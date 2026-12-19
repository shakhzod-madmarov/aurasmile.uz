import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_LOCALIZED_ROUTES, LANGS, SITE_URL } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
const escapedSiteUrl = SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const canonicalRegex = new RegExp(`<link\\s+rel=["']canonical["'][^>]+href=["']${escapedSiteUrl}`, "i");

const walkHtml = (dir) => {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "404.html" && !/^(yandex_|google)[0-9a-z]+\.html$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
};

const htmlFiles = walkHtml(DIST_DIR);
if (htmlFiles.length !== ALL_LOCALIZED_ROUTES.length) {
  throw new Error(`Expected ${ALL_LOCALIZED_ROUTES.length} HTML files in dist/, found ${htmlFiles.length}`);
}

let verifiedJsonLdCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");

  const canonicalMatches = content.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi) || [];
  if (canonicalMatches.length !== 1 || !canonicalRegex.test(canonicalMatches[0])) {
    throw new Error(`Expected exact single valid canonical link in ${rel}, found ${canonicalMatches.length}`);
  }

  const h1Matches = content.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    throw new Error(`Expected exact single <h1> tag in ${rel}, found ${h1Matches.length}`);
  }

  const langMatch = /<html\s+lang=["']([^"']+)["']/i.exec(content);
  const expectedLang = rel.startsWith("ru/") ? "ru" : rel.startsWith("en/") ? "en" : "uz";
  if (!langMatch || langMatch[1] !== expectedLang) {
    throw new Error(`Unexpected <html lang> "${langMatch?.[1]}" in ${rel} (expected "${expectedLang}")`);
  }

  for (const hrefCode of [...LANGS, "x-default"]) {
    const altMatches =
      content.match(new RegExp(`<link\\b[^>]*rel=["']alternate["'][^>]+hreflang=["']${hrefCode}["'][^>]*>`, "gi")) || [];
    if (altMatches.length !== 1) {
      throw new Error(`Expected exact single hreflang="${hrefCode}" alternate in ${rel}, found ${altMatches.length}`);
    }
  }

  const ogLocaleMatches = [...content.matchAll(/<meta\b[^>]*property=["']og:locale["'][^>]*content=["']([^"']+)["'][^>]*>/gi)];
  if (ogLocaleMatches.length !== 1) {
    throw new Error(`Expected exact single og:locale in ${rel}, found ${ogLocaleMatches.length}`);
  }
  const primaryOgLocale = ogLocaleMatches[0][1];
  const ogAltMatches = [...content.matchAll(/<meta\b[^>]*property=["']og:locale:alternate["'][^>]*content=["']([^"']+)["'][^>]*>/gi)].map(
    (m) => m[1],
  );
  if (new Set(ogAltMatches).size !== ogAltMatches.length || ogAltMatches.includes(primaryOgLocale)) {
    throw new Error(`Duplicate or conflicting og:locale:alternate tags in ${rel}: ${ogAltMatches.join(", ")}`);
  }

  const iconQueryMatches = content.match(
    /<(?:link|meta)\b[^>]*(?:rel=["'](?:icon|shortcut icon|apple-touch-icon|mask-icon|manifest|yandex-tableau-widget)["']|name=["']msapplication-config["'])[^>]*\?v=/gi,
  );
  if (iconQueryMatches?.length) {
    throw new Error(`Unstable ?v= query parameter found on icon/manifest tag in ${rel}`);
  }

  const ldMatches = [...content.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length !== 1) {
    throw new Error(`Expected exact single JSON-LD script in ${rel}, found ${ldMatches.length}`);
  }

  const parsed = JSON.parse(ldMatches[0][1]);
  if (parsed["@context"] !== "https://schema.org") {
    throw new Error(`Invalid @context in ${rel}`);
  }
  const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
  const clinic = graph.find((node) =>
    Array.isArray(node["@type"])
      ? node["@type"].includes("Dentist") || node["@type"].includes("DentalClinic")
      : node["@type"] === "Dentist" || node["@type"] === "DentalClinic",
  );
  if (!clinic || !clinic.name || !clinic.telephone || !clinic.address || !clinic.geo) {
    throw new Error(`Incomplete Dentist entity in ${rel}`);
  }
  if (clinic.priceRange !== "$$") {
    throw new Error(`Corrupted priceRange "${clinic.priceRange}" in ${rel} (expected "$$")`);
  }
  verifiedJsonLdCount += 1;
}

const notFoundPath = path.join(DIST_DIR, "404.html");
if (!fs.existsSync(notFoundPath)) {
  throw new Error("Missing dist/404.html");
}
const html404 = fs.readFileSync(notFoundPath, "utf8");
if (!/<meta\s+name=["']robots["'][^>]+content=["']noindex,\s*nofollow["']/i.test(html404)) {
  throw new Error("404.html must declare noindex, nofollow");
}
if (/<link\s+rel=["']canonical["']/i.test(html404)) {
  throw new Error("404.html must not contain a canonical link");
}
if (/<script\b[^>]*type=["']application\/ld\+json["']/i.test(html404)) {
  throw new Error("404.html must not leak baseline clinic JSON-LD");
}

const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  throw new Error("Missing dist/sitemap.xml");
}
const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const locCount = (sitemapXml.match(/<loc>/g) || []).length;
if (locCount !== ALL_LOCALIZED_ROUTES.length) {
  throw new Error(`Sitemap <loc> count (${locCount}) mismatches localized routes (${ALL_LOCALIZED_ROUTES.length})`);
}

console.log(
  `SEO, semantic heading, hreflang & JSON-LD validation passed across ${htmlFiles.length} HTML files (${verifiedJsonLdCount} graphs) + clean 404.html + sitemap.xml.`,
);
