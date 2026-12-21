import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SEARCH_ENGINES } from "./src/constants/siteConfig.js";

const attr = (value) => String(value).replace(/[^\w.:-]/g, "");

/** Adds the ownership codes and statistics counters set in SEARCH_ENGINES. */
const searchEngineTags = () => ({
  name: "aurasmile-search-engine-tags",
  transformIndexHtml() {
    const { googleVerification, yandexVerification, bingVerification, yandexMetrikaId, googleAnalyticsId } =
      SEARCH_ENGINES;
    const tags = [];
    const meta = (name, content) =>
      content && tags.push({ tag: "meta", attrs: { name, content: attr(content) }, injectTo: "head-prepend" });
    meta("google-site-verification", googleVerification);
    meta("yandex-verification", yandexVerification);
    meta("msvalidate.01", bingVerification);

    const metrika = attr(yandexMetrikaId);
    if (/^\d+$/.test(metrika)) {
      tags.push({
        tag: "script",
        // Queue initial visit and SPA hits immediately; defer script download until first
        // interaction or idle after load so analytics never blocks initial mobile rendering.
        children: `(function (w, d, id) {
  var ym = w.ym = w.ym || function () { (ym.a = ym.a || []).push(arguments); };
  ym.l = Date.now();
  w.__ymId = id;
  ym(id, "init", {ssr:true, clickmap:true, referrer:d.referrer, url:location.href, accurateTrackBounce:true, trackLinks:true});
  var loaded = false, timer = 0;
  var events = ["pointerdown", "keydown", "touchstart", "scroll"];
  function cleanup() {
    clearTimeout(timer);
    w.removeEventListener("load", schedule);
    events.forEach(function (ev) { w.removeEventListener(ev, load, true); });
  }
  function load() {
    if (loaded) return;
    loaded = true;
    cleanup();
    var script = d.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + id;
    d.head.appendChild(script);
  }
  function schedule() {
    if (!loaded && !timer) timer = setTimeout(load, 5500);
  }
  events.forEach(function (ev) { w.addEventListener(ev, load, {once:true, passive:true, capture:true}); });
  if (d.readyState === "complete") schedule();
  else w.addEventListener("load", schedule, {once:true});
})(window, document, ${metrika});`,
        injectTo: "head",
      });
      tags.push({
        tag: "noscript",
        children: `<div><img src="https://mc.yandex.ru/watch/${metrika}" style="position:absolute;left:-9999px" alt="" /></div>`,
        injectTo: "body",
      });
    }

    const ga = attr(googleAnalyticsId);
    if (/^G-[A-Z0-9]+$/.test(ga)) {
      tags.push({ tag: "script", attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${ga}` }, injectTo: "head" });
      tags.push({
        tag: "script",
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${ga}");`,
        injectTo: "head",
      });
    }
    return tags;
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), searchEngineTags()],
  server: {
    port: 5173,
  },
  build: {
    assetsInlineLimit: 0,
    manifest: !isSsrBuild,
    sourcemap: false,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes("node_modules")) {
                  if (
                    id.includes("react-dom") ||
                    id.includes("react-router") ||
                    id.includes("/react/") ||
                    id.includes("\\react\\") ||
                    id.includes("scheduler")
                  ) {
                    return "vendor-react";
                  }
                }
                return undefined;
              },
            },
          },
        }),
  },
}));
