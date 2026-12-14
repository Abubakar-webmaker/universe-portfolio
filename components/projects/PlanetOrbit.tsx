"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

interface PlanetOrbitProps {
  distance: number;
}

export default function PlanetOrbit({ distance }: PlanetOrbitProps) {
  const lineRef = useRef<THREE.LineSegments>(null);
  const lineRef2 = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (lineRef.current) {
      // Create main orbit path
      const points: THREE.Vector3[] = [];
      const segments = 512;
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

  useEffect(() => {
    if (lineRef2.current) {
      // Create secondary fainter orbit path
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
      
      lineRef2.current.geometry.dispose();
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      lineRef2.current.geometry = geometry;
    }
  }, [distance]);

  return (
    <>
      {/* Primary orbit line */}
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color={0x556677}
          transparent
          opacity={0.3}
          depthWrite={false}
          linewidth={1.5}
        />
      </lineSegments>

      {/* Secondary glow orbit for depth */}
      <lineSegments ref={lineRef2}>
        <bufferGeometry />
        <lineBasicMaterial
          color={0x4a7fff}
          transparent
          opacity={0.08}
          depthWrite={false}
          linewidth={2.5}
        />
      </lineSegments>
    </>
  );
}
