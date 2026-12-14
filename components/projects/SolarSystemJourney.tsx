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
}

interface SolarSystemJourneyProps {
  onCameraUpdate?: (target: CameraTarget) => void;
}

/**
 * Professional camera targets - exactly like about page
 * Each section smoothly transitions camera to show that planet
 */
export const cameraTargets: Record<string, CameraTarget> = {
  overview: {
    position: [0, 220, 480],
    lookAt: [0, 0, 0],
    fov: 40,
  },
  mercury: {
    position: [120, 60, 100],
    lookAt: [70, 0, 0],
    fov: 42,
  },
  venus: {
    position: [170, 70, 130],
    lookAt: [115, 0, 0],
    fov: 42,
  },
  earth: {
    position: [220, 90, 160],
    lookAt: [160, 0, 0],
    fov: 42,
  },
  mars: {
    position: [280, 100, 180],
    lookAt: [220, 0, 0],
    fov: 42,
  },
  jupiter: {
    position: [420, 140, 240],
    lookAt: [340, 0, 0],
    fov: 44,
  },
  saturn: {
    position: [560, 170, 310],
    lookAt: [440, 0, 0],
    fov: 44,
  },
  uranus: {
    position: [680, 190, 340],
    lookAt: [540, 0, 0],
    fov: 43,
  },
  neptune: {
    position: [800, 220, 380],
    lookAt: [620, 0, 0],
    fov: 42,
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
  const lookTargetRef = useRef({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    const story = document.querySelector<HTMLElement>("#projects-story");

    if (!story) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2, // Exactly like about page - smooth tracking
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          // Continuous camera update - exactly like about page
          const progress = timeline.progress();
          const sectionIndex = Math.floor(progress * journeySequence.length);
          const targetKey =
            journeySequence[
              Math.min(sectionIndex, journeySequence.length - 1)
            ];
          const target = cameraTargets[targetKey];

          if (target) {
            onCameraUpdate?.({
              position: target.position,
              lookAt: target.lookAt,
              fov: target.fov,
            });
          }
        },
      });

      // For each section, smoothly transition to that planet
      journeySequence.forEach((planetId, index) => {
        const target = cameraTargets[planetId];

        timeline.to(
          lookTargetRef.current,
          {
            x: target.lookAt[0],
            y: target.lookAt[1],
            z: target.lookAt[2],
            duration: 1,
            ease: "none",
            onUpdate: () => {
              // Update position smoothly
              const currentTarget = cameraTargets[planetId];
              onCameraUpdate?.({
                position: currentTarget.position,
                lookAt: [
                  lookTargetRef.current.x,
                  lookTargetRef.current.y,
                  lookTargetRef.current.z,
                ],
                fov: currentTarget.fov,
              });
            },
          },
          index === 0 ? 0 : ">"
        );
      });

      timelineRef.current = timeline;
      ScrollTrigger.refresh();
    }, story);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [onCameraUpdate]);

  return (
    <div id="projects-story-container" className="projects-story-container">
      {/* Journey markers */}
    </div>
  );
}
