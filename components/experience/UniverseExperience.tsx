
"use client";

import { useCallback, useState } from "react";
import EarthScene from "./EarthScene";
import LoadingSequence from "./LoadingSequence";

export default function UniverseExperience() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <main className="universe-experience">
      {/* Persistent 3D Earth environment */}
      <div className="universe-space">
        <EarthScene />
      </div>

      {/* Scroll-controlled portfolio journey */}
      <div id="universe-story" className="universe-story">

        {/* HOME */}
        <section className="story-section home-section">
          <div className="home-identity">
            <h1>ABUBAKAR</h1>
          </div>
        </section>

        {/* ASIA */}
        <section className="story-section location-section asia-section">
          <div className="location-content asia-content">
            <span className="location-eyebrow">
              01 — ASIA / PAKISTAN
            </span>

            <div className="profile-layout">
              <div className="profile-image-wrapper">
                <img
                  src="/images/abubakar.png"
                  alt="Abubakar — Full Stack Developer"
                  className="profile-image"
                />
              </div>

              <div className="profile-details">
                <h2>ABUBAKAR</h2>
                <p className="profile-role">
                  Full Stack Developer
                </p>
                <p className="location-description">
                  Building modern digital experiences through
                  engineering, creativity and technology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EUROPE */}
        <section className="story-section location-section europe-section">
          <div className="location-content europe-content">
            <span className="location-eyebrow">
              02 — EUROPE / THE STORY
            </span>

            <h2>
              Turning ideas
              <br />
              into reality.
            </h2>

            <p className="location-description">
              I am a software engineer focused on building
              modern web applications, scalable systems
              and meaningful digital products.
            </p>

            <p className="location-description">
              My work combines problem-solving, clean
              engineering and a passion for exploring
              new technologies.
            </p>
          </div>
        </section>

        {/* AMERICA */}
        <section className="story-section location-section america-section">
          <div className="location-content america-content">
            <span className="location-eyebrow">
              03 — NORTH AMERICA / LET'S CONNECT
            </span>

            <h2>
              Let's create
              <br />
              something remarkable.
            </h2>

            <p className="location-description">
              Have an idea, a project or an opportunity?
              Let's make it happen.
            </p>

            <div className="portfolio-actions">
              <a href="#work" className="portfolio-button primary">
                View My Work
              </a>

              <a
                href="mailto:hello@example.com"
                className="portfolio-button secondary"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Cinematic opening */}
      {isLoading && (
        <LoadingSequence onComplete={handleLoadingComplete} />
      )}
    </main>
  );
}
