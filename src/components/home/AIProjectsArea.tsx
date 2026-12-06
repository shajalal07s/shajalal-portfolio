import { aiProjects } from "@/data/profile";

const icons = ["ri-window-line", "ri-sparkling-2-line", "ri-cpu-line"];

export default function AIProjectsArea() {
  return (
    <section id="ai-projects" className="pf-section pf-section--cream pf-ai">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Product Direction</span>
            <h2 className="pf-title">
              AI <em>Projects</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            Beyond client websites, I&apos;m building toward complete AI-powered
            products — with documented architecture and phased implementation.
          </p>
        </div>

        <div className="pf-ai-grid">
          {aiProjects.map((project, index) => (
            <article
              className={`pf-ai-card wow fadeInUp ${
                index === 0 ? "pf-ai-card--featured" : ""
              }`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              key={project.title}
            >
              <div className="pf-ai-top">
                <span className="pf-ai-icon">
                  <i className={icons[index]}></i>
                </span>
                <span className="pf-status">{project.status}</span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <ul className="pf-ai-features">
                {(index === 0 ? project.features : project.features.slice(0, 3)).map(
                  (feature) => (
                    <li key={feature}>
                      <i className="ri-check-line"></i>
                      {feature}
                    </li>
                  )
                )}
              </ul>

              {index === 0 && (
                <div className="pf-ai-phase">
                  <span>Product approach</span>
                  AI output is constrained to a validated component schema instead
                  of unrestricted application code.
                </div>
              )}

              <ul className="pf-tags">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-text-link"
                >
                  {project.linkLabel} <i className="ri-github-line"></i>
                </a>
              )}
            </article>
          ))}
        </div>

        <p className="pf-note pf-note--center wow fadeInUp delay-0-2s">
          <i className="ri-information-line"></i>
          WebForge AI and Avelora are in active development. Product features and
          statuses will continue to evolve.
        </p>
      </div>
    </section>
  );
}
