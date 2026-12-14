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
      // Create single elegant orbit path
      const points: THREE.Vector3[] = [];
      const segments = 384;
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
    <>
      {/* Single, clean orbital line */}
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color={0x4a7fff}
          transparent
          opacity={0.25}
          depthWrite={false}
          linewidth={1}
        />
      </lineSegments>
    </>
  );
}
