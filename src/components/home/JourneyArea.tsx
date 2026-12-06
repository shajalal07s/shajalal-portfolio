import { journey, journeyClosing } from "@/data/profile";

export default function JourneyArea() {
  return (
    <section id="journey" className="pf-section pf-section--dark pf-journey">
      <div className="container pf-container">
        <div className="pf-section-head pf-section-head--center">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Development Journey</span>
            <h2 className="pf-title">
              From WordPress to <em>AI-Powered Products</em>
            </h2>
          </div>
        </div>

        <div className="pf-journey-track">
          {journey.map((step, index) => (
            <article
              className="pf-journey-step wow fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              key={step.stage}
            >
              <span className="pf-journey-number">{step.stage}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <p className="pf-journey-closing wow fadeInUp delay-0-2s">
          {journeyClosing}
        </p>
      </div>
    </section>
  );
}
