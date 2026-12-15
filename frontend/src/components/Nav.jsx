import { useEffect, useId, useState } from "react";
import { NavLink } from "react-router-dom";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileDrawerId = useId();

  useEffect(() => {
    if (!menuOpen || typeof window === "undefined") return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const primaryPhone = CLINIC.phones[0];

  const handleBookClick = () => {
    setMenuOpen(false);
    openBooking({ source: "nav" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#478D8B]/15 bg-[#fffcf8]/92 backdrop-blur-xl shadow-nav">
      <nav
        aria-label={t(A11Y_LABELS.mainNav)}
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8"
      >
        <Logo variant="light" />

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1.5 lg:flex">
          {UI_COPY.nav.links.map((item) => {
            const to = localizePath(item.path, lang);
            return (
              <li key={item.path}>
                <NavLink
                  to={to}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-[13px] font-semibold tracking-tight transition-all ${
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

        {/* Language + Warm Terracotta Pill CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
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
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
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
            className="btn-aura-primary hidden px-5 py-2.5 text-xs sm:inline-flex"
          >
            {t(UI_COPY.nav.bookBtn)}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={mobileDrawerId}
            aria-label={menuOpen ? t(A11Y_LABELS.closeMenu) : t(A11Y_LABELS.openMenu)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#478D8B]/25 bg-white text-brand-ink lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div
          id={mobileDrawerId}
          aria-label={t(A11Y_LABELS.mainNav)}
          className="border-t border-[#478D8B]/15 bg-[#fffcf8] px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {UI_COPY.nav.links.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={localizePath(item.path, lang)}
                  end={item.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-2.5 text-sm font-semibold ${
                      isActive
                        ? "border border-[#478D8B]/20 bg-[#EDF8F7] text-[#244E4D] shadow-xs"
                        : "text-brand-ink hover:bg-[#F3FAFA]"
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-2 border-t border-[#478D8B]/15 pt-4 sm:grid-cols-2">
            <button type="button" onClick={handleBookClick} className="btn-aura-primary w-full py-3">
              {t(UI_COPY.nav.bookBtn)}
            </button>
            <a href={primaryPhone.href} className="btn-aura-sky w-full justify-center py-3 text-center">
              <PhoneIcon className="h-4 w-4 text-brand-orangeDark" />
              <span>{primaryPhone.display}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
