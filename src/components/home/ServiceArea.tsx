import { expertise } from "@/data/profile";

export default function ServiceArea() {
  return (
    <section id="expertise" className="pf-section pf-section--cream pf-expertise">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">What I Can Help With</span>
            <h2 className="pf-title">
              My <em>Expertise</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            A blend of practical website delivery and an active modern engineering
            path — strengthened by a structured, AI-assisted workflow.
          </p>
        </div>

        <div className="pf-expertise-grid">
          {expertise.map((item, index) => (
            <article
              className="pf-service-card wow fadeInUp"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              key={item.title}
            >
              <div className="pf-service-top">
                <span className="pf-service-icon">
                  <i className={item.icon}></i>
                </span>
                <span className="pf-service-number">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="pf-tags">
                {item.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
