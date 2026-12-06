import { skillGroups, skillsNote } from "@/data/profile";

export default function TechnicalSkillsArea() {
  return (
    <section id="skills" className="pf-section pf-section--dark pf-skills">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Technical Toolkit</span>
            <h2 className="pf-title">
              Skills &amp; <em>Technologies</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            Established WordPress capability, a hands-on frontend foundation and a
            growing full-stack engineering range.
          </p>
        </div>

        <div className="pf-skills-grid">
          {skillGroups.map((group, index) => (
            <article
              className="pf-skill-card wow fadeInUp"
              style={{ animationDelay: `${0.15 + index * 0.07}s` }}
              key={group.title}
            >
              <div className="pf-skill-head">
                <span className="pf-skill-icon">
                  <i className={group.icon}></i>
                </span>
                <span className="pf-skill-level">{group.level}</span>
              </div>
              <h3>{group.title}</h3>
              <ul className="pf-tags">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="pf-note wow fadeInUp delay-0-2s">
          <i className="ri-information-line"></i>
          {skillsNote}
        </p>
      </div>
    </section>
  );
}
