import { useEffect, useState } from "react";
import { texts } from "./i18n";
import "./App.css";

const imgs = ["/images/candidate-1.jpg", "/images/candidate-2.jpg", "/images/candidate-3.jpg"];

export default function App() {
  const [lang, setLang] = useState("en");
  const t = texts[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.remove("lang-en", "lang-ta");
    document.body.classList.add(lang === "ta" ? "lang-ta" : "lang-en");
  }, [lang]);

  return (
    <div>
      <section className="hero">
        <video className="hero-video ambient" autoPlay muted loop playsInline src="/videos/hero.mp4" />
        <video className="hero-video" autoPlay muted loop playsInline src="/videos/hero.mp4" />
        <div className="overlay" />
        <button className="lang-btn" onClick={() => setLang(lang === "en" ? "ta" : "en")}>
          {t.switch}
        </button>

        <div className="hero-content">
          <h1 className="candidate-name">{t.heroTitle}</h1>
          <h2>{t.heroSubtitle}</h2>
          <p>{t.heroTagline}</p>
        </div>
      </section>

      <section className="section">
        <h3>{t.aboutTitle}</h3>
        <p>{t.aboutText}</p>
      </section>

      <section className="section">
        <h3>{t.promisesTitle}</h3>
        <ul className="promises-list">
          {t.promises.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      <section className="section">
        <h3>{t.galleryTitle}</h3>
        <div className="grid">
          {imgs.map((src) => <img key={src} src={src} alt="campaign" loading="lazy" />)}
        </div>
      </section>

      <section className="section">
        <h3>{t.videoTitle}</h3>
        <div className="video-wrap">
          <iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Candidate video" allowFullScreen />
        </div>
      </section>
    </div>
  );
}
