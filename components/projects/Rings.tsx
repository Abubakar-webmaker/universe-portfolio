"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RingsProps {
  radius: number;
}

export default function Rings({ radius }: RingsProps) {
  const ringsRef = useRef<THREE.Mesh>(null);
  const ringsInnerRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    // Very subtle ring rotation for realism
    if (ringsRef.current) {
      ringsRef.current.rotation.z += 0.0001;
    }
    if (ringsInnerRef.current) {
      ringsInnerRef.current.rotation.z += 0.00015;
    }
  });

  return (
    <>
      {/* Main rings */}
      <mesh ref={ringsRef} rotation={[Math.PI * 0.42, 0, 0]}>
        <ringGeometry args={[radius + 2.5, radius + 11, 128]} />
        <meshStandardMaterial
          color="#fad5a5"
          metalness={0.4}
          roughness={0.7}
          side={THREE.DoubleSide}
          emissive="#ffd999"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Inner ring with subtle color variation */}
      <mesh ref={ringsInnerRef} rotation={[Math.PI * 0.42, 0, 0]}>
        <ringGeometry args={[radius + 1.5, radius + 2.8, 128]} />
        <meshStandardMaterial
          color="#ffc89d"
          metalness={0.5}
          roughness={0.6}
          side={THREE.DoubleSide}
          emissive="#ffe8b8"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Ring shadow/depth effect */}
      <mesh rotation={[Math.PI * 0.42, 0, 0]}>
        <ringGeometry args={[radius + 8, radius + 11.5, 128]} />
        <meshBasicMaterial
          color="#8b7355"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
