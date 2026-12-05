
"use client";

import { useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";
import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type EarthProps = {
  earthRef: RefObject<THREE.Group | null>;
};

function Earth({ earthRef }: EarthProps) {
  const cloudsRef = useRef<THREE.Mesh>(null);

  const [earthTexture, cloudTexture] = useTexture([
    "/textures/2k_earth_daymap.jpg",
    "/textures/2k_earth_clouds.jpg",
  ]);

  earthTexture.colorSpace = THREE.SRGBColorSpace;
  earthTexture.anisotropy = 8;
  cloudTexture.anisotropy = 8;

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.025;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <group ref={earthRef} position={[0, 0, 0]}>
      {/* Planet surface */}
      <mesh>
        <sphereGeometry args={[1.5, 128, 128]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Independent cloud layer */}
      <mesh ref={cloudsRef} scale={1.012}>
        <sphereGeometry args={[1.5, 128, 128]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.24}
          depthWrite={false}
        />
      </mesh>

      {/* Blue atmospheric shell */}
      <mesh scale={1.065}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshBasicMaterial
          color="#328cff"
          transparent
          opacity={0.16}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function CameraJourney({
  earthRef,
}: EarthProps) {
  const { camera } = useThree();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const story = document.getElementById("universe-story");

    if (!story) {
      console.error(
        "CameraJourney: #universe-story was not found."
      );
      return;
    }

    const context = gsap.context(() => {
      camera.position.set(0, 0, 7);
      camera.lookAt(0, 0, 0);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      // Camera journey through the portfolio.
      // Each stop corresponds to a portfolio section.
      const destinations = [
        { x: 0.5, y: 0.3, z: 5.4 },
        { x: 2.0, y: 0.8, z: 4.6 },
        { x: 1.2, y: -1.7, z: 3.8 },
        { x: -1.8, y: -0.6, z: 4.1 },
        { x: -1.2, y: 1.4, z: 4.6 },
        { x: 0, y: 0.2, z: 5.2 },
      ];

      destinations.forEach((destination, index) => {
        timeline.to(
          camera.position,
          {
            ...destination,
            duration: 1,
            ease: "none",
          },
          index
        );
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  useFrame(() => {
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function EarthScene() {
  const earthRef = useRef<THREE.Group>(null);

  return (
    <div
      className="earth-canvas"
      aria-label="Interactive three-dimensional Earth"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0, 7],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <color attach="background" args={["#020611"]} />

        <ambientLight intensity={0.55} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={3}
          color="#fff1dc"
        />

        <pointLight
          position={[-4, -2, -4]}
          intensity={0.5}
          color="#3986ff"
        />

        <Stars
          radius={90}
          depth={60}
          count={5500}
          factor={4}
          saturation={0.15}
          fade
          speed={0.25}
        />

        <Suspense fallback={null}>
          <Earth earthRef={earthRef} />
        </Suspense>

        <CameraJourney earthRef={earthRef} />
      </Canvas>
    </div>
  );
}
