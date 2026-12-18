import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { FloatingActionHub } from "./components/FloatingActionHub";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { A11Y_LABELS } from "./constants/a11yLabels";
import { BookingProvider } from "./context/BookingContext";
import { useLanguage } from "./context/LanguageContext";
import { About } from "./pages/About";
import { Booking } from "./pages/Booking";
import { Contact } from "./pages/Contact";
import { Doctors } from "./pages/Doctors";
import { FeedbackGate } from "./pages/FeedbackGate";
import { Gallery } from "./pages/Gallery";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ProblemDetail } from "./pages/ProblemDetail";
import { ProblemsHub } from "./pages/ProblemsHub";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Services } from "./pages/Services";
import { DEFAULT_LANG, LANGS } from "./utils/language";

// The statistics counters count the first page on load; later pages change without a reload.
const PageViewReporter = () => {
  const { pathname } = useLocation();
  const firstView = useRef(true);

  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    if (typeof window.ym === "function" && window.__ymId) {
      window.ym(window.__ymId, "hit", window.location.href, { title: document.title, referer: document.referrer });
    }
  }, [pathname]);

  return null;
};

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const renderLocalizedRoutes = () =>
  LANGS.flatMap((code) => {
    const prefix = code === DEFAULT_LANG ? "" : `/${code}`;
    return [
      <Route key={`${code}-home`} path={prefix || "/"} element={<Home />} />,
      <Route key={`${code}-services`} path={`${prefix}/xizmatlar`} element={<Services />} />,
      <Route key={`${code}-services-en`} path={`${prefix}/services`} element={<Services />} />,
      <Route key={`${code}-service-detail`} path={`${prefix}/xizmatlar/:slug`} element={<ServiceDetail />} />,
      <Route key={`${code}-service-detail-en`} path={`${prefix}/services/:slug`} element={<ServiceDetail />} />,
      <Route key={`${code}-problems`} path={`${prefix}/tish-muammolari`} element={<ProblemsHub />} />,
      <Route key={`${code}-problem-detail`} path={`${prefix}/tish-muammolari/:slug`} element={<ProblemDetail />} />,
      <Route key={`${code}-doctors`} path={`${prefix}/shifokorlar`} element={<Doctors />} />,
      <Route key={`${code}-doctors-en`} path={`${prefix}/doctors`} element={<Doctors />} />,
      <Route key={`${code}-about`} path={`${prefix}/biz-haqimizda`} element={<About />} />,
      <Route key={`${code}-about-en`} path={`${prefix}/about`} element={<About />} />,
      <Route key={`${code}-gallery`} path={`${prefix}/galereya`} element={<Gallery />} />,
      <Route key={`${code}-gallery-en`} path={`${prefix}/gallery`} element={<Gallery />} />,
      <Route key={`${code}-contact`} path={`${prefix}/aloqa`} element={<Contact />} />,
      <Route key={`${code}-contact-en`} path={`${prefix}/contact`} element={<Contact />} />,
      <Route key={`${code}-booking`} path={`${prefix}/qabul`} element={<Booking />} />,
      <Route key={`${code}-booking-en`} path={`${prefix}/booking`} element={<Booking />} />,
      <Route key={`${code}-feedback`} path={`${prefix}/baho`} element={<FeedbackGate />} />,
      <Route key={`${code}-feedback-en`} path={`${prefix}/review`} element={<FeedbackGate />} />,
    ];
  });

export function App() {
  const { t } = useLanguage();

  return (
    <BookingProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand-orangeAction focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {t(A11Y_LABELS.skipToContent)}
      </a>

      <ScrollManager />
      <PageViewReporter />

      <div className="flex min-h-screen flex-col">
        <Nav />
        <main id="main-content" className="flex-1">
          <Routes>
            {renderLocalizedRoutes()}
            <Route path="/__not-found__" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>

      <FloatingActionHub />
    </BookingProvider>
  );
}

export default App;
