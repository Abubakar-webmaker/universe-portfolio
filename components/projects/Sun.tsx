"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Sun() {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const outerGlowRef = useRef<THREE.Mesh>(null);

  // Rotate sun and animate glows
  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.0005;
      sunRef.current.rotation.z += 0.0003;
    }
    if (glowRef.current) {
      glowRef.current.rotation.z += 0.0003;
      glowRef.current.rotation.y += 0.0001;
    }
    if (outerGlowRef.current) {
      outerGlowRef.current.rotation.x += 0.00015;
      // Pulsing effect
      const pulse = 0.08 + Math.sin(Date.now() * 0.0008) * 0.04;
      (outerGlowRef.current.material as THREE.Material).opacity = pulse;
    }
  });

  return (
    <group>
      {/* Sun core with strong emission */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[40, 64, 64]} />
        <meshStandardMaterial
          emissive="#ffaa00"
          emissiveIntensity={2.5}
          toneMapped={false}
          color="#ffcc00"
          metalness={0}
          roughness={0.6}
        />
      </mesh>

      {/* Sun surface detail glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[41, 32, 32]} />
        <meshBasicMaterial
          color="#ffdd55"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>

      {/* Primary glow layer */}
      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[50, 32, 32]} />
        <meshBasicMaterial
          color="#ffaa00"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary glow layer with pulsing */}
      <mesh ref={outerGlowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[65, 32, 32]} />
        <meshBasicMaterial
          color="#ff7700"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Outer halo for depth */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[85, 16, 16]} />
        <meshBasicMaterial
          color="#ff5500"
          transparent
          opacity={0.03}
          depthWrite={false}
        />
      </mesh>

      {/* Strong point light source at sun center */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2.5}
        distance={10000}
        color="#ffaa00"
      />

      {/* Additional blue light for color variety */}
      <pointLight
        position={[10, -5, 15]}
        intensity={0.3}
        distance={8000}
        color="#4a90e2"
      />
    </group>
  );
}
