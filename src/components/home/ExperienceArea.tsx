import { experiences } from "@/data/profile";

export default function ExperienceArea() {
  return (
    <section id="experience" className="pf-section pf-section--dark pf-experience">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Where I&apos;ve Worked</span>
            <h2 className="pf-title">
              Experience &amp; <em>Delivery</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            Practical website delivery across employment, client work and independent
            projects — with WordPress as the strongest established area.
          </p>
        </div>

        <div className="pf-experience-list">
          {experiences.map((item, index) => (
            <article
              className="pf-exp-item wow fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              key={`${item.role}-${item.org}`}
            >
              <div className="pf-exp-meta">
                <span className="pf-exp-period">{item.period}</span>
                <span className="pf-exp-index">0{index + 1}</span>
              </div>

              <div className="pf-exp-body">
                <h3>{item.role}</h3>
                <span className="pf-exp-org">
                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.org} <i className="ri-arrow-right-up-line"></i>
                    </a>
                  ) : (
                    item.org
                  )}
                </span>
                <p>{item.description}</p>

                <ul className="pf-exp-list">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>

                <ul className="pf-tags">
                  {item.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
