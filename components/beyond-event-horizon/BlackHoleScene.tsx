"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Preload } from "@react-three/drei";
import * as THREE from "three";
import { BlackHoleCore } from "./BlackHoleCore";
import { LensedStarfield } from "./StarField";

interface BlackHoleSceneProps {
  onSceneReady?: () => void;
  dimensionActive?: string | null;
}

function SceneContent({ onSceneReady, dimensionActive }: BlackHoleSceneProps) {
  const { scene, camera } = useThree();
  const sceneRef = useRef<THREE.Group>(null);
  const [time, setTime] = useState(0);
  const [power, setPower] = useState(1);
  const [lensIntensity, setLensIntensity] = useState(1);

  // Camera positioning
  useEffect(() => {
    if (camera && camera instanceof THREE.PerspectiveCamera) {
      camera.position.set(0, 3, 8);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    }

    // Lighting setup
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.Fog(0x000000, 50, 200);

    // Add lights
    const ambientLight = new THREE.AmbientLight(0x444444);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffaa44, 2, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLightBlue = new THREE.PointLight(0x4488ff, 1, 100);
    pointLightBlue.position.set(-5, -3, 10);
    scene.add(pointLightBlue);

    onSceneReady?.();

    return () => {
      scene.remove(ambientLight, pointLight, pointLightBlue);
    };
  }, [scene, camera, onSceneReady]);

  // Animation loop
  useFrame(({ clock }) => {
    setTime(clock.getElapsedTime());

    // Subtle camera orbit
    const angle = clock.getElapsedTime() * 0.1;
    const camX = Math.cos(angle) * 8;
    const camZ = Math.sin(angle) * 8 + 8;
    camera.position.lerp(new THREE.Vector3(camX, 3, camZ), 0.01);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      {/* Stars background */}
      <LensedStarfield
        count={1000}
        radius={100}
        lensIntensity={lensIntensity}
      />

      {/* Central Black Hole */}
      <group ref={sceneRef}>
        <BlackHoleCore time={time} power={power} lensIntensity={lensIntensity} />
      </group>

      <Preload all />
    </>
  );
}

export function BlackHoleScene({
  onSceneReady,
  dimensionActive,
}: BlackHoleSceneProps) {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // Check WebGL availability
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("webgl2");
    setHasWebGL(!!gl);
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black">
        <div className="text-center text-white">
          <p className="text-xl mb-2">WebGL not available</p>
          <p className="text-sm text-gray-400">
            Your browser does not support WebGL. Please try a modern browser.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 3, 8], fov: 75, far: 500 }}
      gl={{
        antialias: true,
        alpha: true,
        pixelRatio: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      }}
      className="w-full h-full"
    >
      <PerspectiveCamera makeDefault position={[0, 3, 8]} fov={75} far={500} />
      <SceneContent
        onSceneReady={onSceneReady}
        dimensionActive={dimensionActive}
      />
    </Canvas>
  );
}
