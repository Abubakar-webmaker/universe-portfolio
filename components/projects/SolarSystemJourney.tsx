"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}

interface SolarSystemJourneyProps {
  onCameraUpdate?: (target: CameraTarget) => void;
}

export const cameraTargets: Record<string, CameraTarget> = {
  overview: {
    position: [0, 150, 200],
    lookAt: [0, 0, 0],
    fov: 50,
  },
  mercury: {
    position: [100, 50, 80],
    lookAt: [60, 0, 0],
    fov: 45,
  },
  venus: {
    position: [150, 60, 100],
    lookAt: [110, 0, 0],
    fov: 45,
  },
  earth: {
    position: [200, 70, 120],
    lookAt: [160, 0, 0],
    fov: 45,
  },
  mars: {
    position: [250, 80, 140],
    lookAt: [210, 0, 0],
    fov: 45,
  },
  jupiter: {
    position: [350, 100, 180],
    lookAt: [310, 0, 0],
    fov: 50,
  },
  saturn: {
    position: [450, 120, 200],
    lookAt: [400, 0, 0],
    fov: 50,
  },
  uranus: {
    position: [530, 130, 220],
    lookAt: [480, 0, 0],
    fov: 50,
  },
  neptune: {
    position: [600, 140, 240],
    lookAt: [550, 0, 0],
    fov: 50,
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

  useEffect(() => {
    // Create scroll-driven animation timeline
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects-story",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2, // Smooth scrubbing
          markers: false, // Set to true for debugging
        },
      });

      timelineRef.current = timeline;

      // Calculate section-based progress
      const sections = journeySequence.length;
      let currentSection = 0;

      // Add camera transitions for each planet
      journeySequence.forEach((planetId, index) => {
        const target = cameraTargets[planetId];
        
        // Animate to this planet
        timeline.to(
          {},
          {
            duration: 1,
            onUpdate: () => {
              onCameraUpdate?.(target);
            },
            ease: "power2.inOut",
          },
          index * (100 / sections) + "%"
        );

        // Hold at this planet view
        timeline.to(
          {},
          {
            duration: 0.5,
            onUpdate: () => {
              onCameraUpdate?.(target);
            },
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
      {/* Journey markers will be added in the page content */}
    </div>
  );
}
