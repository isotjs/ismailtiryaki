import { stack } from "../data/stack";
import { useI18n } from "../i18n";

export default function Stack() {
  const { t } = useI18n();

  const row = (hidden = false) => (
    <ul className="stack-marquee__row" aria-hidden={hidden || undefined}>
      {stack.map((item) => (
        <li key={`${item.name}-${item.label}`} className="stack-marquee__item">
          <img
            className={`stack__icon${item.darkInvert ? " stack__icon--invert" : ""}`}
            src={
              item.name === "go"
                ? "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg"
                : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${item.name}/${item.name}-original.svg`
            }
            alt={item.label}
            width={48}
            height={48}
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="section" id="stack">
      <h2 className="section__title">{t.stackTitle}</h2>
      <div className="stack-marquee">
        <div className="stack-marquee__track">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
