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
        // Queue the original visit and SPA hits immediately. Keep the analytics
        // download out of the critical path, with a fallback for a slow load.
        children: `(function (w, d, id) {
  const ym = w.ym = w.ym || function () { (ym.a = ym.a || []).push(arguments); };
  ym.l = Date.now();
  w.__ymId = id;
  ym(id, "init", {ssr:true, webvisor:true, clickmap:true, referrer:d.referrer, url:location.href, accurateTrackBounce:true, trackLinks:true});
  function load() {
    clearTimeout(timer);
    w.removeEventListener("load", load);
    const script = d.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + id;
    d.head.appendChild(script);
  }
  const timer = setTimeout(load, 4000);
  w.addEventListener("load", load, {once:true});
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
