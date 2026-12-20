import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_LANG, LANGS, langFromPath } from "../utils/language";

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  langs: LANGS,
  t: (obj) => obj?.uz ?? "",
});

/**
 * Provides URL-driven trilingual language state (`uz`, `ru`, `en`) and localized route switching.
 */
export const LanguageProvider = ({ children }) => {
  const location = useLocation();

  const lang = useMemo(() => langFromPath(location.pathname), [location.pathname]);

  const t = useCallback(
    (localizedValue) => {
      if (localizedValue == null) return "";
      if (typeof localizedValue === "string" || typeof localizedValue === "number") {
        return localizedValue;
      }
      return localizedValue[lang] ?? localizedValue[DEFAULT_LANG] ?? "";
    },
    [lang],
  );

  const value = useMemo(
    () => ({
      lang,
      langs: LANGS,
      t,
    }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
