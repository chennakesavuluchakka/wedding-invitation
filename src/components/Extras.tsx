import { useEffect, useRef, useState } from "react";

export function Bless({ label }: { label: string }) {
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (!burst) return;
    const timer = window.setTimeout(() => setBurst(0), 4000);
    return () => window.clearTimeout(timer);
  }, [burst]);
  return (
    <>
      <button className="bless" onClick={() => setBurst((n) => n + 1)}>🌾 {label}</button>
      {burst > 0 && (
        <div className="shower" key={burst} aria-hidden="true">
          {Array.from({ length: 90 }, (_, i) => (
            <span key={i} className={i % 5 ? "rice" : "petal"} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i % 15) / 10}s` }} />
          ))}
        </div>
      )}
    </>
  );
}

export function Lightbox({ photos, index, onChange }: { photos: string[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  useEffect(() => {
    if (index === null) ref.current?.close();
    else if (!ref.current?.open) ref.current?.showModal();
  }, [index]);
  const step = (d: number) => index !== null && onChange((index + d + photos.length) % photos.length);
  return (
    <dialog ref={ref} className="lightbox" onClose={() => onChange(null)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
      {index !== null && <img src={photos[index]} alt={`Wedding memory ${index + 1}`} />}
      <button className="lightbox__close" aria-label="Close" onClick={() => onChange(null)}>✕</button>
      <button className="lightbox__prev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
      <button className="lightbox__next" aria-label="Next photo" onClick={() => step(1)}>›</button>
    </dialog>
  );
}

/* Builds an .ics file that phone and desktop calendars can open */
export function addToCalendar(title: string, venue: string, start: string, hours = 3) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const from = new Date(start);
  const clean = (s: string) => s.replace(/([,;\\])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding//EN", "BEGIN:VEVENT",
    `UID:${stamp(from)}-${encodeURIComponent(title)}`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(from)}`,
    `DTEND:${stamp(new Date(from.getTime() + hours * 3600000))}`, `SUMMARY:${clean(title)}`, `LOCATION:${clean(venue)}`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  link.download = `${title}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
