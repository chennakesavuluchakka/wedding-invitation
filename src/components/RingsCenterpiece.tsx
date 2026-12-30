import rings from "../assets/gallery/rings.jpg";

const heart = "M760 1900C300 1640 30 1380 30 1090C30 840 210 720 420 720C580 720 700 810 760 940C820 810 940 720 1100 720C1320 720 1500 850 1500 1100C1500 1390 1220 1650 760 1900Z";

const css = `
.rings{max-width:520px;margin:0 auto;text-align:center}
.rings svg{display:block;width:100%;border-radius:260px 260px 12px 12px;border:3px solid #c79a3b}
.rings figcaption{margin-top:18px;font:italic 500 28px var(--serif);color:var(--maroon)}
.rings__heart{fill:none;stroke:#ffe09a;stroke-width:12;stroke-linecap:round;stroke-dasharray:1;filter:drop-shadow(0 0 10px #ffb627)}
.rings[data-reveal="hidden"] .rings__heart{stroke-dashoffset:1}
.rings[data-reveal="shown"] .rings__heart{transition:stroke-dashoffset 2.5s .4s ease}
.rings__glow{fill:none;stroke:#fff3c4;stroke-width:7;animation:ring-glow 1.6s ease-in-out infinite alternate}
@keyframes ring-glow{from{opacity:.3}to{opacity:1;stroke-width:12}}
@media (prefers-reduced-motion:reduce){.rings__glow{animation:none}.rings__heart{stroke-dashoffset:0!important}}
`;

export default function RingsCenterpiece({ caption }: { caption: string }) {
  return (
    <section className="section-pad">
      <style>{css}</style>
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
        <figcaption>{caption}</figcaption>
      </figure>
    </section>
  );
}
