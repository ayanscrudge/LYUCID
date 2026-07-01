import { SKILLS } from "../config/siteConfig";

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="eyebrow">{SKILLS.eyebrow}</div>
      <h2>{SKILLS.heading}</h2>

      <div className="skills-primary">
        <span className="tag">{SKILLS.primary.label}</span>
        <span className="name">{SKILLS.primary.name}</span>
        <span className="detail">{SKILLS.primary.detail}</span>
      </div>

      <div className="skills-secondary">
        {SKILLS.secondary.map((s, i) => (
          <div className="item" key={s.name}>
            <div className="n">{String(i + 1).padStart(2, "0")}</div>
            <div className="t">{s.name}</div>
            <div className="d">{s.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
