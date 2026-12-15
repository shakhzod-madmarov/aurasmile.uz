import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "./site-config.mjs";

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
    } else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "404.html") {
      results.push(full);
    }
  }
  return results;
};

const htmlFiles = walkHtml(DIST_DIR);
if (htmlFiles.length === 0) {
  console.error("No HTML files found in dist/. Run vite build + prerender first.");
  process.exit(1);
}

let verifiedJsonLdCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file);
  const content = fs.readFileSync(file, "utf8");

  if (!canonicalRegex.test(content)) {
    throw new Error(`Missing canonical link in ${rel}`);
  }
  if (!/<h1[\s>]/i.test(content)) {
    throw new Error(`Missing <h1> tag in ${rel}`);
  }

  const ldMatches = [...content.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    throw new Error(`No JSON-LD script found in ${rel}`);
  }

  for (const m of ldMatches) {
    const parsed = JSON.parse(m[1]);
    if (parsed["@context"] !== "https://schema.org") {
      throw new Error(`Invalid @context in ${rel}`);
    }
    const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
    const clinic = graph.find(
      (node) =>
        Array.isArray(node["@type"])
          ? node["@type"].includes("Dentist") || node["@type"].includes("DentalClinic")
          : node["@type"] === "Dentist" || node["@type"] === "DentalClinic",
    );
    if (!clinic || !clinic.name || !clinic.telephone || !clinic.address || !clinic.geo) {
      throw new Error(`Incomplete Dentist entity in ${rel}`);
    }
    verifiedJsonLdCount += 1;
  }
}

console.log(`SEO & JSON-LD validation passed across ${htmlFiles.length} HTML files (${verifiedJsonLdCount} graphs).`);
