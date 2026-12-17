import { Link } from "react-router-dom";
import { AURA_SMILE_CREST_PATH } from "../constants/brandMark";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/** Clinic emblem and name; the line below the name is hidden where space is tight. */
export const Logo = ({ variant = "light" }) => {
  const { lang } = useLanguage();
  const isDark = variant === "dark";
  const uid = isDark ? "Dark" : "Light";

  const subLabel = {
    uz: "Stomatologiya Klinikasi • Jizzax",
    ru: "Стоматология • Джизак",
    en: "Dental Clinic • Jizzakh",
  }[lang];

  return (
    <Link
      to={localizePath("/", lang)}
      className="inline-flex min-w-0 shrink-0 items-center gap-2 min-[380px]:gap-2.5 xl:gap-3"
      aria-label="Aura Smile"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10 xl:h-11 xl:w-11">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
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
        <span
          className={`mt-1 hidden whitespace-nowrap text-xs font-medium sm:block lg:hidden xl:block ${
            isDark ? "text-white/70" : "text-ink-muted"
          }`}
        >
          {subLabel}
        </span>
      </span>
    </Link>
  );
};
