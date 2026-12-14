
"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import * as THREE from "three";

import { BlackHoleCore } from "./BlackHoleCore";
import { LensedStarfield } from "./StarField";

import { CareerOrbit } from "./CareerOrbit";
import { KnowledgePlane } from "./KnowledgePlane";
import { CommunicationBeacon } from "./CommunicationBeacon";
import { IdentityArchive } from "./IdentityArchive";

type DimensionType = "1d" | "2d" | "3d" | "4d" | null;

interface BlackHoleSceneProps {
  onSceneReady?: () => void;
  dimensionActive?: DimensionType;
  onCareerSelect?: (index: number) => void;
  onArticleSelect?: (index: number) => void;
  onContactSelect?: (index: number) => void;
  onResumeOpen?: () => void;
}

function SceneContent({
  onSceneReady,
  dimensionActive,
  onCareerSelect,
  onArticleSelect,
  onContactSelect,
  onResumeOpen,
}: BlackHoleSceneProps) {
  const { scene, camera, size } = useThree();

  const cameraTarget = useRef(new THREE.Vector3(0, 1.75, 10));

  useEffect(() => {
    scene.background = new THREE.Color("#020306");
    scene.fog = null;

    const frame = requestAnimationFrame(() => {
      onSceneReady?.();
    });

    return () => cancelAnimationFrame(frame);
  }, [scene, onSceneReady]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const aspect = size.width / Math.max(size.height, 1);

    const mobile = aspect < 0.72;

    const cameraStops: Record<string, THREE.Vector3> = {
      overview: new THREE.Vector3(0, mobile ? 1.1 : 1.75, mobile ? 13.2 : 10),
      "1d": new THREE.Vector3(-0.7, mobile ? 1.2 : 1.9, mobile ? 14 : 11),
      "2d": new THREE.Vector3(0, mobile ? 1.0 : 1.45, mobile ? 14 : 11.5),
      "3d": new THREE.Vector3(0.8, mobile ? 1.2 : 1.6, mobile ? 15 : 12),
      "4d": new THREE.Vector3(0, mobile ? 1.5 : 2, mobile ? 14 : 11),
    };

    const target =
      cameraStops[dimensionActive ?? "overview"] ??
      cameraStops.overview;

    const drift = Math.sin(elapsed * 0.045) * 0.12;

    cameraTarget.current.set(
      target.x + drift,
      target.y,
      target.z,
    );

    camera.position.lerp(cameraTarget.current, 0.025);
    camera.lookAt(0, 0, 0);
  });

  const lensIntensity = dimensionActive ? 1.12 : 1;

  return (
    <>
      <ambientLight intensity={0.2} />

      <pointLight
        color="#ff8b45"
        intensity={1.4}
        distance={35}
        position={[4, 5, 5]}
      />

      <pointLight
        color="#426eff"
        intensity={0.45}
        distance={30}
        position={[-5, -3, 4]}
      />

      <LensedStarfield
        count={1100}
        radius={90}
        lensIntensity={lensIntensity}
      />

      {/* THE ONE CENTRAL BLACK HOLE */}
      <BlackHoleCore
        time={0}
        power={1}
        lensIntensity={lensIntensity}
      />

      {/* 1D — CAREER ORBIT */}
      <CareerOrbit
        isActive={dimensionActive === "1d"}
        opacity={dimensionActive === "1d" ? 1 : 0}
        onSelectMilestone={onCareerSelect}
      />

      {/* 2D — KNOWLEDGE SIGNALS */}
      <KnowledgePlane
        isActive={dimensionActive === "2d"}
        opacity={dimensionActive === "2d" ? 1 : 0}
        onSelectArticle={onArticleSelect}
      />

      {/* 3D — COMMUNICATION BEACON */}
      <CommunicationBeacon
        isActive={dimensionActive === "3d"}
        opacity={dimensionActive === "3d" ? 1 : 0}
        onSelectDestination={onContactSelect}
      />

      {/* 4D — IDENTITY ARCHIVE */}
      <IdentityArchive
        isActive={dimensionActive === "4d"}
        opacity={dimensionActive === "4d" ? 1 : 0}
        onOpenResume={onResumeOpen}
      />

      <Preload all />
    </>
  );
}

export function BlackHoleScene({
  onSceneReady,
  dimensionActive,
  onCareerSelect,
  onArticleSelect,
  onContactSelect,
  onResumeOpen,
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
        <div className="max-w-md">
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
        position: [0, 1.75, 10],
        fov: 48,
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
      <SceneContent
        onSceneReady={onSceneReady}
        dimensionActive={dimensionActive}
        onCareerSelect={onCareerSelect}
        onArticleSelect={onArticleSelect}
        onContactSelect={onContactSelect}
        onResumeOpen={onResumeOpen}
      />
    </Canvas>
  );
}
