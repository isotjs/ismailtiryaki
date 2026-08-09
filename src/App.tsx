import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NotFound from "./components/NotFound";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import { I18nProvider } from "./i18n-provider";
import { useI18n } from "./i18n";
import { Analytics } from "@vercel/analytics/react";

function Site() {
  const { t, toggle } = useI18n();
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const isHome = pathname === "/" || pathname === "";

  return (
    <main className="page" id="top">
      <button
        type="button"
        className="lang-toggle"
        onClick={toggle}
        aria-label={t.toggleAria}
      >
        {t.toggleLabel}
      </button>
      {isHome ? (
        <>
          <Hero />
          <Projects />
          <Stack />
        </>
      ) : (
        <NotFound />
      )}
      <Footer />
      <Analytics />
    </main>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Site />
    </I18nProvider>
  );
}

