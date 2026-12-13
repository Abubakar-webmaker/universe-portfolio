"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

interface PlanetOrbitProps {
  distance: number;
}

export default function PlanetOrbit({ distance }: PlanetOrbitProps) {
  const lineRef = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (lineRef.current) {
      // Create orbit path
      const points: THREE.Vector3[] = [];
      const segments = 256;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * distance,
            0,
            Math.sin(angle) * distance
          )
        );
      }
      
      lineRef.current.geometry.dispose();
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      lineRef.current.geometry = geometry;
    }
  }, [distance]);

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry />
      <lineBasicMaterial
        color={0x444455}
        transparent
        opacity={0.25}
        depthWrite={false}
      />
    </lineSegments>
  );
}
