const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const };

export function Kolam({ className = "" }: { className?: string }) {
  return (
    <svg className={`kolam ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <path {...line} d="M50 50C34 34 38 10 50 6C62 10 66 34 50 50" />
          <circle cx="50" cy="15" r="2" fill="currentColor" />
        </g>
      ))}
      <circle cx="50" cy="50" r="5" fill="currentColor" />
    </svg>
  );
}

/* Mango-leaf and marigold doorway garland */
export function Thoranam() {
  return (
    <svg className="thoranam" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M0 8H1200" stroke="#c79a3b" strokeWidth="3" />
      {Array.from({ length: 30 }, (_, i) => (
        <g key={i} transform={`translate(${i * 40 + 20} 8)`}>
          <path d="M0 0C14 16 12 40 0 58C-12 40 -14 16 0 0" fill={i % 2 ? "#2f5d3a" : "#47793f"} />
          <path d="M0 4V48" stroke="#a9c48a" />
          <circle cx="20" cy="3" r="8" fill={i % 2 ? "#f2a91f" : "#e2721b"} />
        </g>
      ))}
    </svg>
  );
}

export function Gopuram() {
  return (
    <svg className="gopuram" viewBox="0 0 400 300" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((t) => {
        const w = 340 - t * 50, y = 240 - t * 42, x = 200 - w / 2;
        return (
          <g key={t}>
            <path d={`M${x} ${y}h${w}l-14-34H${x + 14}Z`} fill="#6e1423" />
            <path d={`M${x - 6} ${y - 34}h${w + 12}v-8H${x - 6}Z`} fill="#c79a3b" />
            {Array.from({ length: 7 - t }, (_, i) => (
              <path key={i} d={`M${x + ((i + 0.5) * w) / (7 - t) - 7} ${y}v-15a7 9 0 0 1 14 0v15Z`} fill="#e9c46a" />
            ))}
          </g>
        );
      })}
      <path d="M150 30Q200 -8 250 30Z" fill="#6e1423" />
      {[170, 200, 230].map((x) => <path key={x} d={`M${x} 14q-6-6 0-12q6 6 0 12`} fill="#c79a3b" />)}
      <path d="M0 240H400V300H0Z" fill="#4d0d18" />
      <path d="M170 300V268a30 26 0 0 1 60 0v32Z" fill="#e9c46a" />
    </svg>
  );
}

export function Lamp({ className = "" }: { className?: string }) {
  return (
    <svg className={`lamp ${className}`} viewBox="0 0 60 160" aria-hidden="true">
      <path className="flame" d="M30 4Q44 24 30 36Q16 24 30 4" fill="#ffb627" />
      <path d="M8 38h44q-6 16-22 16T8 38M26 54h8l3 80h-14ZM10 156q4-22 20-22t20 22Z" fill="#c79a3b" />
    </svg>
  );
}

/* Picks a drawing from the event's name */
export function EventArt({ name }: { name: string }) {
  const n = name.toLowerCase();
  let art = ( // mandapam: wedding and any other event
    <path {...line} d="M25 85V35M95 85V35M15 35h90M22 35Q60-5 98 35M15 85h90M48 85q-4-14 12-16q16 2 12 16M60 63q-8-10 0-18q8 8 0 18" />
  );
  if (/haldi|pasupu|nalangu|mangala/.test(n))
    art = <path {...line} d="M38 48q-14 34 22 36q36-2 22-36ZM34 48h52M50 48V38h20v10M60 38q-16-8-18-24q18 2 18 24q0-22 18-24q-2 16-18 24" />;
  else if (/mehndi|mehendi|henna/.test(n))
    art = <path {...line} d="M42 86V60L28 44q4-8 14 4V20q6-8 9 0v24V14q6-8 9 0v30V18q6-8 9 0v26V28q7-7 9 0v36q0 16-10 22ZM60 58a8 8 0 1 0 .1 0" />;
  else if (/sangeet|music|dance/.test(n))
    art = <path {...line} d="M40 68a18 16 0 1 0 .1 0M52 72L90 18M58 76L96 24M88 14l14 10M46 82l-8 6" />;
  else if (/reception|dinner|lunch/.test(n))
    art = <path {...line} d="M20 55q40-30 80 0q-10 28-40 28T20 55M32 56h56M60 42Q46 28 60 10q14 18 0 32" />;
  return <svg className="event-art" viewBox="0 0 120 95" aria-hidden="true">{art}</svg>;
}
