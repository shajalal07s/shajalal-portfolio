import Count from "../common/Count";
import { stats, statsNote } from "@/data/profile";

export default function AchievementsArea() {
  return (
    <section
      id="achievements"
      className="pf-section pf-section--cream pf-achievements"
    >
      <span className="pf-watermark" aria-hidden="true">
        IMPACT
      </span>
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Achievements</span>
            <h2 className="pf-title">
              Work That Adds <em>Up</em>
            </h2>
          </div>
          <p className="pf-section-lead wow fadeInUp delay-0-3s">
            A practical record of website delivery, client work and continuous
            improvement through rebuilding and refining real websites.
          </p>
        </div>

        <div className="pf-stats-grid">
          {stats.map((stat, index) => (
            <div
              className="pf-stat wow fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              key={stat.label}
            >
              <div className="pf-stat-value">
                <Count number={stat.value} decimals={stat.decimals} />
                <span>{stat.suffix}</span>
              </div>
              <span className="pf-stat-label">{stat.label}</span>
              {stat.description && (
                <span className="pf-stat-detail">{stat.description}</span>
              )}
            </div>
          ))}
        </div>

        <div className="pf-achievement-foot wow fadeInUp delay-0-2s">
          <p>{statsNote}</p>
          <a href="#projects" className="pf-text-link">
            Explore selected work <i className="ri-arrow-down-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
