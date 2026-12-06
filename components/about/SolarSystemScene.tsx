
"use client";

import CareerConnections from "./CareerConnections";

import {
  Canvas,
  useFrame,
  useLoader,
  useThree,
} from "@react-three/fiber";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";

import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SceneRef<T> = {
  current: T | null;
};

type CareerStarData = {
  id: string;
  x: number;
  y: number;
  z: number;
  color: string;
  phase: number;
};

const careerStars: CareerStarData[] = [
  {
    id: "career-2024",
    x: -2.2,
    y: 0.8,
    z: -7,
    color: "#ffd5a0",
    phase: 0.2,
  },
  {
    id: "career-2025",
    x: 1.8,
    y: -0.6,
    z: -12,
    color: "#c9e0ff",
    phase: 1.1,
  },
  {
    id: "career-2026-internship",
    x: -1.6,
    y: 1.2,
    z: -17,
    color: "#fff0ce",
    phase: 2.2,
  },
  {
    id: "career-2026-job",
    x: 2.1,
    y: 0.4,
    z: -22,
    color: "#ffc18e",
    phase: 3.1,
  },
  {
    id: "career-present",
    x: 0,
    y: -0.8,
    z: -27,
    color: "#c8e3ff",
    phase: 4.2,
  },
];

/*
 * Timeline destinations:
 * 0 Identity
 * 1 Skills
 * 2 Career 2024
 * 3 Career 2025
 * 4 Revolix Internship
 * 5 Revolix Job
 * 6 Present
 * 7 Moon Education
 * 8 Moon Personal
 * 9 Moon Goals & Ambitions
 *
 * Each destination occupies one timeline unit.
 */

const cameraDestinations = [
  {
    id: "sun-identity",
    camera: [0.3, 0.5, 6] as const,
    target: [0, 0, 0] as const,
  },
  {
    id: "sun-expertise",
    camera: [3.4, 1.2, 5.2] as const,
    target: [0, 0, 0] as const,
  },
  ...careerStars.map((star) => ({
    id: star.id,
    camera: [star.x, star.y, star.z + 3.5] as const,
    target: [star.x, star.y, star.z] as const,
  })),

  // MOON LOCATION 01 — EDUCATION
  {
    id: "moon-education",
    camera: [0.8, 1.1, -27.5] as const,
    target: [0, -0.3, -32] as const,
  },

  // MOON LOCATION 02 — PERSONAL LIFE
  {
    id: "moon-personal",
    camera: [-1.8, 0.7, -27.3] as const,
    target: [0, -0.3, -32] as const,
  },

  // MOON LOCATION 03 — GOALS & AMBITIONS
  {
    id: "moon-ambitions",
    camera: [0.4, -1.8, -27.4] as const,
    target: [0, -0.3, -32] as const,
  },
];

/* =========================================
   PROCEDURAL STELLAR GLOW TEXTURE
========================================= */

function createStellarTexture() {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const center = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - center) / center;
      const dy = (y - center) / center;

      const radius = Math.sqrt(dx * dx + dy * dy);

      const core = Math.exp(-(radius * radius) * 20);
      const halo = Math.exp(-radius * 5.5) * 0.22;

      const horizontal =
        Math.exp(-Math.abs(dy) * 95) *
        Math.exp(-Math.abs(dx) * 3.5) *
        0.28;

      const vertical =
        Math.exp(-Math.abs(dx) * 95) *
        Math.exp(-Math.abs(dy) * 3.5) *
        0.28;

      const alpha = Math.min(
        1,
        core * 0.9 + halo * 0.25 + horizontal + vertical
      );

      const index = (y * size + x) * 4;

      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
      data[index + 3] = Math.round(alpha * 255);
    }
  }

  const texture = new THREE.DataTexture(
    data,
    size,
    size,
    THREE.RGBAFormat
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return texture;
}

/* =========================================
   SUN
========================================= */

