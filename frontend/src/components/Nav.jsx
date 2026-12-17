import { useEffect, useId, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { LANGS, localizePath } from "../utils/language";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon, PhoneIcon } from "./MedicalIcons";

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

  // Close the menu after navigating or when the window grows to desktop width.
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
    <header className="sticky top-0 z-40 w-full border-b border-[#478D8B]/15 bg-white">
      <nav
        aria-label={t(A11Y_LABELS.mainNav)}
        className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-3 py-2 min-[380px]:gap-2.5 min-[380px]:px-4 sm:px-6 sm:py-3 lg:px-6 xl:px-8"
      >
        <Logo variant="light" />

        <ul className="hidden items-center lg:flex lg:gap-0.5 xl:gap-1.5">
          {UI_COPY.nav.links.map((item) => {
            const to = localizePath(item.path, lang);
            return (
              <li key={item.path}>
                <NavLink
                  to={to}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `inline-flex whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition-colors xl:px-4 ${
                      isActive ? "bg-surface-mist text-brand-tealDark" : "text-brand-ink hover:text-brand-tealDark"
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label={t(A11Y_LABELS.languageSwitcher)}
            className="inline-flex items-center rounded-full border border-brand-teal/25 bg-white p-0.5"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                aria-label={LANG_NAMES[code]}
                onClick={() => setLang(code)}
                className={`rounded-full px-2 py-1.5 text-xs font-bold uppercase transition-colors min-[380px]:px-2.5 ${
                  lang === code ? "bg-brand-tealDark text-white" : "text-ink-muted hover:text-brand-tealDark"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleBookClick}
            className="btn-aura-primary !hidden shrink-0 whitespace-nowrap !px-4 !py-2 sm:!inline-flex xl:!px-5"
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

      {/* Menu for phones and tablets */}
      {menuOpen && (
        <div
          id={mobileDrawerId}
          aria-label={t(A11Y_LABELS.mainNav)}
          className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[#478D8B]/15 bg-white px-4 pb-6 pt-3 lg:hidden"
        >
          <ul className="grid gap-1 sm:grid-cols-2">
            {UI_COPY.nav.links.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={localizePath(item.path, lang)}
                  end={item.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold ${
                      isActive ? "bg-surface-mist text-brand-tealDark" : "text-brand-ink"
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
          </ul>

          <p className="mt-4 px-4 text-sm text-ink-muted">
            {t(CLINIC.address)}. {t(CLINIC.hours.badge)}.
          </p>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <button type="button" onClick={handleBookClick} className="btn-aura-primary w-full">
              {t(UI_COPY.nav.bookBtn)}
            </button>
            <a href={primaryPhone.href} className="btn-aura-secondary w-full">
              <PhoneIcon className="h-4 w-4" />
              <span>{primaryPhone.display}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
