import { useEffect, useState } from "react";
import { CLINIC } from "../constants/clinic";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { PhoneIcon, TelegramIcon } from "./MedicalIcons";

export const FloatingActionHub = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-30 flex items-center gap-1.5 rounded-full border border-[#478D8B]/25 bg-white/95 p-1.5 shadow-card backdrop-blur-md transition-all duration-300 sm:bottom-5 sm:right-5 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href={CLINIC.phones[0].href}
        aria-label={CLINIC.phones[0].display}
        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F1F9F8] px-3 text-xs font-semibold text-[#244E4D] transition-colors hover:bg-[#DDF0EF]"
      >
        <PhoneIcon className="h-3.5 w-3.5 text-[#478D8B]" />
        <span className="hidden sm:inline">24/7</span>
      </a>

      <a
        href={CLINIC.social.telegram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram @Jizzaxstoma"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-skySoft text-brand-ink transition-colors hover:bg-brand-sky"
      >
        <TelegramIcon className="h-4 w-4" />
      </a>

      <button
        type="button"
        onClick={() => openBooking({ source: "floating" })}
        className="inline-flex h-9 items-center rounded-full bg-gradient-to-r from-[#C56816] to-[#E2852E] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:from-[#A8540D] hover:to-[#C56816]"
      >
        {t({ uz: "Qabul", ru: "Запись", en: "Book" })}
      </button>
    </div>
  );
};
