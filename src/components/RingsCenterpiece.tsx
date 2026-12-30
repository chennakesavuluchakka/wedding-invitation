import SectionHeading from "./SectionHeading";
import rings from "../assets/gallery/rings.jpg";

const heart = "M760 1900C300 1640 30 1380 30 1090C30 840 210 720 420 720C580 720 700 810 760 940C820 810 940 720 1100 720C1320 720 1500 850 1500 1100C1500 1390 1220 1650 760 1900Z";

const css = `
.rings-section{text-align:center;background:radial-gradient(circle at 50% 45%,#fff1c9,var(--ivory) 70%)}
.rings{position:relative;max-width:520px;margin:0 auto;text-align:center}
.rings svg{display:block;width:100%;border-radius:260px 260px 12px 12px;border:3px solid #c79a3b}
.rings figcaption{margin-top:18px;font:italic 500 28px var(--serif);color:var(--maroon)}
.rings__heart{fill:none;stroke:#ffe09a;stroke-width:12;stroke-linecap:round;stroke-dasharray:1;filter:drop-shadow(0 0 10px #ffb627)}
.rings[data-reveal="hidden"] .rings__heart{stroke-dashoffset:1}
.rings[data-reveal="shown"] .rings__heart{transition:stroke-dashoffset 2.5s .4s ease}
.rings__glow{fill:none;stroke:#fff3c4;stroke-width:7;animation:ring-glow 1.6s ease-in-out infinite alternate}
@keyframes ring-glow{from{opacity:.3}to{opacity:1;stroke-width:12}}
.rings__spark{position:absolute;color:#ffe09a;font-size:26px;text-shadow:0 0 8px #ffb627;animation:spark 1.8s ease-in-out infinite}
@keyframes spark{0%,100%{opacity:0;scale:.4}50%{opacity:1;scale:1.2}}
.rings__message{max-width:480px;margin:24px auto;font:20px/1.7 var(--serif);color:#66564b}
.rings__values{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;padding:0;list-style:none}
.rings__values li{padding:8px 20px;border:1px solid var(--gold);border-radius:30px;color:var(--maroon);font-size:13px}
@media (prefers-reduced-motion:reduce){.rings__glow,.rings__spark{animation:none}.rings__heart{stroke-dashoffset:0!important}}
`;

export default function RingsCenterpiece({ t }: { t: (text: string) => string }) {
  return (
    <section className="section-pad rings-section">
      <style>{css}</style>
      <SectionHeading eyebrow={t("Our promise")} title={t("Two rings, one promise")} />
      <figure className="rings" data-reveal>
        {/* viewBox crops the tall photo around the hands */}
        <svg viewBox="0 500 1568 1600" role="img" aria-label="Our hands with our rings, framed by a heart">
          <defs>
            <radialGradient id="ring-shade">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity=".55" />
            </radialGradient>
          </defs>
          <image href={rings} width="1568" height="2352" />
          <rect y="500" width="1568" height="1600" fill="url(#ring-shade)" />
          <path className="rings__heart" d={heart} pathLength="1" />
          <ellipse className="rings__glow" cx="322" cy="1215" rx="135" ry="85" />
          <ellipse className="rings__glow" cx="1265" cy="1208" rx="112" ry="70" />
        </svg>
        {["8%,12%", "88%,20%", "6%,62%", "92%,70%"].map((spot, i) => (
          <span key={spot} className="rings__spark" style={{ left: spot.split(",")[0], top: spot.split(",")[1], animationDelay: `${i * 0.5}s` }} aria-hidden="true">✦</span>
        ))}
        <figcaption>{t("Together, forever")}</figcaption>
      </figure>
      <p className="rings__message">{t("A ring has no beginning and no end. With these, we promise to stand by each other through every season of life.")}</p>
      <ul className="rings__values">
        {["Love", "Trust", "Togetherness"].map((value) => <li key={value}>{t(value)}</li>)}
      </ul>
    </section>
  );
}
