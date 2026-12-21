import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_LOCALIZED_ROUTES, LANGS, SITE_URL, toCanonicalHref } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
const routes = new Map(ALL_LOCALIZED_ROUTES.map((route) => [route.canonicalUrl, route]));
const titles = new Set();
const descriptions = new Set();
const links = new Map();
const anchors = new Map();
const checkAsset = (url) => {
  const asset = path.join(DIST_DIR, new URL(url, SITE_URL).pathname);
  if (!fs.existsSync(asset) || !fs.statSync(asset).isFile()) throw new Error(`Missing asset ${url}`);
};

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

  const canonical = SITE_URL + "/" + rel.slice(0, -"index.html".length);
  const route = routes.get(canonical);
  if (!route) throw new Error(`Unexpected output path ${rel}`);
  const title = content.match(/<title>([^<]+)<\/title>/i)?.[1];
  const description = content.match(/<meta name="description" content="([^"]+)"/i)?.[1];
  if (!title || titles.has(title) || !description || descriptions.has(description)) {
    throw new Error(`Missing or repeated page title or description in ${rel}`);
  }
  titles.add(title);
  descriptions.add(description);

  if (/<meta name="(?:robots|googlebot|yandex)" content="[^"]*noindex/i.test(content)) {
    throw new Error(`Indexing disabled on sitemap route ${rel}`);
  }
  if (
    !content.includes('rel="icon" href="/favicon-96x96.png"') ||
    !content.includes('rel="icon" href="/favicon-120x120.png"')
  ) {
    throw new Error(`Missing search favicon in ${rel}`);
  }
  if (route.basePath !== "/" && content.includes("/aura_clinic_hero_poster.webp")) {
    throw new Error(`Unexpected homepage poster on ${rel}`);
  }
  const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  anchors.set(canonical, new Set(ids));
  if (ids.length !== anchors.get(canonical).size) throw new Error(`Duplicate HTML id on ${rel}`);
  const targets = [...content.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)]
    .map((m) => new URL(m[1], canonical))
    .filter((url) => url.origin === SITE_URL);
  links.set(canonical, targets);

  for (const [tag] of content.replace(/<noscript>[\s\S]*?<\/noscript>/gi, "").matchAll(/<img\b[^>]*>/gi)) {
    if (!/\salt="[^"]+"/i.test(tag)) throw new Error(`Missing or empty image alt in ${rel}`);
    if (!/\swidth="\d+"/i.test(tag) || !/\sheight="\d+"/i.test(tag)) {
      throw new Error(`Missing image dimensions in ${rel}: ${tag.slice(0, 120)}`);
    }
    const src = tag.match(/\ssrc="(\/[^"]+)"/i)?.[1];
    if (src) checkAsset(src);
    const srcSet = tag.match(/\ssrcset="([^"]+)"/i)?.[1];
    if (srcSet) srcSet.split(",").forEach((item) => checkAsset(item.trim().split(" ")[0]));
  }

  const canonicalMatches = content.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi) || [];
  if (canonicalMatches.length !== 1 || !canonicalMatches[0].includes(`href="${canonical}"`)) {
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
    const expected = toCanonicalHref(route.basePath, hrefCode === "x-default" ? "uz" : hrefCode);
    if (altMatches.length !== 1 || !altMatches[0].includes(`href="${expected}"`)) {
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
  const contacts = clinic.contactPoint || [];
  if (contacts.length < 2 || contacts[0].telephone !== clinic.telephone ||
      new Set(contacts.map((point) => point.telephone)).size !== contacts.length ||
      contacts.some((point) => !content.includes('href="tel:' + point.telephone + '"'))) {
    throw new Error(`Phone links and structured contact points differ in ${rel}`);
  }
  if (clinic.priceRange !== "$$") {
    throw new Error(`Corrupted priceRange "${clinic.priceRange}" in ${rel} (expected "$$")`);
  }
  const page = graph.find((node) => node["@id"] === `${canonical}#webpage`);
  if (page?.url !== canonical || page.inLanguage !== expectedLang || !clinic.logo?.url) {
    throw new Error(`Missing page or clinic identity in ${rel}`);
  }
  checkAsset(clinic.logo.url);
  verifiedJsonLdCount += 1;
}

// Walk from the homepage with static <a href> links, without executing JavaScript.
const reachable = new Set([SITE_URL + "/"]);
for (const source of reachable) {
  for (const target of links.get(source)) {
    const url = target.origin + target.pathname;
    if (!routes.has(url) || (target.hash && !anchors.get(url).has(target.hash.slice(1)))) {
      throw new Error(`Broken internal link on ${source} to ${target.href}`);
    }
    reachable.add(url);
  }
}
for (const url of routes.keys()) {
  if (!reachable.has(url)) throw new Error(`Unreachable page ${url}`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(DIST_DIR, "site.webmanifest"), "utf8"));
for (const { src, sizes } of [...manifest.icons, { src: "/apple-touch-icon.png", sizes: "180x180" }]) {
  const png = fs.readFileSync(path.join(DIST_DIR, src));
  if (png.toString("ascii", 1, 4) !== "PNG" || `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}` !== sizes) {
    throw new Error(`Invalid icon or wrong dimensions for ${src}`);
  }
}
["/favicon.svg", "/favicon.ico", "/safari-pinned-tab.svg"].forEach(checkAsset);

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

const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const url of routes.keys()) {
  if (!sitemapUrls.has(url)) throw new Error(`Missing sitemap entry ${url}`);
}
for (const match of sitemapXml.matchAll(/<(?:image:loc|video:content_loc|video:thumbnail_loc)>([^<]+)</g)) {
  checkAsset(match[1]);
}

console.log(
  `SEO, internal links, icons, images, semantic heading, hreflang & JSON-LD validation passed across ${htmlFiles.length} HTML files (${verifiedJsonLdCount} graphs) + clean 404.html + sitemap.xml.`,
);
