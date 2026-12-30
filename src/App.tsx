import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, MapPin, Menu, MessageCircle, Music2, VolumeX, X } from "lucide-react";
import { weddingConfig as wedding } from "./data/wedding.config";
import Countdown from "./components/Countdown";
import SectionHeading from "./components/SectionHeading";
import Envelope from "./components/Envelope";
import { Gopuram, Kolam, Lamp, Thoranam } from "./components/Ornaments";
import { Flower, Petals, Vinayaka } from "./components/Floral";
import Events from "./components/Events";
import RingsCenterpiece from "./components/RingsCenterpiece";
import { Bless, Lightbox } from "./components/Extras";
import { useReveal } from "./hooks/useReveal";
import { coupleSmiling, photos } from "./data/photos";
import { translator, type Lang } from "./data/i18n";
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
  const [lang, setLang] = useState<Lang>("en");
  const [photo, setPhoto] = useState<number | null>(null);
  const t = translator(lang);
  const toggleLang = () => setLang(lang === "en" ? "te" : "en");
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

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
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}audio/Manasaa.mp3`} loop preload="auto" onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />
      {opened && (
        <div className="page-floral" aria-hidden="true">
          <Petals />
          <Flower className="bloom bloom--left" />
          <Flower className="bloom bloom--right" />
        </div>
      )}
      {!opened && (
        <Envelope bride={wedding.couple.bride} groom={wedding.couple.groom} date={wedding.wedding.displayDate} t={t} langLabel={lang === "en" ? "తెలుగు" : "English"} onToggleLang={toggleLang} onStart={playMusic} onOpened={handleOpened} />
      )}

      <header className="site-header">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
          <span className="brand__monogram">{wedding.couple.bride[0]}&{wedding.couple.groom[0]}</span>
          <span>{wedding.couple.bride} & {wedding.couple.groom}</span>
        </a>
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Main navigation">
          {["Our story", "Celebrations", "Venue", "Gallery"].map((item) => (
            <button key={item} onClick={() => scrollTo(item === "Our story" ? "story" : item === "Celebrations" ? "events" : item.toLowerCase())}>{t(item)}</button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="lang-button" onClick={toggleLang}>{lang === "en" ? "తెలుగు" : "English"}</button>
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
          <p className="hero__intro">{t("With the blessings of our families")}</p>
          <h1>{wedding.couple.bride}<span className="ampersand">&</span>{wedding.couple.groom}</h1>
          <p className="hero__tagline">{t(wedding.couple.tagline)}</p>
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
          <span className="eyebrow">{t("A joyful beginning")}</span>
          <Vinayaka />
          <SectionHeading eyebrow={t("With love and blessings")} title={t("You are warmly invited")} />
          <p className="invitation__copy">{t(wedding.family.invitation)}</p>
          <div className="family-names">
            <div>{t(wedding.family.bride)}</div>
            <span className="family-divider">✦</span>
            <div>{t(wedding.family.groom)}</div>
          </div>
        </div>
      </section>

      <section className="story section-pad" id="story">
        <div className="story__photo" data-reveal>
          <img src={coupleSmiling} alt="Couple smiling" />
          <span className="photo-caption">{t("A beautiful journey begins")}</span>
        </div>
        <div className="story__copy" data-reveal>
          <span className="eyebrow">{t("Two hearts, one journey")}</span>
          <h2>{t("Written in the stars,")}<br /><em>{t("celebrated with love.")}</em></h2>
          <p>{t(wedding.couple.introduction)}</p>
          <div className="signature">{wedding.couple.bride} & {wedding.couple.groom}</div>
        </div>
      </section>

      <RingsCenterpiece caption={t("Together, forever")} />

      <section className="countdown-section section-pad">
        <SectionHeading eyebrow={t("The days are drawing near")} title={t("Until we say forever")} />
        <Countdown targetDate={wedding.wedding.date} />
        <p className="countdown-note">{t("We cannot wait to celebrate with you.")}</p>
      </section>

      <Events t={t} />

      <section className="venue section-pad" id="venue">
        <div className="venue__content" data-reveal>
          <span className="eyebrow eyebrow--light">{t("We look forward to welcoming you")}</span>
          <h2>Meet us where<br /><em>the memories begin.</em></h2>
          <h3>{t(wedding.wedding.venue)}</h3>
          <p>{t(wedding.wedding.address)}</p>
          <a className="button button--gold" href={wedding.wedding.mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={17} /> {t("Get directions")}
          </a>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery">
        <SectionHeading eyebrow={t("A glimpse of our joy")} title={t("Moments to remember")} />
        <div className="gallery-grid" data-reveal>
          {photos.map((image, index) => (
            <img key={image} src={image} role="button" tabIndex={0} onClick={() => setPhoto(index)} onKeyDown={(e) => e.key === "Enter" && setPhoto(index)} alt={`Wedding memory ${index + 1}`} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="rsvp section-pad">
        <Kolam />
        <span className="eyebrow">{t("Your presence is our present")}</span>
        <h2>{t("Will you celebrate")}<br /><em>{t("with us?")}</em></h2>
        <p>It would mean the world to have you with us. Kindly let us know through WhatsApp.</p>
        <a className="button button--green" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> {t("RSVP on WhatsApp")}
        </a>
      </section>

      <footer className="footer">
        <div className="footer__symbol">ॐ</div>
        <p>{t("With love,")}</p>
        <h2>{wedding.couple.bride} & {wedding.couple.groom}</h2>
        <span>{wedding.wedding.displayDate}</span>
        <div className="footer__rule" />
        <small>Made with love · A celebration of togetherness</small>
      </footer>
      {opened && <Bless label={t("Bless the couple")} />}
      <Lightbox photos={photos} index={photo} onChange={setPhoto} />
    </main>
  );
}
