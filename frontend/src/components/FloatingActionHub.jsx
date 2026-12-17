import { useEffect, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { PhoneIcon } from "./MedicalIcons";

/** Call and book buttons that stay at the bottom of the screen on phones. */
export const FloatingActionHub = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  // Out of the way at the top of the page and while the booking form is on screen.
  useEffect(() => {
    const update = () => {
      const form = document.getElementById("uchrashuv-vaqti")?.getBoundingClientRect();
      const formOnScreen = Boolean(form) && form.top < window.innerHeight && form.bottom > 0;
      setVisible(window.scrollY > 320 && !formOnScreen);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      role="region"
      aria-label={t({ uz: "Tezkor aloqa", ru: "Быстрая связь", en: "Quick contact" })}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-brand-teal/20 bg-white px-4 py-2.5 transition-transform sm:hidden ${
        visible ? "" : "invisible translate-y-full"
      }`}
    >
      <a href={CLINIC.phones[0].href} className="btn-aura-secondary !px-3">
        <PhoneIcon className="h-4 w-4" />
        <span>{t({ uz: "Qo'ng'iroq", ru: "Позвонить", en: "Call" })}</span>
      </a>
      <button type="button" onClick={() => openBooking({ source: "floating" })} className="btn-aura-primary !px-3">
        {t(UI_COPY.nav.bookBtn)}
      </button>
    </div>
  );
};
