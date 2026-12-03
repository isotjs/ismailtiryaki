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
            <h2 className="site-footer__brand">
              İsmail <span>TİRYAKİ</span>
            </h2>
            <p className="site-footer__tagline">{t.footerTagline}</p>
          </div>
          <nav className="site-footer__actions" aria-label="Footer links">
            <a className="m3-button m3-button--text" href="#top">
              <ArrowUpIcon />
              {t.backToTop}
            </a>
            <a
              className="m3-button m3-button--tonal"
              href="https://github.com/isotjs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon />
              {t.followOnGitHub}
            </a>
          </nav>
        </div>
        <hr className="m3-divider" />
        <div className="site-footer__bottom">
          <p className="site-footer__copyright">© {year} İsmail TİRYAKİ</p>
        </div>
      </div>
    </footer>
  );
}
