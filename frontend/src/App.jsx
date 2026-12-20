import { lazy, Suspense, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { FloatingActionHub } from "./components/FloatingActionHub";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { A11Y_LABELS } from "./constants/a11yLabels";
import { BookingProvider } from "./context/BookingContext";
import { useLanguage } from "./context/LanguageContext";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { DEFAULT_LANG, LANGS } from "./utils/language";

const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const Booking = lazy(() => import("./pages/Booking").then((m) => ({ default: m.Booking })));
const VisitGuide = lazy(() => import("./pages/VisitGuide"));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const Doctors = lazy(() => import("./pages/Doctors").then((m) => ({ default: m.Doctors })));
const FeedbackGate = lazy(() => import("./pages/FeedbackGate").then((m) => ({ default: m.FeedbackGate })));
const Gallery = lazy(() => import("./pages/Gallery").then((m) => ({ default: m.Gallery })));
const ProblemDetail = lazy(() => import("./pages/ProblemDetail").then((m) => ({ default: m.ProblemDetail })));
const ProblemsHub = lazy(() => import("./pages/ProblemsHub").then((m) => ({ default: m.ProblemsHub })));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail").then((m) => ({ default: m.ServiceDetail })));
const Services = lazy(() => import("./pages/Services").then((m) => ({ default: m.Services })));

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
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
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
      <Route key={`${code}-visit-guide`} path={`${prefix}/jizzaxga-safar`} element={<VisitGuide />} />,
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

      <div className="flex min-h-screen flex-col">
        <Nav />
        <main id="main-content" className="flex-1">
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <ScrollManager />
            <PageViewReporter />
            <Routes>
              {renderLocalizedRoutes()}
              <Route path="/__not-found__" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>

      <FloatingActionHub />
    </BookingProvider>
  );
}

export default App;
