"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * REALISTIC SUN COMPONENT
 * Uses NASA's actual Sun texture for scientifically accurate solar visualization
 * Features photosphere, chromosphere, and corona layers with real texture mapping
 */
function SunContent() {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const outerGlowRef = useRef<THREE.Mesh>(null);

  // Load sun texture using drei's useTexture hook
  const sunTexture = useTexture("/textures/2k_sun.jpg");

  // Realistic sun rotation and animations
  useFrame(() => {
    if (sunRef.current) {
      // Real sun rotates once every 25.38 days at equator
      sunRef.current.rotation.y += 0.0005;
      sunRef.current.rotation.z += 0.0003;
    }
    if (glowRef.current) {
      glowRef.current.rotation.z += 0.0003;
      glowRef.current.rotation.y += 0.0001;
    }
    if (outerGlowRef.current) {
      outerGlowRef.current.rotation.x += 0.00015;
      // Solar pulsing effect (simulating solar convection)
      const pulse = 0.08 + Math.sin(Date.now() * 0.0008) * 0.04;
      (outerGlowRef.current.material as THREE.Material).opacity = pulse;
    }
  });

  return (
    <group>
      {/* Sun core with realistic photosphere texture and 5778K color */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[40, 96, 96]} />
        <meshStandardMaterial
          map={sunTexture}
          emissive="#ffcc44"
          emissiveIntensity={2.8}
          toneMapped={false}
          color="#ffdd88"
          metalness={0}
          roughness={0.5}
        />
      </mesh>

      {/* Photosphere detail layer (sun's visible surface) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[41, 32, 32]} />
        <meshBasicMaterial
          color="#ffee99"
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Chromosphere layer (above photosphere) */}
      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[50, 32, 32]} />
        <meshBasicMaterial
          color="#ffbb44"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </mesh>

      {/* Corona layer with solar wind simulation (pulsing) */}
      <mesh ref={outerGlowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[65, 32, 32]} />
        <meshBasicMaterial
          color="#ff8844"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Outer solar atmosphere halo */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[85, 16, 16]} />
        <meshBasicMaterial
          color="#ff6633"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Primary light: Real solar luminosity representation */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2.8}
        distance={15000}
        color="#ffcc44"
        decay={2}
      />

      {/* Corona blue shift (real solar phenomenon) */}
      <pointLight
        position={[15, -8, 20]}
        intensity={0.4}
        distance={10000}
        color="#6699ff"
        decay={2}
      />
    </group>
  );
}

export default function Sun() {
  return (
    <Suspense fallback={null}>
      <SunContent />
    </Suspense>
  );
}
