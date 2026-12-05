
"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense } from "react";
import Earth from "./Earth";
import CameraJourney from "./CameraJourney";

function SpaceEnvironment() {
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
        speed={0.2}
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
    </>
  );
}

export default function EarthScene() {
  return (
    <div className="earth-canvas">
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
          <SpaceEnvironment />
          <CameraJourney />
        </Suspense>
      </Canvas>
    </div>
  );
}
