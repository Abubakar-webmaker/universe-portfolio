"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  lensedStarVertexShader,
  lensedStarFragmentShader,
} from "./shaders";

interface StarFieldProps {
  count?: number;
  radius?: number;
  lensIntensity?: number;
  time?: number;
}

export function StarField({
  count = 500,
  radius = 50,
  lensIntensity = 1,
  time = 0,
}: StarFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, material } = useMemo(() => {
    // Generate star positions
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 2;
      const r = Math.random() * radius + 10; // Minimum 10 units away

      positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
      positions[i * 3 + 2] = Math.cos(phi) * r;
    }

    // Create shader material for lensing effect
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: time },
        uLensIntensity: { value: lensIntensity },
      },
      vertexShader: lensedStarVertexShader,
      fragmentShader: lensedStarFragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    return { positions, material: mat };
  }, [count, radius, lensIntensity]);

  useFrame(({ clock }) => {
    if (material.uniforms) {
      material.uniforms.uTime.value = clock.getElapsedTime();
      material.uniforms.uLensIntensity.value = lensIntensity;
    }
  });

  return (
    <points ref={pointsRef} material={material}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
    </points>
  );
}

/**
 * Gravitationally lensed starfield around black hole
 * Stars appear bent and distorted near the event horizon
 */
export function LensedStarfield({
  count = 1000,
  radius = 100,
  lensIntensity = 1,
}: StarFieldProps) {
  return (
    <group>
      {/* Upper hemisphere */}
      <StarField count={count} radius={radius} lensIntensity={lensIntensity} />
    </group>
  );
}
