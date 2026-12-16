import { useEffect, useId, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { LANGS, localizePath } from "../utils/language";
import { Logo } from "./Logo";
import { CloseIcon, MapPinIcon, MenuIcon, PhoneIcon } from "./MedicalIcons";

const LANG_NAMES = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English",
};

export const Nav = () => {
  const { lang, setLang, t } = useLanguage();
  const { openBooking } = useBooking();
  const { pathname, search } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileDrawerId = useId();

  const primaryPhone = CLINIC.phones[0];

  // Auto-close mobile/tablet navigation drawer cleanly when navigating or resizing to desktop.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    if (!menuOpen || typeof window === "undefined") return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const handleBookClick = () => {
    setMenuOpen(false);
    openBooking({ source: "nav" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#478D8B]/15 bg-[#fffcf8]/96 md:bg-[#fffcf8]/92 md:backdrop-blur-md shadow-nav">
      <nav
        aria-label={t(A11Y_LABELS.mainNav)}
        className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-3 py-2 min-[380px]:gap-2.5 min-[380px]:px-4 sm:px-6 sm:py-3 lg:px-6 xl:px-8"
      >
        <Logo variant="light" />

        {/* Desktop Links (Single-row aligned cleanly from 1024px upwards across UZ/RU/EN) */}
        <ul className="hidden items-center lg:flex lg:gap-0.5 xl:gap-1.5">
          {UI_COPY.nav.links.map((item) => {
            const to = localizePath(item.path, lang);
            return (
              <li key={item.path}>
                <NavLink
                  to={to}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `inline-flex whitespace-nowrap rounded-full font-semibold tracking-tight transition-all lg:px-3 lg:py-1.5 lg:text-[12.5px] xl:px-4 xl:py-2 xl:text-[13px] ${
                      isActive
                        ? "border border-[#478D8B]/25 bg-[#EDF8F7] text-[#244E4D] shadow-xs"
                        : "text-brand-ink/80 hover:bg-[#F3FAFA] hover:text-[#244E4D]"
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Pill + Tablet/Desktop Book CTA + Mobile/Tablet Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label={t(A11Y_LABELS.languageSwitcher)}
            className="inline-flex items-center rounded-full border border-[#478D8B]/20 bg-white p-0.5 shadow-sm"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                aria-label={LANG_NAMES[code]}
                onClick={() => setLang(code)}
                className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider transition-all min-[380px]:px-2.5 min-[380px]:text-[11px] ${
                  lang === code
                    ? "bg-[#478D8B] text-white"
                    : "text-ink-muted hover:text-[#244E4D]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleBookClick}
            className="btn-aura-primary hidden shrink-0 whitespace-nowrap sm:inline-flex sm:px-4 sm:py-2 sm:text-xs xl:px-5 xl:py-2.5"
          >
            {t(UI_COPY.nav.bookBtn)}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={mobileDrawerId}
            aria-label={menuOpen ? t(A11Y_LABELS.closeMenu) : t(A11Y_LABELS.openMenu)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#478D8B]/25 bg-white text-brand-ink transition-colors hover:border-[#478D8B] min-[380px]:h-10 min-[380px]:w-10 lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Adaptive Mobile & Tablet Navigation Drawer (< 1024px) */}
      {menuOpen && (
        <div
          id={mobileDrawerId}
          aria-label={t(A11Y_LABELS.mainNav)}
          className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[#478D8B]/15 bg-[#fffcf8] px-4 pb-6 pt-3 shadow-xl lg:hidden"
        >
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {UI_COPY.nav.links.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={localizePath(item.path, lang)}
                  end={item.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border border-[#478D8B]/20 bg-[#EDF8F7] text-[#244E4D] shadow-xs"
                        : "text-brand-ink hover:bg-[#F3FAFA]"
                    }`
                  }
                >
                  <span>{t(item.label)}</span>
                  <span aria-hidden="true" className="text-xs opacity-50">→</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#478D8B]/15 bg-[#F4FBFB] px-4 py-3 text-xs text-brand-ink">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#478D8B]" />
            <span>{t(CLINIC.address)} • {t(CLINIC.hours.badge)}</span>
          </div>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <button type="button" onClick={handleBookClick} className="btn-aura-primary w-full py-3.5 text-xs sm:text-sm">
              {t(UI_COPY.nav.bookBtn)}
            </button>
            <a href={primaryPhone.href} className="btn-aura-sky w-full justify-center py-3.5 text-center text-xs sm:text-sm">
              <PhoneIcon className="h-4 w-4 text-brand-orangeDark" />
              <span>{primaryPhone.display}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
