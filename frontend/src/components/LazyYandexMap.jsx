import { useEffect, useRef, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { MapPinIcon } from "./MedicalIcons";

/**
 * Viewport-triggered Yandex Maps iframe wrapper that avoids downloading external map tiles & widgets
 * during initial above-the-fold page load while preserving fixed container geometry (CLS = 0).
 */
export const LazyYandexMap = ({ heightClass = "h-full w-full", compact = false }) => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldMount) return undefined;

    if (typeof window === "undefined" || typeof window.IntersectionObserver !== "function") {
      setShouldMount(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div ref={containerRef} className={`relative ${heightClass}`}>
      {shouldMount ? (
        <iframe
          src={CLINIC.maps.yandexWidgetSrc}
          title={t(UI_COPY.footer.mapFrameTitle)}
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen={!compact}
          loading="lazy"
          className="h-full w-full"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 text-center ${
            compact ? "bg-[#0F2322] px-4 text-[#CBE2E1]" : "bg-[#EEF7F7] px-6 text-[#244E4D]"
          }`}
        >
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
              compact ? "bg-white/10 text-[#FFEE91]" : "bg-white text-[#478D8B] shadow-xs"
            }`}
          >
            <MapPinIcon className="h-5 w-5" />
          </span>
          <p className="font-display text-xs font-bold sm:text-sm">{t(CLINIC.address)}</p>
          <button
            type="button"
            onClick={() => setShouldMount(true)}
            className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
              compact
                ? "border-[#8BBFBD]/40 bg-white/10 text-white hover:bg-[#478D8B]"
                : "border-[#478D8B]/30 bg-white text-[#244E4D] hover:bg-[#478D8B] hover:text-white"
            }`}
          >
            {t({ uz: "Xaritani yuklash", ru: "Загрузить карту", en: "Load Interactive Map" })}
          </button>
        </div>
      )}
    </div>
  );
};
