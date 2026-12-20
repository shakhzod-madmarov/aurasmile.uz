import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";
import { PrerenderContext, SEO_MARKER_TYPE } from "./context/SeoCollector";

const SEO_MARKER_REGEX = new RegExp(
  `<script[^>]+type=["']${SEO_MARKER_TYPE}["'][^>]*>([\\s\\S]*?)</script>`,
  "i",
);

const decodeHtmlEntities = (str) =>
  str
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

/**
 * Renders any route under Node for build-time static HTML & head metadata extraction.
 */
export async function render(url) {
  // Resolve lazy page modules before writing the static HTML for crawlers.
  const { prelude } = await prerender(
    <PrerenderContext.Provider value={true}>
      <StaticRouter location={url}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </StaticRouter>
    </PrerenderContext.Provider>,
    // Static hosting needs large Suspense boundaries inline, even without JavaScript.
    { progressiveChunkSize: Infinity },
  );

  const rawHtml = await new globalThis.Response(prelude).text();
  let seo = null;
  const match = SEO_MARKER_REGEX.exec(rawHtml);
  if (match && match[1]) {
    try {
      seo = JSON.parse(decodeHtmlEntities(match[1]));
    } catch {
      seo = null;
    }
  }

  const cleanHtml = rawHtml.replace(SEO_MARKER_REGEX, "");
  return { html: cleanHtml, seo };
}
