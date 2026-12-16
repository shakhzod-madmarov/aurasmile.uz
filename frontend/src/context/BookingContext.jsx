import { createContext, useCallback, useContext, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { localizePath, stripLangPrefix } from "../utils/language";
import { useLanguage } from "./LanguageContext";

const BookingContext = createContext({
  openBooking: () => {},
  consumePendingPrefill: () => null,
});

export const BOOKING_PREFILL_EVENT = "aurasmile-prefill-booking";

/**
 * Coordinates booking navigation and service prefilling across all pages.
 * Scrolls smoothly to `#uchrashuv-vaqti` when present on screen or navigates to `/qabul`.
 */
export const BookingProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useLanguage();
  const pendingPrefillRef = useRef(null);

  const consumePendingPrefill = useCallback(() => {
    const data = pendingPrefillRef.current;
    pendingPrefillRef.current = null;
    return data;
  }, []);

  const openBooking = useCallback(
    (options = {}) => {
      const payload = {
        serviceId: options.serviceId || "",
        serviceLabel: options.serviceLabel || "",
        doctorId: options.doctorId || "",
        notes: options.notes || "",
        source: options.source || "cta",
      };
      pendingPrefillRef.current = payload;

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(BOOKING_PREFILL_EVENT, { detail: payload }));
        const targetEl = document.getElementById("uchrashuv-vaqti");
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }

      const currentClean = stripLangPrefix(location.pathname);
      if (currentClean === "/qabul" || currentClean === "/booking") {
        return;
      }
      navigate(localizePath("/qabul#uchrashuv-vaqti", lang));
    },
    [lang, location.pathname, navigate],
  );

  return (
    <BookingContext.Provider value={{ openBooking, consumePendingPrefill }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
