/**
 * Real Aura Smile clinic photography served from /public/photos with stable,
 * keyword-bearing file names (indexable by Google/Yandex image search and
 * reusable as absolute URLs inside the Schema.org graph).
 */
const photo = (name, sizes) => {
  const sorted = [...sizes].sort((a, b) => a.w - b.w);
  const largest = sorted[sorted.length - 1];
  return {
    src: `/photos/${name}-${largest.w}.webp`,
    srcSet: sorted.map((s) => `/photos/${name}-${s.w}.webp ${s.w}w`).join(", "),
    width: largest.w,
    height: largest.h,
  };
};

export const CLINIC_PHOTOS = {
  reception: photo("aura-smile-jizzax-qabulxona", [
    { w: 640, h: 480 },
    { w: 1280, h: 960 },
  ]),
  chair: photo("aura-smile-jizzax-stomatologik-kreslo", [
    { w: 640, h: 480 },
    { w: 1280, h: 960 },
  ]),
  suite: photo("aura-smile-jizzax-davolash-kabineti", [{ w: 680, h: 632 }]),
  facade: photo("aura-smile-jizzax-klinika-fasadi", [{ w: 681, h: 474 }]),
  team: photo("aura-smile-jizzax-shifokorlar-jamoasi", [
    { w: 480, h: 380 },
    { w: 640, h: 507 },
    { w: 720, h: 571 },
    { w: 954, h: 756 },
  ]),
};

/** Absolute URLs for Schema.org `image` / `photo` properties. */
export const CLINIC_PHOTO_URLS = (siteUrl) =>
  Object.values(CLINIC_PHOTOS).map((p) => `${siteUrl}${p.src}`);
