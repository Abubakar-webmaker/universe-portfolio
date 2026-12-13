"use client";

import { useCallback, useRef, useState } from "react";
import SolarSystemScene from "./SolarSystemScene";
import SolarSystemJourney from "./SolarSystemJourney";
import { CameraController, type CameraTarget } from "./CameraController";

export default function ProjectsExperience() {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const cameraControllerRef = useRef<CameraController | null>(null);

  const handleCameraReady = useCallback((controller: CameraController) => {
    cameraControllerRef.current = controller;
  }, []);

  const handleCameraUpdate = useCallback((target: CameraTarget) => {
    if (cameraControllerRef.current) {
      cameraControllerRef.current.animateTo(target);
    }
  }, []);

  const handlePlanetSelect = useCallback((planetId: string) => {
    setSelectedPlanet(planetId);
    setSelectedProject(null);
  }, []);

  const handlePlanetDeselect = useCallback(() => {
    setSelectedPlanet(null);
    setSelectedProject(null);
  }, []);

  const handleProjectSelect = useCallback((projectId: string) => {
    setSelectedProject(projectId);
  }, []);

  return (
    <main className="projects-experience">
      {/* 3D Solar System scene */}
      <div className="projects-space">
        <SolarSystemScene onCameraUpdate={handleCameraReady} />
      </div>

      {/* Scroll-driven camera journey */}
      <SolarSystemJourney onCameraUpdate={handleCameraUpdate} />

      {/* Scroll journey and journey markers */}
      <div id="projects-story" className="projects-story">
        {/* Solar System overview section */}
        <section className="story-section projects-overview-section">
          <div className="projects-identity">
            <h1>PROJECTS</h1>
            <p>Explore my software engineering portfolio through the solar system</p>
          </div>
        </section>

        {/* Mercury Section */}
        <section className="story-section projects-planet-section mercury-section">
          <div className="planet-content">
            <span className="planet-eyebrow">01 — MERCURY</span>
            <h2>Web Applications & Frontend</h2>
            <p>Interactive web applications and user-facing experiences</p>
          </div>
        </section>

        {/* Venus Section */}
        <section className="story-section projects-planet-section venus-section">
          <div className="planet-content">
            <span className="planet-eyebrow">02 — VENUS</span>
            <h2>User Experience & Client Applications</h2>
            <p>Client applications and user experience design</p>
          </div>
        </section>

        {/* Earth Section */}
        <section className="story-section projects-planet-section earth-section">
          <div className="planet-content">
            <span className="planet-eyebrow">03 — EARTH</span>
            <h2>Full-Stack Applications</h2>
            <p>Complete end-to-end application development</p>
          </div>
        </section>

        {/* Mars Section */}
        <section className="story-section projects-planet-section mars-section">
          <div className="planet-content">
            <span className="planet-eyebrow">04 — MARS</span>
            <h2>Backend & Networking</h2>
            <p>Server-side systems and network engineering</p>
          </div>
        </section>

        {/* Jupiter Section */}
        <section className="story-section projects-planet-section jupiter-section">
          <div className="planet-content">
            <span className="planet-eyebrow">05 — JUPITER</span>
            <h2>Systems & Distributed Engineering</h2>
            <p>Large-scale systems and distributed computing</p>
          </div>
        </section>

        {/* Saturn Section */}
        <section className="story-section projects-planet-section saturn-section">
          <div className="planet-content">
            <span className="planet-eyebrow">06 — SATURN</span>
            <h2>AI & Intelligent Automation</h2>
            <p>Artificial intelligence and automation systems</p>
          </div>
        </section>

        {/* Uranus Section */}
        <section className="story-section projects-planet-section uranus-section">
          <div className="planet-content">
            <span className="planet-eyebrow">07 — URANUS</span>
            <h2>Developer Tools & Open Source</h2>
            <p>Tools, utilities, and open-source contributions</p>
          </div>
        </section>

        {/* Neptune Section */}
        <section className="story-section projects-planet-section neptune-section">
          <div className="planet-content">
            <span className="planet-eyebrow">08 — NEPTUNE</span>
            <h2>Experimental & Research</h2>
            <p>Research, experimentation, and learning projects</p>
          </div>
        </section>

        {/* Return to overview */}
        <section className="story-section projects-ending-section">
          <div className="projects-ending">
            <h2>THE EXPLORATION CONTINUES</h2>
            <p>Return to explore more of the universe</p>
          </div>
        </section>
      </div>

      {/* HUD and interface - will be populated in Phase 5 */}
      <div className="projects-hud" aria-live="polite">
        {selectedPlanet && (
          <div className="projects-hud-content">
            <div className="planet-info">
              <span>PLANET: {selectedPlanet.toUpperCase()}</span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
