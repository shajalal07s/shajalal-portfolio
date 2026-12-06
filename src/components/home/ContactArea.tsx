"use client";

import { FormEvent, useState } from "react";
import { contact, profile, socials } from "@/data/profile";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactArea() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "sending") return;

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Your message could not be sent right now. Please try again."
        );
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Thank you for reaching out. Your message has been received."
      );
      setForm({ name: "", email: "", subject: "", message: "", company: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Your message could not be sent right now. Please try again."
      );
    }
  };

  return (
    <section id="contact" className="pf-section pf-section--cream pf-contact">
      <div className="container pf-container">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="pf-contact-info wow fadeInUp delay-0-2s">
              <span className="pf-eyebrow">{contact.eyebrow}</span>
              <h2 className="pf-title">
                Have a Project in Mind? <em>Let&apos;s Build Something Great.</em>
              </h2>
              <p>{contact.description}</p>

              <div className="pf-contact-availability">
                <span className="pf-status-dot"></span>
                <div>
                  <strong>{profile.availability}</strong>
                  <span>WordPress, frontend and AI-assisted development</span>
                </div>
              </div>

              <ul className="pf-contact-socials">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="pf-contact-social-icon">
                        <i className={social.icon}></i>
                      </span>
                      <span>
                        <small>{social.label}</small>
                        {social.label === "GitHub"
                          ? "@shajalal07s"
                          : social.label === "LinkedIn"
                          ? "Shajalal Mia"
                          : "shajalal-portfolio.vercel.app"}
                      </span>
                      <i className="ri-arrow-right-up-line"></i>
                    </a>
                  </li>
                ))}
              </ul>

              <ol className="pf-contact-steps">
                <li>Share your idea and requirements.</li>
                <li>We discuss scope, sections and priorities.</li>
                <li>You get a clear implementation plan.</li>
              </ol>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="pf-form-card wow fadeInUp delay-0-4s">
              <div className="pf-form-head">
                <h3>Start a Conversation</h3>
                <p>Tell me a little about what you need.</p>
              </div>

              <form className="pf-form" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="pf-field">
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="Your name"
                        required
                        maxLength={120}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="pf-field">
                      <label htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        required
                        maxLength={180}
                      />
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="pf-field">
                      <label htmlFor="subject">Subject</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(event) =>
                          updateField("subject", event.target.value)
                        }
                        placeholder="What is this about?"
                        required
                        maxLength={180}
                      />
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="pf-field">
                      <label htmlFor="message">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(event) =>
                          updateField("message", event.target.value)
                        }
                        placeholder="Tell me about your project, goals and timeline."
                        required
                        maxLength={5000}
                      ></textarea>
                    </div>
                  </div>

                  <div className="pf-honeypot" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={(event) =>
                        updateField("company", event.target.value)
                      }
                    />
                  </div>

                  <div className="col-md-12">
                    <button
                      type="submit"
                      className="theme-btn pf-submit"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          Sending <i className="ri-loader-4-line pf-spin"></i>
                        </>
                      ) : (
                        <>
                          Send Message <i className="ri-send-plane-line"></i>
                        </>
                      )}
                    </button>

                    {feedback && (
                      <p
                        className={`pf-form-feedback ${
                          status === "success" ? "is-success" : "is-error"
                        }`}
                        role="status"
                      >
                        {feedback}
                      </p>
                    )}

                    <p className="pf-form-note">
                      Your details are only used to reply to this enquiry.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
