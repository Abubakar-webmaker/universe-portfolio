
"use client";

import { useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";

import { RaymarchedBlackHole } from "./RaymarchedBlackHole";

interface BlackHoleSceneProps {
  onSceneReady?: () => void;
}

export function BlackHoleScene({
  onSceneReady,
}: BlackHoleSceneProps) {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");

    const context =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl");

    setHasWebGL(Boolean(context));

    return () => {
      canvas.width = 0;
      canvas.height = 0;
    };
  }, []);

  const handleReady = useCallback(() => {
    onSceneReady?.();
  }, [onSceneReady]);

  if (hasWebGL === null) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#020306]">
        <span className="font-mono text-xs tracking-[0.3em] text-white/40">
          INITIALIZING BLACK HOLE
        </span>
      </div>
    );
  }

  if (!hasWebGL) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black px-6 text-center">
        <div>
          <p className="mb-2 text-lg text-white">
            WebGL Not Available
          </p>
          <p className="text-sm text-white/50">
            This device cannot render the interactive 3D experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      camera={{
        position: [0, 0, 0],
        fov: 90,
        near: 0.1,
        far: 20,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <RaymarchedBlackHole onReady={handleReady} />
    </Canvas>
  );
}
