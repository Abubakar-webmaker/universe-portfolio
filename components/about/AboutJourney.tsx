
"use client";

import Link from "next/link";

const careerStarIds = [
  "career-2024",
  "career-2025",
  "career-2026-internship",
  "career-2026-job",
  "career-present",
] as const;

const destinations = [
  {
    id: "sun-identity",
    number: "01",
    category: "THE SUN",
    label: "MY IDENTITY",
    title: "The person behind the code.",
    description:
      "I am Abubakar, a Full Stack Developer focused on building software and turning ideas into practical digital experiences.",
    position: "left",
  },
  {
    id: "sun-expertise",
    number: "02",
    category: "THE SUN",
    label: "SKILLS & EXPERTISE",
    title: "Engineering through code.",
    description:
      "A closer look at my technical skills, software engineering knowledge and the technologies I use to build applications.",
    position: "right",
  },
  {
    id: "career-2024",
    number: "03",
    category: "CAREER STAR 01",
    label: "2024 — THE BEGINNING",
    title: "Where the journey started.",
    description:
      "Started learning frontend development and began building my foundation in web development.",
    position: "left",
  },
  {
    id: "career-2025",
    number: "04",
    category: "CAREER STAR 02",
    label: "2025 — FIRST INTERNSHIP",
    title: "Learning through experience.",
    description:
      "Started my first frontend development internship and gained practical industry experience.",
    position: "right",
  },
  {
    id: "career-2026-internship",
    number: "05",
    category: "CAREER STAR 03",
    label: "EARLY 2026 — REVOLIX TECH",
    title: "A new professional chapter.",
    description:
      "Joined Revolix Tech as a Full Stack Developer intern.",
    position: "left",
  },
  {
    id: "career-2026-job",
    number: "06",
    category: "CAREER STAR 04",
    label: "AFTER THREE MONTHS",
    title: "From internship to employment.",
    description:
      "After three months, progressed from internship to a job at Revolix Tech.",
    position: "right",
  },
  {
    id: "career-present",
    number: "07",
    category: "CAREER STAR 05",
    label: "PRESENT — THE JOURNEY CONTINUES",
    title: "Still moving forward.",
    description:
      "Currently working at Revolix Tech, continuing to learn, build and grow as a developer.",
    position: "left",
  },
  {
    id: "moon-education",
    number: "08",
    category: "THE MOON — LOCATION 01",
    label: "EDUCATION",
    title: "The foundation of learning.",
    description:
      "My academic background includes commerce and accounting, alongside continuous technical learning.",
    position: "right",
  },
  {
    id: "moon-personal",
    number: "09",
    category: "THE MOON — LOCATION 02",
    label: "BEYOND WORK",
    title: "The person beyond technology.",
    description:
      "There is more to my story than code. This space is reserved for the interests and values that shape my life.",
    position: "left",
  },
  {
    id: "moon-ambitions",
    number: "10",
    category: "THE MOON — LOCATION 03",
    label: "GOALS & AMBITIONS",
    title: "The next chapter.",
    description:
      "A look at the goals, ambitions and direction that will shape the next chapter of my journey.",
    position: "right",
  },
] as const;

export default function AboutJourney() {
  return (
    <div className="about-story" id="about-story">
      {/* Opening: Sun only */}
      <section
        className="about-section about-sun-opening"
        aria-label="Solar journey opening"
      />

      {/* Connected career journey */}
      <svg
        className="about-connector-layer"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="career-connection-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#ffc47c"
              stopOpacity="0.35"
            />

            <stop
              offset="50%"
              stopColor="#fff4dc"
              stopOpacity="1"
            />

            <stop
              offset="100%"
              stopColor="#a9c9ff"
              stopOpacity="0.78"
            />
          </linearGradient>

          <filter
            id="career-connection-glow"
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur
              stdDeviation="2.6"
              result="glow"
            />

            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {careerStarIds.map((starId, index) => (
          <g key={starId}>
            <path
              id={`career-incoming-${starId}`}
              className="career-chain-path"
              pathLength="100"
            />

            <circle
              id={`career-incoming-particle-${starId}`}
              className="career-chain-particle"
              r="3"
              cx="0"
              cy="0"
            />

            {index < careerStarIds.length - 1 && (
              <>
                <path
                  id={`career-outgoing-${starId}`}
                  className="career-chain-path"
                  pathLength="100"
                />

                <circle
                  id={`career-outgoing-particle-${starId}`}
                  className="career-chain-particle"
                  r="3"
                  cx="0"
                  cy="0"
                />
              </>
            )}
          </g>
        ))}
      </svg>

      {/* All story destinations */}
      {destinations.map((destination) => (
        <section
          key={destination.id}
          id={destination.id}
          className={`about-section about-destination about-destination-${destination.position}`}
        >
          <div className="about-section-content">
            <span className="about-eyebrow">
              {destination.number} / {destination.category}
            </span>

            <span className="about-destination-label">
              {destination.label}
            </span>

            <h2>{destination.title}</h2>

            <p>{destination.description}</p>
          </div>
        </section>
      ))}

      {/* Final destination */}
      <section className="about-ending about-section">
        <div className="about-ending-content">
          <span className="about-eyebrow">
            THE JOURNEY CONTINUES
          </span>

          <h2>
            THE UNIVERSE
            <br />
            HAS NO LIMITS.
          </h2>

          <div className="about-ending-links">
            <Link href="/#work">EXPLORE MY WORK</Link>
            <Link href="/">RETURN TO EARTH</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
