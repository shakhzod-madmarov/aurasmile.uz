import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { PhoneIcon } from "./MedicalIcons";

/** Call and book buttons that stay at the bottom of the screen on phones. */
export const FloatingActionHub = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  // Out of the way at the top of the page and while the booking form is on screen.
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 639px)");
    let formOnScreen = false;
    let observer;
    const update = () => setVisible(mobile.matches && window.scrollY > 320 && !formOnScreen);
    const watch = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      formOnScreen = false;
      if (mobile.matches) {
        window.addEventListener("scroll", update, { passive: true });
        const form = document.getElementById("uchrashuv-vaqti");
        if (form && window.IntersectionObserver) {
          observer = new IntersectionObserver(([entry]) => {
            formOnScreen = entry.isIntersecting;
            update();
          });
          observer.observe(form);
        }
      }
      update();
    };
    watch();
    mobile.addEventListener("change", watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      mobile.removeEventListener("change", watch);
    };
  }, [pathname]);

  return (
    <div
      role="region"
      aria-label={t({ uz: "Tezkor aloqa", ru: "Быстрая связь", en: "Quick contact" })}
      className={`quick-contact fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1.16fr] gap-2 border-t border-emerald-900/15 bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-transform sm:hidden ${
        visible ? "" : "invisible translate-y-full"
      }`}
    >
      <a href={CLINIC.phones[0].href} className="btn-aura-secondary !px-1.5">
        <PhoneIcon className="h-4 w-4" />
        <span>{t({ uz: "Qo'ng'iroq", ru: "Позвонить", en: "Call" })}</span>
      </a>
      <button type="button" onClick={() => openBooking({ source: "floating" })} className="btn-aura-primary !bg-[#08634d] !px-1.5 hover:!bg-[#084638]">
        {t(UI_COPY.nav.bookBtn)}
      </button>
    </div>
  );
};
