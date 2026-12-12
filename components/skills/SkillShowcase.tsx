
"use client";

import type { CSSProperties } from "react";

export const skillDepartments = [
  {
    id: "navigation",
    number: "01",
    name: "NAVIGATION DECK",
    category: "FRONTEND & EXPERIENCE ENGINEERING",
    headline: "Interfaces that guide the mission.",
    description:
      "Building responsive web and mobile interfaces, interactive experiences and immersive 3D environments.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "React Native",
      "Three.js",
      "React Three Fiber",
      "GSAP",
    ],
    proofTitle: "APPLICATION",
    proof:
      "Universe Portfolio — Next.js, React Three Fiber, Three.js and GSAP combine to create a scroll-controlled 3D experience.",
    side: "left",
    color: "#69caff",
    z: -7,
  },
  {
    id: "engineering",
    number: "02",
    name: "ENGINEERING CORE",
    category: "PROGRAMMING LANGUAGES",
    headline: "The logic behind every system.",
    description:
      "Working across programming languages to build applications, tools and lower-level engineering projects.",
    technologies: ["Go", "TypeScript", "JavaScript"],
    proofTitle: "APPLICATION",
    proof:
      "Go — BitTorrent client. TypeScript — GitForge and KafkaForge engineering projects.",
    side: "right",
    color: "#e8bd80",
    z: -11,
  },
  {
    id: "systems",
    number: "03",
    name: "SYSTEMS ENGINE ROOM",
    category: "BACKEND & REAL-TIME SYSTEMS",
    headline: "The systems that power the experience.",
    description:
      "Developing server-side applications, APIs, real-time communication and network-oriented systems.",
    technologies: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "REST APIs",
      "TCP",
      "Binary Protocols",
    ],
    proofTitle: "APPLICATION",
    proof:
      "KafkaForge — TCP server and binary protocol engineering. Real-Time Chat — Node.js, Express.js and Socket.IO.",
    side: "left",
    color: "#64e0c0",
    z: -15,
  },
  {
    id: "data",
    number: "04",
    name: "DATA ARCHIVE",
    category: "DATABASES & DATA MODELLING",
    headline: "Structured information. Reliable systems.",
    description:
      "Working with persistent data, application models and structured information across full-stack products.",
    technologies: [
      "MongoDB",
      "Data Modelling",
      "Schema Design",
      "Application Data",
    ],
    proofTitle: "APPLICATION",
    proof:
      "MongoDB used in the Real-Time Chat backend and AI Project Management Tool.",
    side: "right",
    color: "#b6a0ff",
    z: -19,
  },
  {
    id: "mission",
    number: "05",
    name: "MISSION CONTROL",
    category: "DEVELOPER TOOLS & DELIVERY",
    headline: "From source code to tested software.",
    description:
      "Managing source code, development workflows, automated checks and project delivery.",
    technologies: [
      "Git",
      "GitHub",
      "npm",
      "TypeScript Tooling",
      "Automated Tests",
      "CI Workflows",
    ],
    proofTitle: "APPLICATION",
    proof:
      "GitForge and KafkaForge — version-controlled engineering projects with build, test and verification workflows.",
    side: "left",
    color: "#ffc47c",
    z: -23,
  },
  {
    id: "intelligence",
    number: "06",
    name: "INTELLIGENCE LAB",
    category: "AI & INTELLIGENT INTEGRATIONS",
    headline: "Connecting software with intelligence.",
    description:
      "Integrating language-model APIs and building AI-powered application features and developer tools.",
    technologies: [
      "FastAPI",
      "LangGraph",
      "Groq API",
      "OpenAI API",
      "Gemini API",
    ],
    proofTitle: "APPLICATION",
    proof:
      "Postman Collection AI Agent and AI Chat Platform with multi-provider AI integrations.",
    learning: ["Python", "AI Agents"],
    side: "right",
    color: "#f09fc9",
    z: -27,
  },
] as const;

export type SkillDepartment =
  (typeof skillDepartments)[number];

export default function SkillShowcase({
  department,
}: {
  department: SkillDepartment;
}) {
  return (
    <section
      className="mission-dossier"
      style={
        {
          "--department-accent": department.color,
        } as CSSProperties
      }
    >
      <header className="dossier-header">
        <div className="dossier-brand">
          <span className="dossier-brand-mark">H</span>

          <div>
            <span>HERMES</span>
            <small>TECHNICAL OPERATIONS</small>
          </div>
        </div>

        <div className="dossier-header-meta">
          <span>SKL / {department.number}</span>

          <span className="dossier-status">
            <i />
            SELECTED
          </span>
        </div>
      </header>

      <div className="dossier-identity">
        <div className="dossier-index">
          <span>DEPARTMENT</span>
          <strong>{department.number}</strong>
          <span>
            CLASSIFICATION / {department.id.toUpperCase()}
          </span>
        </div>

        <div className="dossier-title">
          <span>{department.category}</span>
          <h2>{department.name}</h2>
          <h3>{department.headline}</h3>
        </div>

        <p className="dossier-description">
          {department.description}
        </p>
      </div>

      <div className="dossier-section-heading">
        <span>01</span>
        <h4>TECHNOLOGY INVENTORY</h4>
        <span className="dossier-section-line" />
        <small>
          {department.technologies.length} SYSTEMS
        </small>
      </div>

      <div className="dossier-technology-grid">
        {department.technologies.map((technology, index) => (
          <div
            className="dossier-technology"
            key={technology}
          >
            <span className="dossier-technology-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="dossier-technology-name">
              {technology}
            </span>

            <span className="dossier-technology-indicator" />
          </div>
        ))}
      </div>

      <div className="dossier-proof">
        <div className="dossier-section-heading">
          <span>02</span>
          <h4>ENGINEERING RECORD</h4>
          <span className="dossier-section-line" />
        </div>

        <div className="dossier-proof-content">
          <span>{department.proofTitle}</span>
          <p>{department.proof}</p>
        </div>
      </div>

      {"learning" in department && department.learning && (
        <div className="dossier-learning">
          <div className="dossier-section-heading">
            <span>03</span>
            <h4>ACTIVE RESEARCH</h4>
            <span className="dossier-section-line" />
          </div>

          <div className="dossier-learning-list">
            {department.learning.map((technology, index) => (
              <div key={technology}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{technology}</strong>
                <small>IN PROGRESS</small>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="dossier-footer">
        <span>HERMES / SKILLS DIVISION</span>
        <span>RECORD {department.number} — 06</span>
      </footer>
    </section>
  );
}
