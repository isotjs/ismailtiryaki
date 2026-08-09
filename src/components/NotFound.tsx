import { useI18n } from "../i18n";
import WarpText from "./WarpText";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <section className="not-found">
      <WarpText
        text={t.notFoundCode}
        color="var(--md-sys-color-primary)"
        warpStrength={0.08}
        warpScale={1.7}
        speed={0.55}
        pointerInfluence={0.42}
        pointerStrength={0.38}
        refraction={0.018}
        ripple
        fontSize={140}
        fontWeight={800}
        style={{ height: '260px', width: '100%', maxWidth: '600px' }}
        fontFamily="inherit"
        letterSpacing={-0.06}
        lineHeight={0.9}
      />
      <h1 className="not-found__title">{t.notFoundTitle}</h1>
      <p className="not-found__description">{t.notFoundDescription}</p>
      <div className="not-found__actions">
        <a href="/" className="m3-button m3-button--tonal">
          {t.backToHome}
        </a>
      </div>
    </section>
  );
}
