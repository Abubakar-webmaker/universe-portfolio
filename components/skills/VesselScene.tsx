
"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Suspense } from "react";

import VesselModel from "./VesselModel";
import VesselDepartments from "./VesselDepartments";
import { VesselCameraJourney } from "./VesselJourney";

function VesselEnvironment() {
  return (
    <>
      <ambientLight intensity={0.9} />

      <directionalLight
        position={[-8, 9, 12]}
        intensity={2.2}
        color="#d9e9ff"
      />

      <directionalLight
        position={[7, -3, -6]}
        intensity={1.1}
        color="#7da9e8"
      />

      <pointLight
        position={[5, 2, 7]}
        intensity={32}
        distance={35}
        decay={2}
        color="#56aaff"
      />

      <pointLight
        position={[-5, -2, -5]}
        intensity={18}
        distance={25}
        decay={2}
        color="#e2b887"
      />
    </>
  );
}

export default function VesselScene() {
  return (
    <div className="vessel-canvas">
      <Canvas
        camera={{
          position: [0, 6.5, 20],
          fov: 40,
          near: 0.1,
          far: 300,
        }}
        dpr={[1, 1.5]}
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <Environment
            files="/hdris/qwantani_night_2k.hdr"
            background={false}
          />

          <VesselEnvironment />

          <VesselDepartments />
          <VesselModel />

          <VesselCameraJourney />
        </Suspense>
      </Canvas>
    </div>
  );
}
