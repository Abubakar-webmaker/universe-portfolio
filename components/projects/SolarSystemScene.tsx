"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, useCallback } from "react";
import SolarSystem from "./SolarSystem";
import { CameraController, type CameraTarget } from "./CameraController";

function CameraManager({
  onCameraReady,
}: {
  onCameraReady?: (controller: CameraController) => void;
}) {
  const { camera } = useThree();
  const controllerRef = useRef<CameraController | null>(null);

  useEffect(() => {
    if (!controllerRef.current) {
      controllerRef.current = new CameraController(camera);
      onCameraReady?.(controllerRef.current);
    }

    return () => {
      controllerRef.current?.dispose();
    };
  }, [camera, onCameraReady]);

  return null;
}

export default function SolarSystemScene({
  onCameraUpdate,
}: {
  onCameraUpdate?: (controller: CameraController) => void;
}) {
  const [dpr, setDpr] = useState(1);
  const controllerRef = useRef<CameraController | null>(null);

  useEffect(() => {
    // Responsive pixel ratio
    const handleResize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio, 2);
      setDpr(pixelRatio);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCameraReady = useCallback((controller: CameraController) => {
    controllerRef.current = controller;
    onCameraUpdate?.(controller);
  }, [onCameraUpdate]);

  return (
    <div className="solar-system-canvas">
      <Canvas
        dpr={dpr}
        camera={{
          position: [0, 150, 200],
          fov: 50,
          near: 0.1,
          far: 100000,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          pixelRatio: dpr,
        }}
        style={{ pointerEvents: "auto" }}
      >
        {/* Camera Controller */}
        <CameraManager onCameraReady={handleCameraReady} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0, 0]} intensity={2} distance={10000} />

        {/* Solar System */}
        <Suspense fallback={null}>
          <SolarSystem />
        </Suspense>
      </Canvas>
    </div>
  );
}
