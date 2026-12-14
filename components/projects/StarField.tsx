"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function StarField() {
  const pointsRef = useRef<THREE.Points>(null);
  const twinkleRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    // Generate random stars in a large sphere around the solar system
    const starCount = 3500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const twinkles = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;

      // Random position in sphere - more varied distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 2500 + Math.random() * 2000; // Variable distance

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Random star color with better variety
      const colorChoice = Math.random();
      if (colorChoice < 0.65) {
        // White/warm stars (most common)
        const warmth = 0.8 + Math.random() * 0.2;
        colors[i3] = warmth;
        colors[i3 + 1] = warmth * 0.95;
        colors[i3 + 2] = warmth * 0.85;
      } else if (colorChoice < 0.8) {
        // Blue stars
        colors[i3] = 0.6 + Math.random() * 0.3;
        colors[i3 + 1] = 0.75 + Math.random() * 0.2;
        colors[i3 + 2] = 1;
      } else if (colorChoice < 0.9) {
        // Red/orange stars
        colors[i3] = 1;
        colors[i3 + 1] = 0.6 + Math.random() * 0.2;
        colors[i3 + 2] = 0.4 + Math.random() * 0.2;
      } else {
        // Yellow/amber stars
        colors[i3] = 1;
        colors[i3 + 1] = 0.85 + Math.random() * 0.15;
        colors[i3 + 2] = 0.5 + Math.random() * 0.2;
      }

      // Store twinkle phase for animation
      twinkles[i] = Math.random() * Math.PI * 2;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    twinkleRef.current = twinkles;

    if (pointsRef.current) {
      pointsRef.current.geometry.dispose();
      pointsRef.current.geometry = geometry;
    }

    return () => {
      geometry.dispose();
    };
  }, []);

  // Animate star twinkling
  useFrame(() => {
    if (pointsRef.current && twinkleRef.current) {
      const time = Date.now() * 0.0005;
      const sizes = new Float32Array(twinkleRef.current.length);

      for (let i = 0; i < twinkleRef.current.length; i++) {
        const twinkle = twinkleRef.current[i];
        // Create natural twinkling effect
        const brightness = 0.5 + Math.sin(time + twinkle) * 0.4;
        sizes[i] = 1.5 + brightness * 1.5;
      }

      pointsRef.current.geometry.setAttribute(
        "size",
        new THREE.BufferAttribute(sizes, 1)
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={2}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
      />
    </points>
  );
}
