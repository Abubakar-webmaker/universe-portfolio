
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
    technologies: [
      "Go",
      "TypeScript",
      "JavaScript",
    ],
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
    learning: [
      "Python",
      "AI Agents",
    ],
    side: "right",
    color: "#f09fc9",
    z: -27,
  },
] as const;

export type SkillDepartment = (typeof skillDepartments)[number];

export default function SkillShowcase({
  department,
}: {
  department: SkillDepartment;
}) {
  return (
    <div
      className={`vessel-skill-showcase vessel-skill-${department.side}`}
      style={
        {
          "--department-accent": department.color,
        } as CSSProperties
      }
    >
      <div className="vessel-skill-status">
        <span>DEPARTMENT {department.number}</span>
        <span className="vessel-online-indicator">
          <i />
          SYSTEM ONLINE
        </span>
      </div>

      <span className="vessel-skill-category">
        {department.category}
      </span>

      <h1>{department.name}</h1>

      <h2>{department.headline}</h2>

      <p className="vessel-skill-description">
        {department.description}
      </p>

      <div className="vessel-skill-divider" />

      <span className="vessel-skill-label">
        TECHNOLOGY SYSTEMS
      </span>

      <div className="vessel-skill-tags">
        {department.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="vessel-skill-proof">
        <span>{department.proofTitle}</span>
        <p>{department.proof}</p>
      </div>

      {"learning" in department && department.learning && (
        <div className="vessel-learning">
          <span>EXPLORING / CURRENT LEARNING</span>

          <div>
            {department.learning.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
