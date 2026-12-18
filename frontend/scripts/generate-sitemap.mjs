import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { BASE_ROUTES, LANGS, SITE_LASTMOD, SITE_URL, toCanonicalHref } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The date of the last commit, so search engines see when the site really changed.
const LASTMOD = (() => {
  try {
    const date = execSync("git log -1 --format=%cs", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : SITE_LASTMOD;
  } catch {
    return SITE_LASTMOD;
  }
})();
const DIST_DIR = path.resolve(__dirname, "../dist");
const MANIFEST_PATH = path.join(DIST_DIR, ".vite", "manifest.json");

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const loadManifestAssets = () => {
  if (!fs.existsSync(MANIFEST_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return {};
  }
};

const manifest = loadManifestAssets();
const findManifestAsset = (partialName) => {
  const entry = Object.entries(manifest).find(([k]) => k.includes(partialName));
  return entry?.[1]?.file ? `${SITE_URL}/${entry[1].file}` : null;
};

const SERVICE_IMAGE_MAP = {
  "/xizmatlar/implantatsiya": { key: "treatment_implant", title: "Aura Smile — Tish implantatsiyasi Jizzax" },
  "/xizmatlar/breketlar": { key: "treatment_braces", title: "Aura Smile — Breketlar WebCeph Jizzax" },
  "/xizmatlar/tish-davolash": { key: "treatment_therapy", title: "Aura Smile — Tish davolash Kofferdam" },
  "/xizmatlar/bolalar-stomatologiyasi": { key: "treatment_kids", title: "Aura Smile — Bolalar stomatologiyasi Jizzax" },
  "/xizmatlar/restavratsiya-plomba": { key: "treatment_restoration", title: "Aura Smile — Anatomik restavratsiya" },
  "/xizmatlar/metalkeramika-sirkon": { key: "treatment_crowns", title: "Aura Smile — Metalkeramika va sirkon tojlar" },
  "/xizmatlar/vinirlar": { key: "treatment_veneers", title: "Aura Smile — Estetik vinirlar Jizzax" },
  "/xizmatlar/oqartirish": { key: "treatment_whitening", title: "Aura Smile — Tish oqartirish Jizzax" },
  "/xizmatlar/chistka": { key: "treatment_cleaning", title: "Aura Smile — Professional chistka AirFlow" },
};

const CLINIC_IMAGES = [
  { key: "clinic_reception", title: "Aura Smile Jizzax — 24/7 Qabulxona" },
  { key: "clinic_room_1", title: "Aura Smile Jizzax — Zamonaviy stomatologiya kabineti" },
  { key: "clinic_room_2", title: "Aura Smile Jizzax — Shisha to'siqli davolash xonasi" },
  { key: "clinic_lobby", title: "Aura Smile Jizzax — Bemorlar kutish hududi" },
];

const PUBLIC_CLINIC_PHOTOS = [
  { path: "/photos/aura-smile-jizzax-qabulxona-1280.webp", title: "Aura Smile Jizzax — Qabulxona va davolash kabineti" },
  { path: "/photos/aura-smile-jizzax-stomatologik-kreslo-1280.webp", title: "Aura Smile Jizzax — Zamonaviy stomatologik kreslo" },
  { path: "/photos/aura-smile-jizzax-davolash-kabineti-680.webp", title: "Aura Smile Jizzax — Marmar devorli davolash kabineti" },
  { path: "/photos/aura-smile-jizzax-klinika-fasadi-681.webp", title: "Aura Smile Jizzax — Klinika kirishi, Gavhar ko'chasi 85" },
  { path: "/photos/aura-smile-jizzax-shifokorlar-jamoasi-954.webp", title: "Aura Smile Jizzax — Toshkentda ishlagan shifokorlar jamoasi" },
];

const DOCTOR_PHOTOS = [
  { slug: "abrorbek-usarov", name: "Abrorbek Usarov, ortoped-ortodont" },
  { slug: "sardor-sharafiddinov", name: "Sardor Sharafiddinov, jarroh stomatolog" },
  { slug: "malika-abduraximova", name: "Malika Abduraximova, terapevt-gigienist" },
  { slug: "samandar-xolmirzayev", name: "Samandar Xolmirzayev, stomatolog" },
  { slug: "maruf-abdusamadov", name: "Ma'ruf Abdusamadov, terapevt stomatolog" },
];

const getPriority = (basePath) => {
  if (basePath === "/") return "1.0";
  if (basePath === "/xizmatlar" || basePath === "/qabul") return "0.9";
  if (basePath.startsWith("/xizmatlar/")) return "0.85";
  if (basePath === "/tish-muammolari") return "0.85";
  if (basePath.startsWith("/tish-muammolari/")) return "0.8";
  return "0.75";
};

const getImagesForRoute = (basePath) => {
  const images = [];
  if (basePath === "/" || basePath === "/galereya" || basePath === "/biz-haqimizda") {
    CLINIC_IMAGES.forEach((img) => {
      const url = findManifestAsset(img.key);
      if (url) images.push({ url, title: img.title });
    });
    PUBLIC_CLINIC_PHOTOS.forEach((img) => images.push({ url: `${SITE_URL}${img.path}`, title: img.title }));
  }
  if (basePath === "/shifokorlar") {
    DOCTOR_PHOTOS.forEach((doc) =>
      images.push({ url: `${SITE_URL}/photos/shifokorlar/${doc.slug}-800.webp`, title: `${doc.name} — Aura Smile Jizzax` }),
    );
  }
  if (SERVICE_IMAGE_MAP[basePath]) {
    const svcImg = SERVICE_IMAGE_MAP[basePath];
    const url = findManifestAsset(svcImg.key);
    if (url) images.push({ url, title: svcImg.title });
  }
  if (basePath === "/") {
    images.push({
      url: `${SITE_URL}/aurasmile_og.jpg`,
      title: "Aura Smile — Jizzaxda 24/7 Stomatologiya Klinikasi",
    });
  }
  return images;
};

const urls = BASE_ROUTES.flatMap((basePath) => {
  const alternates = LANGS.map(
    (code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${toCanonicalHref(basePath, code)}" />`,
  );
  alternates.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${toCanonicalHref(basePath, "uz")}" />`,
  );

  const routeImages = getImagesForRoute(basePath).map(
    (img) =>
      `    <image:image>\n      <image:loc>${escapeXml(img.url)}</image:loc>\n      <image:title>${escapeXml(
        img.title,
      )}</image:title>\n    </image:image>`,
  );

  const videoBlock =
    basePath === "/"
      ? [
          "    <video:video>",
          `      <video:thumbnail_loc>${SITE_URL}/aura_clinic_hero_poster.webp</video:thumbnail_loc>`,
          "      <video:title>Aura Smile Jizzax — Clinic Reception &amp; Dental Suites Tour</video:title>",
          "      <video:description>Virtual tour inside Aura Smile 24/7 dental clinic at 85 Gavhar St, Tashlak MFY, Jizzakh.</video:description>",
          `      <video:content_loc>${SITE_URL}/aura_clinic_hero.mp4</video:content_loc>`,
          "      <video:duration>19</video:duration>",
          "    </video:video>",
        ]
      : [];

  return LANGS.map((lang) => {
    const loc = toCanonicalHref(basePath, lang);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${LASTMOD}</lastmod>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>${getPriority(basePath)}</priority>`,
      ...alternates,
      ...routeImages,
      ...videoBlock,
      "  </url>",
    ].join("\n");
  });
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} localized URLs, image & video metadata.`);
