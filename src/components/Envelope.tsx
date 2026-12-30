import { useEffect, useState } from "react";
import { Petals, Vinayaka } from "./Floral";

type Props = { t: (s: string) => string; langLabel: string; onToggleLang: () => void; bride: string; groom: string; date: string; onStart: () => void; onOpened: () => void };

export default function Envelope({ bride, groom, date, t, langLabel, onToggleLang, onStart, onOpened }: Props) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onOpened, quick ? 0 : 2600);
    return () => window.clearTimeout(timer);
  }, [opening, onOpened]);

  return (
    <div className={`envelope-screen ${opening ? "is-opening" : ""}`}>
      <Petals />
      <button className="lang-button" onClick={onToggleLang}>{langLabel}</button>
      <p>{t("Together with our families")}</p>
      <button className="envelope" onClick={() => { onStart(); setOpening(true); }} aria-label="Open invitation">
        <span className="envelope__back" />
        <span className="envelope__card">
          <Vinayaka />
          <strong>{bride} & {groom}</strong>
          <small>{date}</small>
        </span>
        <span className="envelope__front" />
        <span className="envelope__flap" />
        <span className="envelope__seal">ॐ</span>
      </button>
      <p>{t("Tap the envelope to open your invitation")}</p>
    </div>
  );
}
