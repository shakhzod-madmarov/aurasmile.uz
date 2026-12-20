import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { LANGS, localizePath } from "../utils/language";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon, PhoneIcon } from "./MedicalIcons";

const LANG_NAMES = { uz: "O'zbekcha", ru: "Русский", en: "English" };

export const Nav = () => {
  const { lang, t } = useLanguage();
  const { pathname, search, hash } = useLocation();
  const [hydrated, setHydrated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    setHydrated(true);
    setMenuOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 72rem)");
    const dismissOutside = (event) => {
      if (!navRef.current.contains(event.target)) closeMenu();
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleRef.current.focus();
      }
    };
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  const bookingLink = (
    <Link className="nav-book" to={localizePath("/qabul", lang)} onClick={closeMenu}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
      </svg>
      {t(UI_COPY.nav.bookBtn)}
    </Link>
  );

  return (
    <header className="clinic-header sticky top-0 z-40 text-white">
      <nav ref={navRef} aria-label={t(A11Y_LABELS.mainNav)}
        className="clinic-nav mx-auto flex max-w-7xl items-center justify-between px-3 min-[380px]:px-4 sm:px-6 xl:px-8">
        <Logo variant="dark" />
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls={drawerId}
          aria-label={menuOpen ? t(A11Y_LABELS.closeMenu) : t(A11Y_LABELS.openMenu)}
          className="nav-toggle order-last h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/10"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <div id={drawerId} className="nav-panel" data-open={menuOpen}>
          <ul>
            {UI_COPY.nav.links.map((item) => (
              <li key={item.path}>
                <NavLink to={localizePath(item.path, lang)} end={item.path === "/"}
                  onClick={closeMenu} className="nav-page">
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-contact">
            {bookingLink}
            <div className="grid sm:grid-cols-2">
              {CLINIC.phones.map((phone) => (
                <a key={phone.raw} href={phone.href} className="inline-flex min-h-11 items-center justify-center gap-2 font-bold">
                  <PhoneIcon className="h-4 w-4" />
                  <span className="sr-only">{t(phone.label)}</span>
                  {phone.display}
                </a>
              ))}
            </div>
            <p className="text-center text-xs leading-relaxed text-emerald-50/80">
              {t(CLINIC.address)}. {t(CLINIC.hours.badge)}.
            </p>
          </div>
        </div>
        <div className="nav-tools flex shrink-0 items-center">
          <div role="group" aria-label={t(A11Y_LABELS.languageSwitcher)}
            className="nav-langs flex rounded-full border border-white/20 bg-black/10 p-0.5">
            {LANGS.map((code) => (
              <Link
                key={code}
                to={localizePath(pathname, code) + (hydrated ? search + hash : "")}
                hrefLang={code}
                lang={code}
                aria-current={lang === code ? "true" : undefined}
                aria-label={`${code.toUpperCase()} — ${LANG_NAMES[code]}`}
                className="grid place-items-center rounded-full text-xs font-bold uppercase transition-colors hover:bg-white/10"
                onClick={closeMenu}
              >
                {code}
              </Link>
            ))}
          </div>
          {bookingLink}
        </div>
      </nav>
    </header>
  );
};
