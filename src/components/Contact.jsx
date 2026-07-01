import { CONTACT, OPERATIVE } from "../config/siteConfig";

export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="eyebrow">{CONTACT.eyebrow}</div>
      <h2>{CONTACT.heading}</h2>
      <p className="contact-sub">{CONTACT.subheading}</p>

      <div className="contact-actions">
        <a className="contact-btn primary" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <a
          className="contact-btn"
          href={CONTACT.instagram.url}
          target="_blank"
          rel="noreferrer"
        >
          {CONTACT.instagram.label}
        </a>
      </div>

      <div className="footer-mark">
        {OPERATIVE.name.toUpperCase()} // TRANSMISSION ENDS
      </div>
    </section>
  );
}
