"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getProjectsByPlanet, type Project, type PlanetId } from "@/data/projects";

interface ProjectDossierProps {
  projectId: string;
  planetId: PlanetId;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectDossier({
  projectId,
  planetId,
  isOpen,
  onClose,
}: ProjectDossierProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Find the project
  const projects = getProjectsByPlanet(planetId);
  const project = projects.find((p) => p.id === projectId);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      // ESC key to close
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus management
  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      // Small delay to ensure animation has started
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 400);
    }
  }, [isOpen]);

  // Animate dossier open/close
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        // Open animation
        gsap.to(overlayRef.current, {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.to(panelRef.current, {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        // Close animation
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        });
        gsap.to(panelRef.current, {
          x: 500,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen]);

  // Handle close
  const handleClose = () => {
    onClose();
  };

  if (!project) {
    return null;
  }

  return (
    <>
      {/* Overlay backdrop */}
      <div
        ref={overlayRef}
        className="project-dossier-overlay"
        onClick={handleClose}
        role="presentation"
        style={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
      />

      {/* Dossier panel */}
      <div
        ref={panelRef}
        className="project-dossier-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        style={{
          transform: isOpen ? "translateX(0)" : "translateX(500px)",
          opacity: isOpen ? 1 : 0,
        }}
      >
        {/* Header */}
        <div className="dossier-header">
          <div className="dossier-title-section">
            <h1 className="dossier-title" id="dossier-title">
              {project.name}
            </h1>
            <span className="dossier-category">{project.category}</span>
          </div>
          <button
            ref={closeButtonRef}
            className="dossier-close"
            onClick={handleClose}
            aria-label="Close project dossier"
            title="Close (ESC)"
          >
            <span>✕</span>
          </button>
        </div>

        {/* Scrollable content */}
        <div ref={contentRef} className="dossier-content">
          {/* Status indicator */}
          <div className="dossier-status">
            <span className="status-label">STATUS:</span>
            <span className={`status-badge status-${project.status}`}>
              {project.status.toUpperCase().replace("-", " ")}
            </span>
          </div>

          {/* Description */}
          {project.description && (
            <section className="dossier-section">
              <h2 className="section-title">OVERVIEW</h2>
              <p className="section-text">{project.description}</p>
            </section>
          )}

          {/* Problem & Objective */}
          {(project.problem || project.objective) && (
            <section className="dossier-section">
              <h2 className="section-title">PROJECT SCOPE</h2>
              {project.problem && (
                <div className="scope-item">
                  <span className="scope-label">Problem:</span>
                  <p className="scope-text">{project.problem}</p>
                </div>
              )}
              {project.objective && (
                <div className="scope-item">
                  <span className="scope-label">Objective:</span>
                  <p className="scope-text">{project.objective}</p>
                </div>
              )}
            </section>
          )}

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <section className="dossier-section">
              <h2 className="section-title">KEY FEATURES</h2>
              <ul className="features-list">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Technology Stack */}
          {(project.technologies ||
            project.languages ||
            project.frameworks ||
            project.libraries ||
            project.databases ||
            project.infrastructure) && (
            <section className="dossier-section">
              <h2 className="section-title">TECHNOLOGY STACK</h2>
              <div className="tech-grid">
                {project.languages && project.languages.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Languages:</span>
                    <div className="tech-tags">
                      {project.languages.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.frameworks && project.frameworks.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Frameworks:</span>
                    <div className="tech-tags">
                      {project.frameworks.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.libraries && project.libraries.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Libraries:</span>
                    <div className="tech-tags">
                      {project.libraries.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.databases && project.databases.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Databases:</span>
                    <div className="tech-tags">
                      {project.databases.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.infrastructure && project.infrastructure.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Infrastructure:</span>
                    <div className="tech-tags">
                      {project.infrastructure.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="tech-category">
                    <span className="tech-label">Technologies:</span>
                    <div className="tech-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Role & Team */}
          {(project.role || project.teamSize || project.responsibilities) && (
            <section className="dossier-section">
              <h2 className="section-title">MY ROLE</h2>
              {project.role && (
                <p className="section-text">
                  <strong>Position:</strong> {project.role}
                </p>
              )}
              {project.teamSize && (
                <p className="section-text">
                  <strong>Team Size:</strong> {project.teamSize}{" "}
                  {project.teamSize === 1 ? "developer" : "developers"}
                </p>
              )}
              {project.responsibilities && project.responsibilities.length > 0 && (
                <div className="responsibilities">
                  <strong className="resp-label">Responsibilities:</strong>
                  <ul className="resp-list">
                    {project.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Engineering Details */}
          {(project.architecture ||
            project.implementation ||
            project.challenges ||
            project.solutions ||
            project.achievements) && (
            <section className="dossier-section">
              <h2 className="section-title">ENGINEERING</h2>
              {project.architecture && (
                <div className="engineering-item">
                  <strong className="eng-label">Architecture:</strong>
                  <p className="eng-text">{project.architecture}</p>
                </div>
              )}
              {project.implementation && (
                <div className="engineering-item">
                  <strong className="eng-label">Implementation:</strong>
                  <p className="eng-text">{project.implementation}</p>
                </div>
              )}
              {project.challenges && project.challenges.length > 0 && (
                <div className="engineering-item">
                  <strong className="eng-label">Challenges:</strong>
                  <ul className="challenges-list">
                    {project.challenges.map((challenge, idx) => (
                      <li key={idx}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.solutions && project.solutions.length > 0 && (
                <div className="engineering-item">
                  <strong className="eng-label">Solutions:</strong>
                  <ul className="solutions-list">
                    {project.solutions.map((solution, idx) => (
                      <li key={idx}>{solution}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.achievements && project.achievements.length > 0 && (
                <div className="engineering-item">
                  <strong className="eng-label">Key Achievements:</strong>
                  <ul className="achievements-list">
                    {project.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Links */}
          {project.links && project.links.length > 0 && (
            <section className="dossier-section">
              <h2 className="section-title">PROJECT LINKS</h2>
              <div className="links-grid">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`project-link link-${link.type}`}
                    aria-label={`${link.label} - opens in new window`}
                  >
                    <span className="link-icon">→</span>
                    <span className="link-label">{link.label}</span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Metadata */}
          {(project.startDate || project.endDate) && (
            <section className="dossier-section dossier-metadata">
              <span className="metadata-item">
                {project.startDate || "N/A"} — {project.endDate || "Present"}
              </span>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
