"use client";

import { useRef } from "react";
import * as THREE from "three";

interface RingsProps {
  radius: number;
}

export default function Rings({ radius }: RingsProps) {
  const ringsRef = useRef<THREE.Mesh>(null);

  return (
    <mesh ref={ringsRef} rotation={[Math.PI * 0.4, 0, 0]}>
      <ringGeometry args={[radius + 2, radius + 10, 64]} />
      <meshStandardMaterial
        color="#fad5a5"
        metalness={0.3}
        roughness={0.8}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
