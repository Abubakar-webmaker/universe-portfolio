"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { planets } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  duration?: number;
}

interface SolarSystemJourneyProps {
  onCameraUpdate?: (target: CameraTarget) => void;
}

/**
 * Professional camera targets for each planet
 * Positioned to show each planet prominently with its orbital region
 */
export const cameraTargets: Record<string, CameraTarget> = {
  overview: {
    position: [0, 160, 240],
    lookAt: [0, 0, 0],
    fov: 48,
    duration: 2.5,
  },
  mercury: {
    position: [120, 60, 90],
    lookAt: [60, 0, 0],
    fov: 42,
    duration: 2,
  },
  venus: {
    position: [170, 70, 110],
    lookAt: [110, 0, 0],
    fov: 42,
    duration: 2,
  },
  earth: {
    position: [220, 85, 140],
    lookAt: [160, 0, 0],
    fov: 42,
    duration: 2,
  },
  mars: {
    position: [280, 95, 160],
    lookAt: [210, 0, 0],
    fov: 42,
    duration: 2,
  },
  jupiter: {
    position: [400, 120, 210],
    lookAt: [310, 0, 0],
    fov: 44,
    duration: 2.5,
  },
  saturn: {
    position: [500, 140, 240],
    lookAt: [400, 0, 0],
    fov: 44,
    duration: 2.5,
  },
  uranus: {
    position: [580, 150, 260],
    lookAt: [480, 0, 0],
    fov: 45,
    duration: 2.5,
  },
  neptune: {
    position: [650, 160, 280],
    lookAt: [550, 0, 0],
    fov: 45,
    duration: 2.5,
  },
};

const journeySequence = [
  "overview",
  "mercury",
  "venus",
  "earth",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "overview",
];

export default function SolarSystemJourney({
  onCameraUpdate,
}: SolarSystemJourneyProps) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    // Create scroll-driven animation timeline
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects-story",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.3, // Smooth, responsive scrubbing
          markers: false, // Set to true for debugging
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      timelineRef.current = timeline;

      // Calculate section-based progress
      const sections = journeySequence.length;

      // Add camera transitions for each planet
      journeySequence.forEach((planetId, index) => {
        const target = cameraTargets[planetId];

        // Smooth interpolation between camera positions
        timeline.to(
          {},
          {
            duration: 1,
            onUpdate: () => {
              onCameraUpdate?.(target);
            },
            ease: "power1.inOut",
          },
          index * (100 / sections) + "%"
        );

        // Hold at this planet view for better viewing
        timeline.to(
          {},
          {
            duration: 0.8,
            onUpdate: () => {
              onCameraUpdate?.(target);
            },
            ease: "none",
          },
          `+= ${(100 / sections) * 0.5}%`
        );
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [onCameraUpdate]);

  return (
    <div id="projects-story-container" className="projects-story-container">
      {/* Journey markers will be rendered in the page */}
    </div>
  );
}
