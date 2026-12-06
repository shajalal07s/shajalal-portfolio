import { tools } from "@/data/profile";

export default function ToolsArea() {
  return (
    <section id="tools" className="pf-section pf-section--cream pf-tools">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Daily Setup</span>
            <h2 className="pf-title">
              Tools &amp; <em>Environment</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            The assistants, development environment and local AI experiments that
            support how I plan, build and ship projects.
          </p>
        </div>

        <div className="pf-tools-grid">
          {tools.map((tool, index) => (
            <article
              className="pf-tool-card wow fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              key={tool.title}
            >
              <span className="pf-tool-icon">
                <i className={tool.icon}></i>
              </span>
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
              <ul className="pf-tool-list">
                {tool.items.map((item) => (
                  <li key={item}>
                    <i className="ri-arrow-right-s-line"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="pf-tools-strip wow fadeInUp delay-0-2s">
          <span>AI assists with speed.</span>
          <span>Understanding and judgment decide the outcome.</span>
        </div>
      </div>
    </section>
  );
}
