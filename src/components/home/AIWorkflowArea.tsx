import { workflow, workflowQuote } from "@/data/profile";

export default function AIWorkflowArea() {
  return (
    <section id="ai-workflow" className="pf-section pf-section--cream pf-workflow">
      <div className="container pf-container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="pf-workflow-intro wow fadeInUp delay-0-2s">
              <span className="pf-eyebrow">How I Work</span>
              <h2 className="pf-title">
                An AI-Powered Workflow. <em>Human-Led Decisions.</em>
              </h2>
              <p className="pf-section-lead">
                AI is part of my day-to-day process, not a replacement for
                understanding. Requirements, review and final decisions stay with me.
              </p>

              <blockquote className="pf-workflow-quote">
                <i className="ri-sparkling-2-line"></i>
                <p>{workflowQuote}</p>
              </blockquote>

              <div className="pf-workflow-principle">
                <span>Development principle</span>
                AI can suggest code. Reliable delivery depends on understanding the
                requirement, checking the output and testing the behaviour.
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <ol className="pf-flow-list">
              {workflow.map((step, index) => (
                <li
                  className="pf-flow-item wow fadeInUp"
                  style={{ animationDelay: `${0.15 + index * 0.06}s` }}
                  key={step.number}
                >
                  <span className="pf-flow-number">{step.number}</span>
                  <div className="pf-flow-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
