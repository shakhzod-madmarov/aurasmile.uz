import { createContext } from "react";

/**
 * Indicates whether the tree is currently rendering under Node static prerendering.
 * When true, <Seo> emits an inert script marker element extracted by entry-server.jsx.
 */
export const PrerenderContext = createContext(false);

export const SEO_MARKER_TYPE = "application/x-seo-meta";
