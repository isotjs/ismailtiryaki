import { createContext, useContext } from "react";

export type Lang = "en" | "tr";

export const translations = {
  en: {
    toggleLabel: "TR",
    toggleAria: "Switch language to Turkish",
    role: "Open-Source Developer",
    githubAria: "GitHub - github.com/isotjs",
    emailAria: "Email - contact@ismailtiryaki.dev",
    scrollDownAria: "Scroll down to projects",
    projectsTitle: "Projects",
    stackTitle: "Stack",
    organization: "Organization",
    viewOnGitHub: "View on GitHub",
    visit: "Visit the website",
    details: "Details",
    close: "Close",
    overviewTitle: "Overview",
    contributionTitle: "Contribution",
    highlightsTitle: "Highlights",
    footerTagline: "Building thoughtful tools for Android and the web.",
    backToTop: "Back to top",
    followOnGitHub: "Follow on GitHub",
    siteTitle: "İsmail Tiryaki (isotjs) - Open-Source Developer",
    notFoundCode: "404",
    notFoundTitle: "Page not found",
    notFoundDescription: "The page you are looking for doesn't exist or has been moved.",
    backToHome: "Back to home",
  },
  tr: {
    toggleLabel: "EN",
    toggleAria: "İngilizceye geç",
    role: "Açık Kaynak Geliştirici",
    githubAria: "GitHub - github.com/isotjs",
    emailAria: "E-posta - contact@ismailtiryaki.dev",
    scrollDownAria: "Projelere in",
    projectsTitle: "Projeler",
    stackTitle: "Teknolojiler",
    organization: "Organizasyon",
    viewOnGitHub: "GitHub'da Görüntüle",
    visit: "Web sitesini ziyaret et",
    details: "Detaylar",
    close: "Kapat",
    overviewTitle: "Genel bakış",
    contributionTitle: "Katkı",
    highlightsTitle: "Öne çıkanlar",
    footerTagline: "Android ve web için özenli araçlar geliştiriyorum.",
    backToTop: "Başa dön",
    followOnGitHub: "GitHub'da takip et",
    siteTitle: "İsmail Tiryaki (isotjs) - Açık Kaynak Geliştirici",
    notFoundCode: "404",
    notFoundTitle: "Sayfa bulunamadı",
    notFoundDescription: "Aradığınız sayfa mevcut değil veya taşınmış olabilir.",
    backToHome: "Ana sayfaya dön",
  },
} as const;

export type T = (typeof translations)[Lang];

export type I18nValue = {
  lang: Lang;
  t: T;
  toggle: () => void;
};

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
