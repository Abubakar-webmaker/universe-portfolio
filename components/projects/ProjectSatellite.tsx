"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getProjectsByPlanet, type PlanetId } from "@/data/projects";

interface ProjectSatelliteProps {
  planetId: PlanetId;
  projectIndex: number;
  totalProjects: number;
  planetDistance: number;
  planetSize: number;
  isSelected: boolean;
  onSelect: () => void;
  onDeselect: () => void;
}

export default function ProjectSatellite({
  planetId,
  projectIndex,
  totalProjects,
  planetDistance,
  planetSize,
  isSelected,
  onSelect,
  onDeselect,
}: ProjectSatelliteProps) {
  const groupRef = useRef<THREE.Group>(null);
  const markerRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const orbitLineRef = useRef<THREE.LineSegments>(null);
  const [hovered, setHovered] = useState(false);

  // Calculate satellite orbit parameters
  const satelliteOrbitRadius = planetSize + 8 + (projectIndex % 3) * 3;
  const orbitAngle = (projectIndex / Math.max(totalProjects, 1)) * Math.PI * 2;

  // Create orbit visualization
  useEffect(() => {
    if (orbitLineRef.current) {
      const points: THREE.Vector3[] = [];
      const segments = 64;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * satelliteOrbitRadius,
            0,
            Math.sin(angle) * satelliteOrbitRadius
          )
        );
      }

      orbitLineRef.current.geometry.dispose();
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      orbitLineRef.current.geometry = geometry;
    }
  }, [satelliteOrbitRadius]);

  // Animation loop for satellite rotation and glow effects
  useFrame(() => {
    if (groupRef.current) {
      // Rotate satellite around planet
      groupRef.current.rotation.y += 0.008 + projectIndex * 0.0005;
    }

    // Selection glow animation
    if (glowRef.current) {
      const scale = isSelected
        ? 1.2 + Math.sin(Date.now() * 0.004) * 0.3
        : hovered
          ? 1.1 + Math.sin(Date.now() * 0.003) * 0.15
          : 1;

      glowRef.current.scale.set(scale, scale, scale);
    }

    // Marker rotation for visual interest
    if (markerRef.current) {
      markerRef.current.rotation.x += 0.01;
      markerRef.current.rotation.z += 0.015;
    }
  });

  // Handle click for satellite selection
  const handleClick = (e: any) => {
    e.stopPropagation?.();
    if (isSelected) {
      onDeselect();
    } else {
      onSelect();
    }
  };

  return (
    <group>
      {/* Satellite orbit visualization */}
      <lineSegments ref={orbitLineRef} position={[0, 0, 0]}>
        <bufferGeometry />
        <lineBasicMaterial
          color={isSelected ? 0x4a9eff : 0x556677}
          transparent
          opacity={isSelected ? 0.4 : 0.15}
          depthWrite={false}
        />
      </lineSegments>

      {/* Individual satellite marker */}
      <group
        ref={groupRef}
        position={[
          Math.cos(orbitAngle) * satelliteOrbitRadius,
          0,
          Math.sin(orbitAngle) * satelliteOrbitRadius,
        ]}
        onClick={handleClick}
        onPointerEnter={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerLeave={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Selection glow halo */}
        {(isSelected || hovered) && (
          <mesh ref={glowRef}>
            <sphereGeometry args={[1.5, 16, 16]} />
            <meshBasicMaterial
              color={isSelected ? 0x4a9eff : 0x7ba3ff}
              transparent
              opacity={isSelected ? 0.5 : 0.3}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Satellite marker core */}
        <mesh
          ref={markerRef}
          position={[0, 0, 0]}
          scale={[1, 1, 1]}
        >
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial
            color={isSelected ? 0x4a9eff : hovered ? 0x7ba3ff : 0xa9c9ff}
            emissive={isSelected ? 0x2d6bbf : hovered ? 0x5577cc : 0x334488}
            emissiveIntensity={isSelected ? 0.8 : hovered ? 0.4 : 0.1}
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {/* Satellite light source */}
        <pointLight
          position={[0, 0, 0]}
          intensity={isSelected ? 1.5 : hovered ? 0.8 : 0.3}
          distance={80}
          color={isSelected ? 0x4a9eff : 0x7ba3ff}
        />

        {/* Additional satellite marker for spacecraft aesthetic */}
        <mesh position={[0.4, 0, 0]}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial
            color={isSelected ? 0x4a9eff : hovered ? 0x7ba3ff : 0xa9c9ff}
            emissive={isSelected ? 0x2d6bbf : 0x334488}
            emissiveIntensity={isSelected ? 0.6 : 0.1}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Visual connector - small line to planet */}
        <lineSegments 
          geometry={
            (() => {
              const geo = new THREE.BufferGeometry();
              geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, -satelliteOrbitRadius * 0.3, 0, 0]), 3));
              return geo;
            })()
          }
        >
          <lineBasicMaterial
            color={isSelected ? 0x4a9eff : hovered ? 0x7ba3ff : 0x556677}
            transparent
            opacity={isSelected ? 0.6 : hovered ? 0.3 : 0.1}
            depthWrite={false}
          />
        </lineSegments>
      </group>
    </group>
  );
}
