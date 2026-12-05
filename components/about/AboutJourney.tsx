
"use client";

import Link from "next/link";

const chapters = [
  {
    number: "01",
    label: "THE PERSON",
    title: "Beyond the code.",
    description:
      "Every project begins with a person, a perspective and a reason to create. This is where my story begins.",
    className: "about-chapter-background",
  },
  {
    number: "02",
    label: "THE JOURNEY",
    title: "An evolving journey.",
    description:
      "The experiences, decisions and lessons that shape the way I approach technology and software engineering.",
    className: "about-chapter-journey",
  },
  {
    number: "03",
    label: "THE EXPERTISE",
    title: "Turning ideas into software.",
    description:
      "A closer look at the technologies, engineering practices and skills behind my work.",
    className: "about-chapter-skills",
  },
  {
    number: "04",
    label: "THE EDUCATION",
    title: "Learning never stops.",
    description:
      "The educational background and continuous learning that contribute to my professional development.",
    className: "about-chapter-education",
  },
  {
    number: "05",
    label: "BEYOND WORK",
    title: "What drives me forward.",
    description:
      "The interests, values and ambitions that influence my perspective beyond the screen.",
    className: "about-chapter-personal",
  },
];

export default function AboutJourney() {
  return (
    <div className="about-story" id="about-story">
      <section className="about-intro about-section">
        <div className="about-intro-content">
          <span className="about-eyebrow">
            A PERSONAL JOURNEY
          </span>

          <h1>
            THE STORY
            <br />
            BEHIND THE WORK
          </h1>

          <p>
            A closer look at the person, the journey and the ideas
            behind the work.
          </p>

          <div className="about-scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <span className="about-scroll-line" />
          </div>
        </div>
      </section>

      {chapters.map((chapter) => (
        <section
          key={chapter.number}
          className={`about-section ${chapter.className}`}
        >
          <div className="about-section-content">
            <span className="about-eyebrow">
              {chapter.number} — {chapter.label}
            </span>

            <h2>{chapter.title}</h2>

            <p>{chapter.description}</p>
          </div>
        </section>
      ))}

      <section className="about-ending about-section">
        <div className="about-ending-content">
          <span className="about-eyebrow">
            THE JOURNEY CONTINUES
          </span>

          <h2>
            LET&apos;S BUILD
            <br />
            SOMETHING MEANINGFUL.
          </h2>

          <div className="about-ending-links">
            <Link href="/#work">EXPLORE MY WORK</Link>
            <Link href="/">RETURN HOME</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
