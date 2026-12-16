import { useI18n } from "../i18n";
import ArrowUpIcon from "./ArrowUpIcon";
import GithubIcon from "./GithubIcon";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <p className="site-footer__copyright">© {year} İsmail TİRYAKİ</p>
        <nav className="site-footer__actions" aria-label="Footer links">
          <a className="m3-button m3-button--text" href="#top">
            <ArrowUpIcon />
            {t.backToTop}
          </a>
          <a className="m3-button m3-button--text" href="/index.md">
            {t.viewInMarkdown}
          </a>
          <a
            className="m3-button m3-button--text"
            href="https://github.com/isotjs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
