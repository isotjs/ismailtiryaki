import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import { I18nProvider } from "./i18n-provider";
import { useI18n } from "./i18n";
import { Analytics } from "@vercel/analytics/react";

function Site() {
  const { t, toggle } = useI18n();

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
      <Hero />
      <Projects />
      <Stack />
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
