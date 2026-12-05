
"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, useLayoutEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Earth from "../experience/Earth";

gsap.registerPlugin(ScrollTrigger);

function AboutCameraJourney() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.querySelector<HTMLElement>("#about-story");

    if (!story) return;

    camera.position.set(0, 0, 7);

    const lookTarget = new THREE.Vector3(0, 0, 0);
    camera.lookAt(lookTarget);

    const context = gsap.context(() => {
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

      // Chapter 01 — Introduction
      timeline.to(camera.position, {
        x: 0.7,
        y: 0.25,
        z: 6.2,
        duration: 1,
        ease: "none",
      });

      // Chapter 02 — Background
      timeline.to(camera.position, {
        x: -1.2,
        y: 0.65,
        z: 5.8,
        duration: 1,
        ease: "none",
      });

      // Chapter 03 — Journey
      timeline.to(camera.position, {
        x: -0.8,
        y: -0.9,
        z: 5.6,
        duration: 1,
        ease: "none",
      });

      // Chapter 04 — Expertise
      timeline.to(camera.position, {
        x: 1.3,
        y: 0.55,
        z: 5.8,
        duration: 1,
        ease: "none",
      });

      // Chapter 05 — Beyond Work
      timeline.to(camera.position, {
        x: 0.5,
        y: -0.3,
        z: 6.3,
        duration: 1,
        ease: "none",
      });

      // Closing — Return to Earth view
      timeline.to(camera.position, {
        x: 0,
        y: 0,
        z: 7,
        duration: 1,
        ease: "none",
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  return null;
}

function AboutSpaceEnvironment() {
  return (
    <>
      <color attach="background" args={["#02040a"]} />

      <Stars
        radius={100}
        depth={70}
        count={7000}
        factor={4}
        saturation={0}
        fade
        speed={0.15}
      />

      <ambientLight intensity={0.22} />

      <directionalLight
        position={[-5, 3, 5]}
        intensity={2.4}
        color="#d9e8ff"
      />

      <pointLight
        position={[4, -2, -5]}
        intensity={0.8}
        color="#176bff"
      />

      <Earth />
      <AboutCameraJourney />
    </>
  );
}

export default function AboutEarthScene() {
  return (
    <div className="about-earth-canvas">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 42,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <AboutSpaceEnvironment />
        </Suspense>
      </Canvas>
    </div>
  );
}
