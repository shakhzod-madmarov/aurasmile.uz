import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";
import "./index.css";

const rootEl = document.getElementById("root");
const appTree = (
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);

if (rootEl && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, appTree);
} else if (rootEl) {
  createRoot(rootEl).render(appTree);
}
