"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectFilters, projects } from "@/data/projects";

interface PortfolioAreaProps {
  showAllLink?: boolean;
}

export default function PortfolioArea({ showAllLink = true }: PortfolioAreaProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section id="projects" className="pf-section pf-section--dark pf-projects">
      <div className="container pf-container">
        <div className="pf-section-head">
          <div className="wow fadeInUp delay-0-2s">
            <span className="pf-eyebrow">Selected Work</span>
            <h2 className="pf-title">
              Featured <em>Projects</em>
            </h2>
          </div>
          <div className="pf-section-head-aside wow fadeInUp delay-0-3s">
            <p className="pf-section-lead">
              Live website work across e-commerce, business and personal projects.
              Each one built with a focus on layout, responsiveness and clarity.
            </p>
            {showAllLink && (
              <Link href="/projects" className="pf-text-link">
                View all projects <i className="ri-arrow-right-up-line"></i>
              </Link>
            )}
          </div>
        </div>

        <div className="pf-filter">
          <ul role="list">
            {projectFilters.map((filter) => (
              <li key={filter.value}>
                <button
                  type="button"
                  className={activeFilter === filter.value ? "is-active" : ""}
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                >
                  {filter.label}
                </button>
              </li>
            ))}
          </ul>
          <span className="pf-filter-count" aria-live="polite">
            {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="pf-projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="pf-project-card wow fadeInUp"
              style={{ animationDelay: `${0.08 + index * 0.06}s` }}
              key={project.id}
            >
              <a
                className="pf-project-media"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site in a new tab`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  unoptimized={project.image.endsWith(".svg")}
                />
                <span className="pf-project-cat">{project.category}</span>
                <span className="pf-project-arrow">
                  <i className="ri-arrow-right-up-line"></i>
                </span>
              </a>

              <div className="pf-project-body">
                <h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                </h3>
                <p>{project.description}</p>
                <div className="pf-project-foot">
                  <span>{project.stack.slice(0, 2).join(" · ")}</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Preview <i className="ri-arrow-right-up-line"></i>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
