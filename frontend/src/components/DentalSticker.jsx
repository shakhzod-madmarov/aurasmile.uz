import { AURA_SMILE_CREST_PATH } from "../constants/brandMark";
import { CameraIcon, ClockIcon, ShieldCheckIcon, SparklesIcon, ToothIcon } from "./MedicalIcons";

const STICKER_STYLES = {
  terracotta: {
    ring: "border-[#E2852E]/35 bg-gradient-to-br from-[#FFEE91]/60 via-[#FFF9EC] to-white shadow-[0_8px_18px_-8px_rgba(197,104,22,0.28)]",
    iconColor: "text-brand-orangeDark",
    dot: "bg-[#E2852E]",
  },
  gold: {
    ring: "border-[#F5C857] bg-gradient-to-br from-[#FFEE91]/85 via-[#FFFCF0] to-white shadow-[0_8px_18px_-8px_rgba(245,200,87,0.45)]",
    iconColor: "text-brand-orangeDeep",
    dot: "bg-[#F5C857]",
  },
  sky: {
    ring: "border-[#ABE0F0] bg-gradient-to-br from-[#ABE0F0]/55 via-[#F4FCFF] to-white shadow-[0_8px_18px_-8px_rgba(71,141,139,0.24)]",
    iconColor: "text-[#377270]",
    dot: "bg-[#8BBFBD]",
  },
  teal: {
    ring: "border-[#478D8B]/30 bg-gradient-to-br from-[#8BBFBD]/50 via-[#DDF0EF] to-[#F6FCFC] shadow-[0_8px_18px_-8px_rgba(71,141,139,0.3)]",
    iconColor: "text-[#377270]",
    dot: "bg-[#478D8B]",
  },
  crest: {
    ring: "border-transparent bg-transparent shadow-none ring-0",
    iconColor: "text-[#478D8B]",
    dot: "bg-[#478D8B]",
  },
  crestLight: {
    ring: "border-transparent bg-transparent shadow-none ring-0",
    iconColor: "text-[#A7D7D5]",
    dot: "bg-[#A7D7D5]",
  },
};

const ICON_MAP = {
  clock: ClockIcon,
  shield: ShieldCheckIcon,
  camera: CameraIcon,
  sparkles: SparklesIcon,
  tooth: ToothIcon,
};

/**
 * Tactile clinical seal sticker — renders the free-floating tooth model cleanly for
 * crest placements or layered glossy icon badges for clinical highlights.
 */
export const DentalSticker = ({
  icon = "crest",
  variant = "crest",
  size = 52,
}) => {
  const palette = STICKER_STYLES[variant] || STICKER_STYLES.crest;
  const IconComp = ICON_MAP[icon] || null;
  const isBareCrest = !IconComp && (variant === "crest" || variant === "crestLight");

  if (isBareCrest) {
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 select-none"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" className="h-[92%] w-[92%] drop-shadow-xs">
          <g transform="translate(-6, -6) scale(1.12)">
            <path
              fillRule="evenodd"
              d={AURA_SMILE_CREST_PATH}
              fill={variant === "crestLight" ? "#A7D7D5" : "#478D8B"}
            />
          </g>
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl border ring-1 ring-inset ring-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 select-none ${palette.ring}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {IconComp ? (
        <IconComp className={`h-1/2 w-1/2 ${palette.iconColor}`} />
      ) : (
        <svg viewBox="0 0 100 100" className="h-[82%] w-[82%]">
          <g transform="translate(-5, -5) scale(1.10)">
            <path fillRule="evenodd" d={AURA_SMILE_CREST_PATH} fill="#478D8B" />
          </g>
        </svg>
      )}
      {icon !== "crest" && (
        <span
          className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-xs ${palette.dot}`}
        />
      )}
    </span>
  );
};

/**
 * Die-cut clinic floating sticker anchored cleanly on clinical photos and treatment thumbnails.
 */
export const PhotoSealSticker = ({
  title,
  sub = "AURA SMILE",
  tone = "teal",
  className = "",
}) => {
  const accent =
    tone === "gold"
      ? "border-l-[#E2852E] text-brand-orangeDark"
      : "border-l-[#478D8B] text-[#377270]";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-xl border border-white/80 border-l-4 bg-white/95 px-2.5 py-1.5 shadow-[0_10px_24px_-6px_rgba(20,45,44,0.28)] backdrop-blur-md select-none transition-transform duration-300 group-hover:scale-105 ${accent} ${className}`}
      aria-hidden="true"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <g transform="translate(-6, -6) scale(1.12)">
            <path fillRule="evenodd" d={AURA_SMILE_CREST_PATH} fill="#478D8B" />
          </g>
        </svg>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#142D2C]">
          {title}
        </span>
        <span className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em]">
          {sub}
        </span>
      </span>
    </div>
  );
};
