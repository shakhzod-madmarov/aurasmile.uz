import { Link } from "react-router-dom";
import { MapPinIcon } from "./MedicalIcons";
import { UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

export const VisitGuideLink = () => {
  const { lang, t } = useLanguage();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Link to={localizePath("/jizzaxga-safar", lang)}
        className="flex items-center gap-3 rounded-2xl bg-[#e7f7ef] p-5 text-[#084638] transition-colors hover:bg-[#d3f6e4] sm:gap-5 sm:p-7">
        <MapPinIcon className="hidden h-7 w-7 shrink-0 sm:block" />
        <span>
          <span className="block font-display text-lg font-bold sm:text-xl">{t(UI_COPY.visitGuide)}</span>
          <span className="mt-1 block text-sm leading-relaxed sm:text-base">{t({
            uz: "G‘allaorol, Zomin va boshqa shaharlardan Jizzaxdagi klinikagacha yo‘lni ko‘ring. Qabul va takroriy tashriflarni oldindan rejalashtiring.",
            ru: "Как доехать до клиники в Джизаке из Галляарала, Заамина и других городов. Что уточнить перед поездкой?",
            en: "Find the clinic in Jizzakh from Gallaorol, Zaamin and other cities. Plan your first appointment and follow-up visits.",
          })}</span>
        </span>
        <span className="ml-auto text-2xl" aria-hidden="true">→</span>
      </Link>
    </div>
  );
};
