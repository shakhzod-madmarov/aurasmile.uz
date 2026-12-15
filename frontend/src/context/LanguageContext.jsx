import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DEFAULT_LANG, LANGS, langFromPath, localizePath } from "../utils/language";

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  langs: LANGS,
  setLang: () => {},
  t: (obj) => obj?.uz ?? "",
});

/**
 * Provides URL-driven trilingual language state (`uz`, `ru`, `en`) and localized route switching.
 */
export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const lang = useMemo(() => langFromPath(location.pathname), [location.pathname]);

  const setLang = useCallback(
    (nextLang) => {
      if (!LANGS.includes(nextLang) || nextLang === lang) return;
      const target = localizePath(location.pathname, nextLang);
      navigate(`${target}${location.search || ""}${location.hash || ""}`);
    },
    [lang, location.hash, location.pathname, location.search, navigate],
  );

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
      setLang,
      t,
    }),
    [lang, setLang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
