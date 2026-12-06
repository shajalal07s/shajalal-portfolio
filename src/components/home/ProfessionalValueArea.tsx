import { careerDirection, targetRoles, valuePoints } from "@/data/profile";

export default function ProfessionalValueArea() {
  return (
    <section id="value" className="pf-section pf-section--dark pf-value">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Professional Value</span>
            <h2 className="pf-title">
              What I Bring to <em>a Team</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            Practical delivery, visual implementation and a structured approach to
            using AI — with an emphasis on maintainable, useful results.
          </p>
        </div>

        <div className="pf-value-grid">
          {valuePoints.map((point, index) => (
            <article
              className="pf-value-card wow fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.06}s` }}
              key={point.title}
            >
              <span className="pf-value-icon">
                <i className={point.icon}></i>
              </span>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </article>
          ))}
        </div>

        <div className="pf-value-panel wow fadeInUp delay-0-2s">
          <div className="pf-value-roles">
            <span className="pf-eyebrow pf-eyebrow--dark">Target Roles</span>
            <h3>Where I can contribute</h3>
            <ul className="pf-role-tags">
              {targetRoles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
          <div className="pf-value-direction">
            <span className="pf-eyebrow pf-eyebrow--dark">Career Direction</span>
            <p>{careerDirection}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
