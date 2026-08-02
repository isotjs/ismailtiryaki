import { useEffect, useState, type ReactNode } from "react";
import { I18nContext, translationsMap, type Lang } from "./i18n";

const getInitialLang = (): Lang => {
  const stored = localStorage.getItem("lang");
  if (stored === "en" || stored === "tr") return stored;
  return navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en";
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.title = translationsMap[lang].siteTitle;
  }, [lang]);

  const toggle = () => setLang((l) => (l === "en" ? "tr" : "en"));

  return (
    <I18nContext.Provider value={{ lang, t: translationsMap[lang], toggle }}>
      {children}
    </I18nContext.Provider>
  );
}
