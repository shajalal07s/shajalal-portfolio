import Image from "next/image";
import Link from "next/link";
import { about } from "@/data/profile";

export default function AboutArea() {
  return (
    <section id="about" className="pf-section pf-section--dark pf-about">
      <div className="container pf-container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-5">
            <div className="pf-about-media wow fadeInUp delay-0-2s">
              <Image
                src="/assets/images/profile/shajalal-about.webp"
                width={900}
                height={900}
                alt="Portrait of Shajalal, AI-assisted web developer"
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="pf-about-media-badge">
                <i className="ri-code-s-slash-line"></i>
                <span>
                  WordPress &amp; Elementor
                  <strong>Established experience</strong>
                </span>
              </div>
              <div className="pf-about-media-card">
                <i className="ri-sparkling-2-line"></i>
                <span>AI-assisted development workflow</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="pf-about-copy wow fadeInUp delay-0-4s">
              <span className="pf-eyebrow">{about.eyebrow}</span>
              <h2 className="pf-title">
                More Than a Web Developer. <em>A Problem Solver.</em>
              </h2>
              <div className="pf-about-text">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="pf-quote">
                <i className="ri-double-quotes-l"></i>
                <p>{about.philosophy}</p>
              </blockquote>

              <Link href="/about" className="pf-text-link">
                Read my full profile <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="pf-about-highlights wow fadeInUp delay-0-2s">
          {about.highlights.map((item) => (
            <div className="pf-about-highlight" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
