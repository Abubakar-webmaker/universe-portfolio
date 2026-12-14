"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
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

function Lighting() {
  const { scene } = useThree();

  useEffect(() => {
    // Set scene background to deep space
    scene.background = new THREE.Color(0x010203);
    scene.fog = new THREE.Fog(0x010203, 5000, 15000);
  }, [scene]);

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.25} color={0xffffff} />

      {/* Primary sun light */}
      <pointLight
        position={[0, 50, 0]}
        intensity={2}
        distance={15000}
        color={0xffaa00}
      />

      {/* Fill light from behind */}
      <pointLight
        position={[-200, -100, -300]}
        intensity={0.8}
        distance={12000}
        color={0x4a90e2}
      />

      {/* Top light for realism */}
      <pointLight
        position={[0, 300, 200]}
        intensity={0.5}
        distance={8000}
        color={0xffffff}
      />

      {/* Hemispherical light for natural feel */}
      <hemisphereLight intensity={0.3} groundColor={0x000000} />
    </>
  );
}

export default function SolarSystemScene({
  onCameraUpdate,
  onProjectSelect,
  onProjectDeselect,
  selectedProject,
}: {
  onCameraUpdate?: (controller: CameraController) => void;
  onProjectSelect?: (projectId: string) => void;
  onProjectDeselect?: () => void;
  selectedProject?: string | null;
}) {
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    // Responsive pixel ratio - reduce on lower-end devices
    const handleResize = () => {
      const devicePixelRatio = window.devicePixelRatio;
      const isMobile = window.innerWidth < 768;
      const isLowPower = (navigator as any).deviceMemory ? (navigator as any).deviceMemory <= 4 : false;
      
      let pixelRatio = Math.min(devicePixelRatio, 1.5);
      if (isMobile || isLowPower) {
        pixelRatio = Math.min(devicePixelRatio, 1);
      }
      setDpr(pixelRatio);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="solar-system-canvas">
      <Canvas
        dpr={dpr}
        camera={{
          position: [0, 180, 420],
          fov: 42,
          near: 0.1,
          far: 100000,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true,
          logarithmicDepthBuffer: false,
          precision: "mediump",
        }}
        performance={{ min: 0.5, max: 1 }}
        style={{ pointerEvents: "auto" }}
      >
        {/* Camera Controller */}
        <CameraManager onCameraReady={onCameraUpdate} />

        {/* Lighting system */}
        <Lighting />

        {/* Solar System */}
        <Suspense fallback={null}>
          <SolarSystem
            onCameraRequest={undefined}
            onProjectSelect={onProjectSelect}
            onProjectDeselect={onProjectDeselect}
            selectedProject={selectedProject}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
