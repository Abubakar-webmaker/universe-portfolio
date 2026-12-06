
"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Earth from "./Earth";
import CameraJourney from "./CameraJourney";

function SpaceEnvironment() {
  return (
    <>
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
          alpha: true,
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
