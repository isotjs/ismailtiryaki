import { useI18n } from "../i18n";
import ArrowDownIcon from "./ArrowDownIcon";
import GithubIcon from "./GithubIcon";
import MailIcon from "./MailIcon";

export default function Hero() {
  const { t } = useI18n();

  return (
    <header className="hero">
      <img
        className="hero__logo"
        src="/logom.webp"
        alt="isotjs logo"
        width={160}
        height={85}
        fetchPriority="high"
      />
      <h1 className="hero__name">
        İsmail <span>TİRYAKİ</span>
      </h1>
      <p className="hero__role">{t.role}</p>
      <div className="hero__actions">
        <a
          className="m3-icon-button m3-icon-button--tonal"
          href="mailto:contact@ismailtiryaki.dev"
          aria-label={t.emailAria}
        >
          <MailIcon />
        </a>
        <a
          className="m3-icon-button m3-icon-button--tonal"
          href="https://github.com/isotjs"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.githubAria}
        >
          <GithubIcon />
        </a>
      </div>
      <a
        className="m3-icon-button m3-icon-button--tonal hero__scroll-indicator"
        href="#projects"
        aria-label={t.scrollDownAria}
      >
        <ArrowDownIcon />
      </a>
    </header>
  );
}
