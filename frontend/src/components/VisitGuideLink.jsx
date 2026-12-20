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
            uz: "Andijon, Farg‘ona vodiysi va boshqa hududlardan kelish yo‘llari. Safardan oldin nimalarni kelishib olish kerak?",
            ru: "Маршруты из Андижана, Ферганской долины и других регионов. Что уточнить до поездки?",
            en: "Find routes from Andijan, the Fergana Valley and other regions. See what to ask before travelling.",
          })}</span>
        </span>
        <span className="ml-auto text-2xl" aria-hidden="true">→</span>
      </Link>
    </div>
  );
};
