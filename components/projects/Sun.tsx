"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Sun() {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Rotate sun
  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
    }
    if (glowRef.current) {
      glowRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <group>
      {/* Sun core */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[40, 64, 64]} />
        <meshStandardMaterial
          emissive="#ffaa00"
          emissiveIntensity={2}
          toneMapped={false}
          color="#ffcc00"
        />
      </mesh>

      {/* Sun glow - outer halo */}
      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[50, 32, 32]} />
        <meshBasicMaterial
          color="#ffaa00"
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Additional glow layer for depth */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[65, 32, 32]} />
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Light point source at sun center */}
      <pointLight position={[0, 0, 0]} intensity={2} distance={10000} />
    </group>
  );
}
