
"use client";

import {
  Canvas,
  useFrame,
  useLoader,
  useThree,
} from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import {
  Suspense,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const careerStars = [
  { id: "career-2024", x: -2.2, y: 0.8, z: -7 },
  { id: "career-2025", x: 1.8, y: -0.6, z: -12 },
  { id: "career-2026-internship", x: -1.6, y: 1.2, z: -17 },
  { id: "career-2026-job", x: 2.1, y: 0.4, z: -22 },
  { id: "career-present", x: 0, y: -0.8, z: -27 },
];

const cameraDestinations = [
  // Sun — Identity
  {
    id: "sun-identity",
    camera: [0.3, 0.5, 6] as const,
    target: [0, 0, 0] as const,
  },
  // Sun — Skills
  {
    id: "sun-expertise",
    camera: [3.4, 1.2, 5.2] as const,
    target: [0, 0, 0] as const,
  },
  // Career milestones — stars
  ...careerStars.map((star) => ({
    id: star.id,
    camera: [star.x, star.y, star.z + 3.5] as const,
    target: [star.x, star.y, star.z] as const,
  })),
  // Moon — Education
  {
    id: "moon-education",
    camera: [0.8, 1.1, -27.5] as const,
    target: [0, -0.3, -32] as const,
  },
  // Moon — Personal Side
  {
    id: "moon-personal",
    camera: [-1.3, -0.5, -27.8] as const,
    target: [0, -0.3, -32] as const,
  },
];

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

function Moon() {
  const texture = useLoader(
    THREE.TextureLoader,
    "/textures/2k_moon.jpg"
  );

  const moonRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (moonRef.current) {
      moonRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <mesh
      ref={moonRef}
      position={[0, -0.3, -32]}
      scale={1.65}
    >
      <sphereGeometry args={[1, 80, 80]} />
      <meshStandardMaterial map={texture} roughness={1} />
    </mesh>
  );
}

function CareerStars() {
  return (
    <group>
      {careerStars.map((star) => (
        <group
          key={star.id}
          position={[star.x, star.y, star.z]}
        >
          <mesh>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshBasicMaterial color="#fff3c4" />
          </mesh>

          <pointLight
            color="#ffcf80"
            intensity={2}
            distance={4}
          />
        </group>
      ))}
    </group>
  );
}

function CameraJourney() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.getElementById("about-story");

    if (!story) return;

    camera.position.set(0, 0, 9);

    const lookTarget = new THREE.Vector3(0, 0, 0);
    camera.lookAt(lookTarget);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      });

      cameraDestinations.forEach((destination) => {
        timeline.to(
          camera.position,
          {
            x: destination.camera[0],
            y: destination.camera[1],
            z: destination.camera[2],
            duration: 1,
            ease: "none",
          },
          ">"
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
          "<"
        );
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  return null;
}

function SolarSystem() {
  return (
    <>
      <color attach="background" args={["#02030a"]} />

      <Stars
        radius={100}
        depth={70}
        count={9000}
        factor={4}
        saturation={0}
        fade
        speed={0.12}
      />

      <ambientLight intensity={0.12} />

      <Sun />
      <CareerStars />
      <Moon />
      <CameraJourney />
    </>
  );
}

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
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <SolarSystem />
        </Suspense>
      </Canvas>
    </div>
  );
}
