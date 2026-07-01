import { ABOUT, OPERATIVE } from "../config/siteConfig";

export function About() {
  return (
    <section className="section" id="about">
      <div className="eyebrow">{ABOUT.eyebrow}</div>
      <h2>{ABOUT.heading}</h2>
      <div className="about-grid">
        <div className="about-copy">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="dossier-card">
          <div className="row">
            <span>NAME</span>
            <span>{OPERATIVE.name}</span>
          </div>
          <div className="row">
            <span>ROLE</span>
            <span>{OPERATIVE.role}</span>
          </div>
          <div className="row">
            <span>SYSTEM</span>
            <span>DaVinci Resolve</span>
          </div>
          <div className="row">
            <span>FOCUS</span>
            <span>Color / Sound / Pace</span>
          </div>
          <div className="row">
            <span>AVAILABILITY</span>
            <span>{OPERATIVE.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
