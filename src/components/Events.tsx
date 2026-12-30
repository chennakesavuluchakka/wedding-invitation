import { CalendarDays, Gem, Heart, MapPin, Moon, PartyPopper, Users, Utensils } from "lucide-react";
import { weddingConfig as wedding } from "../data/wedding.config";
import SectionHeading from "./SectionHeading";
import { addToCalendar } from "./Extras";
import type { T } from "../data/i18n";

type WeddingEvent = (typeof wedding.events)[number] & { start?: string; durationHours?: number; schedule?: string[] };

const css = `
.events .event-grid{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:36px;max-width:900px;margin:0 auto}
.events .event-grid .event-card{width:min(100%,390px);text-align:center}
.events .event-detail{justify-content:center}
.events .calendar-button{margin-inline:auto}
.event-icon{width:88px;height:88px;margin:0 auto 18px;display:grid;place-items:center;border-radius:50%;background:var(--maroon);color:#ffe09a;box-shadow:0 0 0 5px #fbf7f0,0 0 0 7px var(--gold)}
.event-moments{display:flex;justify-content:center;gap:28px;margin:18px 0;color:var(--maroon);font-size:11px}
.event-moments span{display:grid;justify-items:center;gap:6px}
.event-moments svg{color:var(--gold)}
`;

const iconsFor = (name: string) =>
  /reception/i.test(name)
    ? { Main: PartyPopper, moments: [{ Icon: Users, label: "Blessings" }, { Icon: Utensils, label: "Dinner" }] }
    : { Main: Gem, moments: [{ Icon: Utensils, label: "Dinner" }, { Icon: Moon, label: "Muhurtham" }, { Icon: Heart, label: "Wedding" }] };

export default function Events({ t }: { t: T }) {
  return (
    <section className="events section-pad" id="events">
      <SectionHeading eyebrow={t("Save the celebrations")} title={t("Wedding festivities")} text={t("Every gathering is a new memory. We would be delighted to have you with us.")} />
      <style>{css}</style>
      <div className="event-grid">
        {(wedding.events as WeddingEvent[]).map((event) => {
          const { Main, moments } = iconsFor(event.name);
          return (
          <article className="event-card" key={event.name} data-reveal>
            <div className="event-icon" aria-hidden="true"><Main size={40} strokeWidth={1.5} /></div>
            <span className="eyebrow">{t(event.subtitle)}</span>
            <h3>{t(event.name)}</h3>
            <p className="event-card__description">{t(event.description)}</p>
            <div className="event-moments">
              {moments.map(({ Icon, label }) => <span key={label}><Icon size={24} aria-hidden="true" />{t(label)}</span>)}
            </div>
            <div className="event-detail"><CalendarDays size={16} /><span>{event.schedule ? event.schedule.map((line) => <span key={line} style={{ display: "block" }}>{t(line)}</span>) : `${event.date} · ${event.time}`}</span></div>
            <div className="event-detail"><MapPin size={16} /><span>{t(event.venue)}</span></div>
            {event.dressCode && <p className="dress-code">{t("Attire")}: {t(event.dressCode)}</p>}
            <a className="text-link" href={event.mapUrl} target="_blank" rel="noreferrer">{t("View location ↗")}</a>
            {event.start && <button className="calendar-button" onClick={() => addToCalendar(event.name, event.venue, event.start!, event.durationHours)}>📅 {t("Add to calendar")}</button>}
          </article>
          );
        })}
      </div>
    </section>
  );
}
