import Image from "next/image";
import Link from "next/link";
import { hero, profile, socials } from "@/data/profile";

export default function HeroArea() {
  return (
    <section id="home" className="pf-hero">
      <div className="container pf-container">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <div className="pf-hero-copy">
              <span className="pf-eyebrow pf-eyebrow--dark">
                <span className="pf-status-dot"></span>
                {hero.eyebrow}
              </span>
              <h1>{hero.headline}</h1>
              <span className="pf-hero-role">{hero.highlight}</span>
              <p className="pf-hero-desc">{hero.description}</p>

              <div className="pf-hero-actions">
                <Link href="/projects" className="theme-btn">
                  {hero.primaryCta} <i className="ri-arrow-right-up-line"></i>
                </Link>
                <Link href="/contact" className="pf-btn pf-btn--outline-dark">
                  {hero.secondaryCta} <i className="ri-arrow-right-line"></i>
                </Link>
              </div>

              <div className="pf-hero-socials">
                <span>Find me on</span>
                <ul>
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                      >
                        <i className={social.icon}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="pf-hero-portrait">
              <Image
                src="/assets/images/profile/shajalal-hero.webp"
                width={1145}
                height={1100}
                alt={`${profile.name}, ${profile.role}`}
                className="pf-hero-img"
                sizes="(max-width: 991px) 90vw, 500px"
                priority
              />
            </div>
          </div>
        </div>

        <div className="pf-hero-bar">
          <span className="pf-availability">
            <span className="pf-status-dot"></span>
            {profile.availability}
          </span>
          <ul className="pf-hero-tech">
            {hero.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
