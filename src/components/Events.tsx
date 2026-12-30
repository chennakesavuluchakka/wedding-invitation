import { useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import { weddingConfig as wedding } from "../data/wedding.config";
import SectionHeading from "./SectionHeading";
import { addToCalendar } from "./Extras";
import type { T } from "../data/i18n";
import { EventArt } from "./Ornaments";

type Side = "bride" | "groom" | "both";
type Phase = "pre" | "wedding" | "post";
type WeddingEvent = (typeof wedding.events)[number] & { side?: Side; phase?: Phase; start?: string; durationHours?: number };

const tabs: { id: Side | "all"; label: string }[] = [
  { id: "all", label: "All events" },
  { id: "bride", label: "Bride’s side" },
  { id: "groom", label: "Groom’s side" },
];
const phases: { id: Phase; title: string }[] = [
  { id: "pre", title: "Before the wedding" },
  { id: "wedding", title: "The wedding" },
  { id: "post", title: "After the wedding" },
];
const sideLabel: Record<Side, string> = { bride: "Bride’s side", groom: "Groom’s side", both: "Both families" };

export default function Events({ t }: { t: T }) {
  const [filter, setFilter] = useState<Side | "all">("all");
  const events = (wedding.events as WeddingEvent[]).filter(
    (e) => filter === "all" || (e.side ?? "both") === "both" || e.side === filter,
  );

  return (
    <section className="events section-pad" id="events">
      <SectionHeading eyebrow={t("Save the celebrations")} title={t("Wedding festivities")} text={t("Every gathering is a new memory. We would be delighted to have you with us.")} />
      <div className="event-tabs">
        {tabs.map((tab) => (
          <button key={tab.id} aria-pressed={filter === tab.id} onClick={() => setFilter(tab.id)}>{t(tab.label)}</button>
        ))}
      </div>
      {phases.map((phase) => {
        const list = events.filter((e) => (e.phase ?? "wedding") === phase.id);
        if (!list.length) return null;
        return (
          <div className="event-phase" key={phase.id}>
            <h3 className="event-phase__title">{t(phase.title)}</h3>
            <div className="event-grid">
              {list.map((event) => (
                <article className={`event-card event-card--${event.side ?? "both"}`} key={`${event.side}-${event.name}`} data-reveal>
                  <EventArt name={event.name} />
                  <span className="event-card__side">{t(sideLabel[event.side ?? "both"])}</span>
                  <span className="eyebrow">{t(event.subtitle)}</span>
                  <h3>{t(event.name)}</h3>
                  <p className="event-card__description">{t(event.description)}</p>
                  <div className="event-detail"><CalendarDays size={16} /><span>{event.date} · {event.time}</span></div>
                  <div className="event-detail"><MapPin size={16} /><span>{t(event.venue)}</span></div>
                  {event.dressCode && <p className="dress-code">{t("Attire")}: {t(event.dressCode)}</p>}
                  <a className="text-link" href={event.mapUrl} target="_blank" rel="noreferrer">{t("View location ↗")}</a>
                  {event.start && <button className="calendar-button" onClick={() => addToCalendar(event.name, event.venue, event.start!, event.durationHours)}>📅 {t("Add to calendar")}</button>}
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
