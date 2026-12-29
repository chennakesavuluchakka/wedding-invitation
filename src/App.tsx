import { useCallback, useRef, useState } from "react";
import { ArrowDown, CalendarDays, MapPin, Menu, MessageCircle, Music2, VolumeX, X } from "lucide-react";
import { weddingConfig as wedding } from "./data/wedding.config";
import Countdown from "./components/Countdown";
import SectionHeading from "./components/SectionHeading";
import Envelope from "./components/Envelope";
import { EventArt, Gopuram, Kolam, Lamp, Thoranam } from "./components/Ornaments";
import { Flower, Petals, Vinayaka } from "./components/Floral";
import { useReveal } from "./hooks/useReveal";
import "./styles/ornaments.css";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playMusic = () => {
    audioRef.current?.play().catch(() => setMusicOn(false));
  };
  const toggleMusic = () => (musicOn ? audioRef.current?.pause() : playMusic());
  const handleOpened = useCallback(() => setOpened(true), []);
  useReveal(opened);

  const whatsappMessage = encodeURIComponent(
    `Hello! Thank you for inviting me to ${wedding.couple.bride} and ${wedding.couple.groom}'s wedding. I would love to celebrate with you!`,
  );
  const whatsappUrl = `https://wa.me/${wedding.contact.whatsapp}?text=${whatsappMessage}`;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}audio/vinayaka.m4a`} loop preload="auto" onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />
      {opened && (
        <div className="page-floral" aria-hidden="true">
          <Petals />
          <Flower className="bloom bloom--left" />
          <Flower className="bloom bloom--right" />
        </div>
      )}
      {!opened && (
        <Envelope bride={wedding.couple.bride} groom={wedding.couple.groom} date={wedding.wedding.displayDate} onStart={playMusic} onOpened={handleOpened} />
      )}

      <header className="site-header">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
          <span className="brand__monogram">{wedding.couple.bride[0]}&{wedding.couple.groom[0]}</span>
          <span>{wedding.couple.bride} & {wedding.couple.groom}</span>
        </a>
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Main navigation">
          {["Our story", "Celebrations", "Venue", "Gallery"].map((item) => (
            <button key={item} onClick={() => scrollTo(item === "Our story" ? "story" : item === "Celebrations" ? "events" : item.toLowerCase())}>{item}</button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label={musicOn ? "Turn music off" : "Turn music on"} onClick={toggleMusic}>
            {musicOn ? <VolumeX size={18} /> : <Music2 size={18} />}
          </button>
          <button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero__image" />
        <div className="hero__veil" />
        <Thoranam />
        <Gopuram />
        <Lamp className="lamp--left" />
        <Lamp className="lamp--right" />
        <div className="hero__content">
          <span className="eyebrow eyebrow--light">॥ श्री गणेशाय नमः ॥</span>
          <p className="hero__intro">With the blessings of our families</p>
          <h1>{wedding.couple.bride}<span className="ampersand">&</span>{wedding.couple.groom}</h1>
          <p className="hero__tagline">{wedding.couple.tagline}</p>
          <div className="hero__date"><span />{wedding.wedding.displayDate}<span /></div>
          <button className="scroll-cue" onClick={() => scrollTo("invitation")} aria-label="Scroll to invitation">
            <ArrowDown size={19} />
          </button>
        </div>
      </section>

      <section className="invitation section-pad" id="invitation">
        <div className="invitation__frame" data-reveal>
          <Flower className="flower--tl" />
          <Flower className="flower--tr" />
          <Flower className="flower--bl" />
          <Flower className="flower--br" />
          <span className="eyebrow">A joyful beginning</span>
          <Vinayaka />
          <SectionHeading eyebrow="With love and blessings" title="You are warmly invited" />
          <p className="invitation__copy">{wedding.family.invitation}</p>
          <div className="family-names">
            <div>{wedding.family.bride}</div>
            <span className="family-divider">✦</span>
            <div>{wedding.family.groom}</div>
          </div>
        </div>
      </section>

      <section className="story section-pad" id="story">
        <div className="story__photo" data-reveal>
          <img src={wedding.gallery[0]} alt="Wedding celebration" />
          <span className="photo-caption">A beautiful journey begins</span>
        </div>
        <div className="story__copy" data-reveal>
          <span className="eyebrow">Two hearts, one journey</span>
          <h2>Written in the stars,<br /><em>celebrated with love.</em></h2>
          <p>{wedding.couple.introduction}</p>
          <div className="signature">{wedding.couple.bride} & {wedding.couple.groom}</div>
        </div>
      </section>

      <section className="countdown-section section-pad">
        <SectionHeading eyebrow="The days are drawing near" title="Until we say forever" />
        <Countdown targetDate={wedding.wedding.date} />
        <p className="countdown-note">We cannot wait to celebrate with you.</p>
      </section>

      <section className="events section-pad" id="events">
        <SectionHeading eyebrow="Save the celebrations" title="Wedding festivities" text="Every gathering is a new memory. We would be delighted to have you with us." />
        <div className="event-grid">
          {wedding.events.map((event, index) => (
            <article className="event-card" key={event.name} data-reveal>
              <div className="event-card__number">0{index + 1}</div>
              <EventArt name={event.name} />
              <span className="eyebrow">{event.subtitle}</span>
              <h3>{event.name}</h3>
              <p className="event-card__description">{event.description}</p>
              <div className="event-detail"><CalendarDays size={16} /><span>{event.date} · {event.time}</span></div>
              <div className="event-detail"><MapPin size={16} /><span>{event.venue}</span></div>
              {event.dressCode && <p className="dress-code">Attire: {event.dressCode}</p>}
              <a className="text-link" href={event.mapUrl} target="_blank" rel="noreferrer">View location ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="venue section-pad" id="venue">
        <div className="venue__content" data-reveal>
          <span className="eyebrow eyebrow--light">We look forward to welcoming you</span>
          <h2>Meet us where<br /><em>the memories begin.</em></h2>
          <h3>{wedding.wedding.venue}</h3>
          <p>{wedding.wedding.address}</p>
          <a className="button button--gold" href={wedding.wedding.mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={17} /> Get directions
          </a>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery">
        <SectionHeading eyebrow="A glimpse of our joy" title="Moments to remember" />
        <div className="gallery-grid" data-reveal>
          {wedding.gallery.map((image, index) => (
            <img key={image} src={image} alt={`Wedding memory ${index + 1}`} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="rsvp section-pad">
        <Kolam />
        <span className="eyebrow">Your presence is our present</span>
        <h2>Will you celebrate<br /><em>with us?</em></h2>
        <p>It would mean the world to have you with us. Kindly let us know through WhatsApp.</p>
        <a className="button button--green" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> RSVP on WhatsApp
        </a>
      </section>

      <footer className="footer">
        <div className="footer__symbol">ॐ</div>
        <p>With love,</p>
        <h2>{wedding.couple.bride} & {wedding.couple.groom}</h2>
        <span>{wedding.wedding.displayDate}</span>
        <div className="footer__rule" />
        <small>Made with love · A celebration of togetherness</small>
      </footer>
    </main>
  );
}