function Sun() {
  const texture = useLoader(
    THREE.TextureLoader,
    "/textures/2k_sun.jpg"
  );

  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.025;
    }

    if (glowRef.current) {
      glowRef.current.rotation.z += delta * 0.008;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={sunRef}>
        <sphereGeometry args={[2, 96, 96]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      <mesh ref={glowRef} scale={1.13}>
        <sphereGeometry args={[2, 64, 64]} />

        <meshBasicMaterial
          color="#ff8b32"
          transparent
          opacity={0.09}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        color="#ffad55"
        intensity={90}
        distance={35}
        decay={2}
      />
    </group>
  );
}

/* =========================================
   INDIVIDUAL CAREER STAR
========================================= */

function CareerStar({
  star,
  texture,
}: {
  star: CareerStarData;
  texture: THREE.DataTexture;
}) {
  const outerGlowRef = useRef<THREE.Sprite>(null);
  const innerGlowRef = useRef<THREE.Sprite>(null);
  const flareRef = useRef<THREE.Sprite>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    const pulse =
      0.96 + Math.sin(time * 1.3 + star.phase) * 0.04;

    if (outerGlowRef.current) {
      outerGlowRef.current.scale.setScalar(0.72 * pulse);
    }

    if (innerGlowRef.current) {
      innerGlowRef.current.scale.setScalar(0.27 * pulse);
    }

    if (flareRef.current) {
      flareRef.current.scale.setScalar(0.58 * pulse);
    }

    if (lightRef.current) {
      lightRef.current.intensity =
        3.5 + Math.sin(time * 1.3 + star.phase) * 0.45;
    }
  });

  return (
    <group position={[star.x, star.y, star.z]}>
      <sprite
        ref={outerGlowRef}
        scale={[0.72, 0.72, 1]}
        renderOrder={2}
      >
        <spriteMaterial
          map={texture}
          color={star.color}
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      <sprite
        ref={innerGlowRef}
        scale={[0.27, 0.27, 1]}
        renderOrder={3}
      >
        <spriteMaterial
          map={texture}
          color="#fff5e4"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      <sprite
        ref={flareRef}
        scale={[0.58, 0.58, 1]}
        rotation={[0, 0, Math.PI / 4]}
        renderOrder={2}
      >
        <spriteMaterial
          map={texture}
          color={star.color}
          transparent
          opacity={0.24}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      <mesh renderOrder={4}>
        <sphereGeometry args={[0.032, 20, 20]} />
        <meshBasicMaterial
          color="#fffdf7"
          toneMapped={false}
        />
      </mesh>

      <pointLight
        ref={lightRef}
        color={star.color}
        intensity={3.5}
        distance={6}
        decay={2}
      />
    </group>
  );
}

/* =========================================
   CAREER STAR SYSTEM
========================================= */

function CareerStars() {
  const texture = useMemo(
    () => createStellarTexture(),
    []
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <group>
      {careerStars.map((star) => (
        <CareerStar
          key={star.id}
          star={star}
          texture={texture}
        />
      ))}
    </group>
  );
}

/* =========================================
   MOON
========================================= */

