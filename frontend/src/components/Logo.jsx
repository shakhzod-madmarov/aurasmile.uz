import { Link } from "react-router-dom";
import { AURA_SMILE_CREST_PATH } from "../constants/brandMark";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/**
 * Renders the free-floating Aura Smile tooth-and-profile emblem paired with fluid brand typography
 * adapting cleanly from 320px compact mobile screens through 1440px+ desktop viewports.
 */
export const Logo = ({ variant = "light", compact = false }) => {
  const { lang } = useLanguage();
  const isDark = variant === "dark";
  const uid = isDark ? "Dark" : "Light";

  const subLabel = {
    uz: "Stomatologiya Klinikasi • Jizzax",
    ru: "Стоматология • Джизак",
    en: "Dental Clinic • Jizzakh",
  }[lang];

  const compactSubLabel = {
    uz: "Jizzax • 24/7",
    ru: "Джизак • 24/7",
    en: "Jizzakh • 24/7",
  }[lang];

  return (
    <Link
      to={localizePath("/", lang)}
      className="group inline-flex min-w-0 shrink-0 items-center gap-2 min-[380px]:gap-2.5 xl:gap-3 focus-visible:outline-none"
      aria-label="Aura Smile"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10 xl:h-11 xl:w-11">
        <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-xs" aria-hidden="true">
          <defs>
            <linearGradient id={`auraToothMark${uid}`} x1="12%" y1="10%" x2="88%" y2="90%">
              <stop offset="0%" stopColor={isDark ? "#9ED4D2" : "#3E817F"} />
              <stop offset="55%" stopColor={isDark ? "#CBE2E1" : "#478D8B"} />
              <stop offset="100%" stopColor={isDark ? "#8BBFBD" : "#539A97"} />
            </linearGradient>
          </defs>
          <g transform="translate(-6, -6) scale(1.12)">
            <path fillRule="evenodd" d={AURA_SMILE_CREST_PATH} fill={`url(#auraToothMark${uid})`} />
          </g>
        </svg>
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[13.5px] font-extrabold tracking-wide min-[380px]:text-[15px] sm:text-[17px] xl:text-[1.22rem] ${
            isDark ? "text-[#A7D7D5]" : "text-[#428684]"
          }`}
        >
          AURA SMILE
        </span>
        {!compact && (
          <>
            <span
              className={`mt-0.5 hidden whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.1em] min-[360px]:block sm:hidden lg:block xl:hidden ${
                isDark ? "text-white/70" : "text-ink-muted"
              }`}
            >
              {compactSubLabel}
            </span>
            <span
              className={`mt-1 hidden whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.13em] sm:block lg:hidden xl:block ${
                isDark ? "text-white/70" : "text-ink-muted"
              }`}
            >
              {subLabel}
            </span>
          </>
        )}
      </span>
    </Link>
  );
};
