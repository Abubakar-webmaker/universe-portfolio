"use client";

import { useCallback, useRef, useState } from "react";
import SolarSystemScene from "./SolarSystemScene";
import SolarSystemJourney, { cameraTargets } from "./SolarSystemJourney";
import ProjectDossier from "./ProjectDossier";
import { CameraController, type CameraTarget } from "./CameraController";
import { type PlanetId } from "@/data/projects";

export default function ProjectsExperience() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetId | null>(null);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const cameraControllerRef = useRef<CameraController | null>(null);

  /**
   * Called when camera is ready - store reference
   */
  const handleCameraReady = useCallback((controller: CameraController) => {
    cameraControllerRef.current = controller;
  }, []);

  /**
   * Handle camera animation requests from scroll journey
   */
  const handleCameraUpdate = useCallback((target: CameraTarget) => {
    if (cameraControllerRef.current) {
      cameraControllerRef.current.animateTo(target);
    }
  }, []);

  /**
   * Handle planet selection - animate camera to that planet
   */
  const handleCameraRequest = useCallback((planetId: string) => {
    setSelectedPlanet(planetId as PlanetId);
    if (cameraControllerRef.current && cameraTargets[planetId]) {
      const target = cameraTargets[planetId];
      cameraControllerRef.current.animateTo({
        ...target,
        duration: 1.8,
        ease: "power2.inOut",
      });
    }
  }, []);

  /**
   * Handle project selection - open dossier
   */
  const handleProjectSelect = useCallback((projectId: string) => {
    setSelectedProject(projectId);
    setIsDossierOpen(true);
  }, []);

  /**
   * Handle project deselection
   */
  const handleProjectDeselect = useCallback(() => {
    setSelectedProject(null);
  }, []);

  /**
   * Handle dossier close
   */
  const handleDossierClose = useCallback(() => {
    setIsDossierOpen(false);
    // Keep project selected for 300ms animation
    setTimeout(() => {
      setSelectedProject(null);
    }, 300);
  }, []);

  return (
    <main className="projects-experience">
      {/* 3D Solar System scene */}
      <div className="projects-space">
        <SolarSystemScene
          onCameraUpdate={handleCameraReady}
          onProjectSelect={handleProjectSelect}
          onProjectDeselect={handleProjectDeselect}
          selectedProject={selectedProject}
        />
      </div>

      {/* Scroll-driven camera journey */}
      <SolarSystemJourney onCameraUpdate={handleCameraUpdate} />

      {/* Scroll story sections for journey markers */}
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

      {/* Project Dossier Panel */}
      {selectedProject && selectedPlanet && (
        <ProjectDossier
          projectId={selectedProject}
          planetId={selectedPlanet}
          isOpen={isDossierOpen}
          onClose={handleDossierClose}
        />
      )}

      {/* HUD and interface */}
      <div className="projects-hud" aria-live="polite">
        {/* HUD content will be populated later */}
      </div>
    </main>
  );
}
