import Link from "next/link";
import Image from "next/image";
import { profile, socials } from "@/data/profile";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/service" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "AI Workflow", href: "/#ai-workflow" },
  { label: "Contact", href: "/contact" },
];

export default function FooterOne() {
  return (
    <>
      <footer className="pf-footer">
        <div className="container">
          <div className="pf-footer-cta">
            <div>
              <span className="pf-eyebrow">Have a project in mind?</span>
              <h2>
                Let&apos;s Work <em>Together.</em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="pf-footer-cta-btn"
              aria-label="Go to the contact page"
            >
              <i className="ri-arrow-right-up-line"></i>
            </Link>
          </div>

          <div className="pf-footer-grid">
            <div className="pf-footer-brand">
              <Link href="/" className="pf-logo" aria-label="Shajalal — home">
                <Image
                  src="/assets/images/My logo.png"
                  width={2103}
                  height={748}
                  alt=""
                  className="pf-logo-image"
                />
              </Link>
              <p>{profile.tagline}</p>
              <span className="pf-availability">
                <span className="pf-status-dot"></span>
                {profile.availability}
              </span>
            </div>

            <div className="pf-footer-links">
              <h3>Quick Links</h3>
              <ul>
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pf-footer-socials">
              <h3>Connect</h3>
              <ul>
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className={social.icon}></i>
                      {social.label}
                      <i className="ri-arrow-right-up-line"></i>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pf-footer-focus">
                <span>Focus</span>
                WordPress · Frontend · AI-Assisted Development
              </div>
            </div>
          </div>

          <div className="pf-footer-bottom">
            <p>© {new Date().getFullYear()} Shajalal. All rights reserved.</p>
            <p>Built with Next.js · AI-assisted workflow</p>
          </div>
        </div>
      </footer>
    </>
  );
}
