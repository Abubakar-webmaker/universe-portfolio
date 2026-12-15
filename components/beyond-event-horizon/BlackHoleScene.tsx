
"use client";

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Preload } from "@react-three/drei";

import * as THREE from "three";

import { BlackHoleCore } from "./BlackHoleCore";
import { LensedStarfield } from "./StarField";

interface BlackHoleSceneProps {
  onSceneReady?: () => void;
}

function SceneContent({
  onSceneReady,
}: BlackHoleSceneProps) {
  const { scene } = useThree();

  useEffect(() => {
    scene.background = new THREE.Color("#020306");
    scene.fog = null;

    const frame = requestAnimationFrame(() => {
      onSceneReady?.();
    });

    return () => cancelAnimationFrame(frame);
  }, [scene, onSceneReady]);

  return (
    <>
      {/* Subtle space illumination */}
      <ambientLight intensity={0.18} />

      <pointLight
        color="#ff8b45"
        intensity={1.5}
        distance={35}
        position={[4, 5, 5]}
      />

      <pointLight
        color="#547dff"
        intensity={0.3}
        distance={30}
        position={[-5, -3, 4]}
      />

      {/* Deep space starfield */}
      <LensedStarfield
        count={1600}
        radius={90}
        lensIntensity={1.2}
      />

      {/* One central black hole */}
      <BlackHoleCore
        time={0}
        power={1}
        lensIntensity={1.2}
      />

      <Preload all />
    </>
  );
}

export function BlackHoleScene({
  onSceneReady,
}: BlackHoleSceneProps) {
  return (
    <Canvas
      camera={{
        position: [0, 1.1, 10],
        fov: 45,
        near: 0.1,
        far: 300,
      }}
      dpr={[1, 1.6]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <SceneContent onSceneReady={onSceneReady} />
    </Canvas>
  );
}
