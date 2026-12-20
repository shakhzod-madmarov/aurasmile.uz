import { Link } from "react-router-dom";
import { AURA_SMILE_CREST_PATH, AURA_SMILE_TILE_COLOR } from "../constants/brandMark";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/** Clinic emblem and name; the tagline hides automatically where space is tight. */
export const Logo = ({ variant = "light" }) => {
  const { lang } = useLanguage();
  const isDark = variant === "dark";

  const subLabel = {
    uz: "Stomatologiya • Jizzax",
    ru: "Стоматология • Джизак",
    en: "Dental clinic • Jizzakh",
  }[lang];

  return (
    <Link
      to={localizePath("/", lang)}
      className="clinic-logo group inline-flex min-h-11 min-w-0 shrink-0 items-center gap-2 min-[380px]:gap-2.5 xl:gap-3"
      aria-label="Aura Smile"
    >
      <svg viewBox="6 6 88 88" aria-hidden="true"
        className="h-8 w-8 shrink-0 min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10 xl:h-11 xl:w-11">
        <path d={AURA_SMILE_CREST_PATH} fill={isDark ? "#fff" : AURA_SMILE_TILE_COLOR} />
      </svg>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-sm font-bold tracking-[0.045em] min-[380px]:text-base sm:text-[1.2rem] xl:text-[1.32rem] ${
            isDark ? "text-white" : "text-[#084638]"
          }`}
        >
          AURA SMILE
        </span>
        <span
          className={`mt-1 hidden whitespace-nowrap text-[11px] font-medium tracking-[0.015em] min-[420px]:block ${
            isDark ? "text-[#D8F6E9]" : "text-ink-muted"
          }`}
        >
          {subLabel}
        </span>
      </span>
    </Link>
  );
};