function Moon({
  groupRef,
  keyLightRef,
  fillLightRef,
}: {
  groupRef: SceneRef<THREE.Group>;
  keyLightRef: SceneRef<THREE.PointLight>;
  fillLightRef: SceneRef<THREE.PointLight>;
}) {
  const texture = useLoader(
    THREE.TextureLoader,
    "/textures/2k_moon.jpg"
  );

  const { gl } = useThree();
  const moonRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = gl.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;
  }, [texture, gl]);

  useFrame((_, delta) => {
    if (moonRef.current) {
      moonRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <>
      <group
        ref={groupRef}
        position={[0, -0.3, -32]}
        scale={0}
      >
        <mesh ref={moonRef} scale={1.65}>
          <sphereGeometry args={[1, 96, 96]} />

          <meshStandardMaterial
            map={texture}
            color="#e8e8e8"
            roughness={0.96}
            metalness={0}
            emissive="#383838"
            emissiveIntensity={0.18}
          />
        </mesh>

        <mesh scale={1.68}>
          <sphereGeometry args={[1, 64, 64]} />

          <meshBasicMaterial
            color="#dce5f2"
            transparent
            opacity={0.025}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      <pointLight
        ref={keyLightRef}
        position={[0.4, 1.4, -26.8]}
        color="#e9efff"
        intensity={0}
        distance={15}
        decay={2}
      />

      <pointLight
        ref={fillLightRef}
        position={[-3, -1, -29]}
        color="#d8e4f7"
        intensity={0}
        distance={10}
        decay={2}
      />
    </>
  );
}

/* =========================================
   CAMERA JOURNEY
========================================= */

function CameraJourney({
  moonGroupRef,
  moonKeyLightRef,
  moonFillLightRef,
}: {
  moonGroupRef: SceneRef<THREE.Group>;
  moonKeyLightRef: SceneRef<THREE.PointLight>;
  moonFillLightRef: SceneRef<THREE.PointLight>;
}) {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.getElementById("about-story");

    if (!story) return;

    camera.position.set(0, 0, 9);

    const lookTarget = new THREE.Vector3(0, 0, 0);
    camera.lookAt(lookTarget);

    const moon = moonGroupRef.current;
    const moonKeyLight = moonKeyLightRef.current;
    const moonFillLight = moonFillLightRef.current;

    moon?.scale.setScalar(0);

    if (moonKeyLight) moonKeyLight.intensity = 0;
    if (moonFillLight) moonFillLight.intensity = 0;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      });

      cameraDestinations.forEach((destination, index) => {
        timeline.to(
          camera.position,
          {
            x: destination.camera[0],
            y: destination.camera[1],
            z: destination.camera[2],
            duration: 1,
            ease: "none",
          },
          index
        );

        timeline.to(
          lookTarget,
          {
            x: destination.target[0],
            y: destination.target[1],
            z: destination.target[2],
            duration: 1,
            ease: "none",
          },
          index
        );
      });

      /*
       * Career journey occupies timeline units 0–7.
       * Reveal the Moon as the camera begins its
       * first Moon destination at unit 7.
       */
      if (moon) {
        timeline.to(
          moon.scale,
          {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.85,
            ease: "power2.out",
          },
          7
        );
      }

      if (moonKeyLight) {
        timeline.to(
          moonKeyLight,
          {
            intensity: 18,
            duration: 0.85,
            ease: "power2.out",
          },
          7
        );
      }

      if (moonFillLight) {
        timeline.to(
          moonFillLight,
          {
            intensity: 3.5,
            duration: 0.85,
            ease: "power2.out",
          },
          7
        );
      }

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [
    camera,
    moonGroupRef,
    moonKeyLightRef,
    moonFillLightRef,
  ]);

  return null;
}

/* =========================================
   COMPLETE SOLAR SYSTEM
========================================= */

function SolarSystem() {
  const moonGroupRef = useRef<THREE.Group>(null);
  const moonKeyLightRef = useRef<THREE.PointLight>(null);
  const moonFillLightRef = useRef<THREE.PointLight>(null);

  return (
    <>
      <ambientLight intensity={0.12} />

      <Sun />

      {/* Render career stars once, not twice. */}
      <CareerStars />

      <CareerConnections />

      <Moon
        groupRef={moonGroupRef}
        keyLightRef={moonKeyLightRef}
        fillLightRef={moonFillLightRef}
      />

      <CameraJourney
        moonGroupRef={moonGroupRef}
        moonKeyLightRef={moonKeyLightRef}
        moonFillLightRef={moonFillLightRef}
      />
    </>
  );
}

/* =========================================
   CANVAS
========================================= */

export default function SolarSystemScene() {
  return (
    <div className="about-solar-canvas">
      <Canvas
        camera={{
          position: [0, 0, 9],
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
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <SolarSystem />
        </Suspense>
      </Canvas>
    </div>
  );
}
