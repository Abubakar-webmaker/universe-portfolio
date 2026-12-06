
"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SkillShowcase, {
  skillDepartments,
} from "./SkillShowcase";

gsap.registerPlugin(ScrollTrigger);

const cameraStops = [
  // 00 — Exterior overview
  {
    camera: [0, 6.5, 20] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
  },

  // 01 — Vessel approach
  {
    camera: [0, 3.5, 13.5] as [number, number, number],
    target: [0, 0.3, 0] as [number, number, number],
  },

  // 02 — Docking entrance
  {
    camera: [0, 1.4, 8.2] as [number, number, number],
    target: [0, 0, 5.62] as [number, number, number],
  },

  // 03–08 — Six interior departments
  ...skillDepartments.map((department) => ({
    camera: [0, 0.25, department.z + 3.4] as [
      number,
      number,
      number
    ],
    target: [0, 0.15, department.z] as [
      number,
      number,
      number
    ],
  })),
];

/* =========================================
   VESSEL CAMERA JOURNEY
========================================= */

export function VesselCameraJourney() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.getElementById("vessel-story");

    if (!story) return;

    const initialCamera = cameraStops[0].camera;
    const initialTarget = cameraStops[0].target;

    camera.position.set(
      initialCamera[0],
      initialCamera[1],
      initialCamera[2]
    );

    const lookTarget = new THREE.Vector3(
      initialTarget[0],
      initialTarget[1],
      initialTarget[2]
    );

    camera.lookAt(lookTarget);

    const context = gsap.context(() => {
      const totalSegments = cameraStops.length - 1;
      const progress = { value: 0 };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },

        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      });

      timeline.to(
        progress,
        {
          value: totalSegments,
          duration: totalSegments,
          ease: "none",
        },
        0
      );

      cameraStops.slice(1).forEach((stop, index) => {
        const position = index;

        timeline.to(
          camera.position,
          {
            x: stop.camera[0],
            y: stop.camera[1],
            z: stop.camera[2],
            duration: 1,
            ease: "none",
          },
          position
        );

        timeline.to(
          lookTarget,
          {
            x: stop.target[0],
            y: stop.target[1],
            z: stop.target[2],
            duration: 1,
            ease: "none",
          },
          position
        );
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  return null;
}

/* =========================================
   STORY SECTIONS
========================================= */

export default function VesselJourney() {
  return (
    <div className="vessel-story" id="vessel-story">
      {/* Exterior opening */}
      <section
        className="vessel-scroll-section vessel-opening"
        aria-label="Research vessel exterior"
      />

      {/* Approach */}
      <section
        className="vessel-scroll-section vessel-approach"
        aria-label="Approaching the research vessel"
      />

      {/* Docking entrance */}
      <section
        className="vessel-scroll-section vessel-docking"
        aria-label="Entering the research vessel"
      />

      {/* Interior department stops */}
      {skillDepartments.map((department) => (
        <section
          key={department.id}
          id={`vessel-${department.id}`}
          className={`vessel-scroll-section vessel-department-section side-${department.side}`}
          aria-label={department.name}
        >
          <SkillShowcase department={department} />
        </section>
      ))}
    </div>
  );
}
