import "@material/web/button/text-button.js";
import "@material/web/button/filled-tonal-button.js";
import "@material/web/divider/divider.js";

import { useI18n } from "../i18n";
import ArrowUpIcon from "./ArrowUpIcon";
import GithubIcon from "./GithubIcon";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <h2 className="site-footer__brand">isotjs</h2>
            <p className="site-footer__tagline">{t.footerTagline}</p>
          </div>
          <nav className="site-footer__actions" aria-label="Footer links">
            <md-text-button href="#top">
              <ArrowUpIcon slot="icon" />
              {t.backToTop}
            </md-text-button>
            <md-filled-tonal-button
              href="https://github.com/isotjs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon slot="icon" />
              {t.followOnGitHub}
            </md-filled-tonal-button>
          </nav>
        </div>
        <md-divider></md-divider>
        <div className="site-footer__bottom">
          <p className="site-footer__copyright">© {year} isotjs</p>
        </div>
      </div>
    </footer>
  );
}
// hi sa
