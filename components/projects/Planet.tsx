"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { type PlanetData } from "./SolarSystem";
import { getProjectsByPlanet, type PlanetId } from "@/data/projects";
import Rings from "./Rings";
import ProjectSatellite from "./ProjectSatellite";

interface PlanetProps {
  data: PlanetData;
  onRegisterRef: (ref: THREE.Group) => void;
  isSelected: boolean;
  onSelect: () => void;
  onDeselect: () => void;
  onProjectSelect?: (projectId: string) => void;
  onProjectDeselect?: () => void;
  selectedProject?: string | null;
}

export default function Planet({
  data,
  onRegisterRef,
  isSelected,
  onSelect,
  onDeselect,
  onProjectSelect,
  onProjectDeselect,
  selectedProject,
}: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const selectionRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Get projects for this planet
  const projects = getProjectsByPlanet(data.id as PlanetId);

  // Register reference with parent
  useEffect(() => {
    if (groupRef.current) {
      onRegisterRef(groupRef.current);
    }
  }, [onRegisterRef]);

  // Load texture if available
  useEffect(() => {
    if (data.texturePath) {
      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(data.texturePath, (tex) => {
        setTexture(tex);
      });
    }
  }, [data.texturePath]);

  // Planet rotation, selection glow, and atmosphere animation
  useFrame(() => {
    if (meshRef.current) {
      // Rotation around own axis
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x += 0.0002;
    }

    // Selection glow animation
    if (selectionRef.current) {
      selectionRef.current.scale.x =
        1 + Math.sin(Date.now() * 0.003) * 0.15;
      selectionRef.current.scale.y =
        1 + Math.sin(Date.now() * 0.003) * 0.15;
      selectionRef.current.scale.z =
        1 + Math.sin(Date.now() * 0.003) * 0.15;
    }

    // Atmosphere subtle rotation
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.0005;
    }

    // Glow pulsing animation
    if (glowRef.current) {
      const glowIntensity = 0.2 + Math.sin(Date.now() * 0.0015) * 0.1;
      (glowRef.current.material as THREE.Material).opacity = glowIntensity;
    }
  });

  // Handle click for selection
  const handleClick = (e: any) => {
    e.stopPropagation?.();
    if (isSelected) {
      onDeselect();
    } else {
      onSelect();
    }
  };

  // Material for planet
  const planetMaterial = texture ? (
    <meshStandardMaterial
      map={texture}
      metalness={0.2}
      roughness={0.75}
      emissive={data.color}
      emissiveIntensity={0.15}
    />
  ) : (
    <meshStandardMaterial
      color={data.color}
      metalness={0.15}
      roughness={0.8}
      emissive={data.color}
      emissiveIntensity={0.1}
    />
  );

  return (
    <group ref={groupRef} position={[data.distance, 0, 0]}>
      {/* Selection indicator glow */}
      {isSelected && (
        <mesh ref={selectionRef}>
          <sphereGeometry args={[data.size + 2, 32, 32]} />
          <meshBasicMaterial
            color={0x4a9eff}
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Planet sphere */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerEnter={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerLeave={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[data.size, 64, 64]} />
        {planetMaterial}
      </mesh>

      {/* Planet rings (if applicable) */}
      {data.hasRings && <Rings radius={data.size} />}

      {/* Atmospheric layer */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[data.size + 0.4, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Outer glow for atmospheric effect */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[data.size + 1.2, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Additional subtle glow layer */}
      <mesh>
        <sphereGeometry args={[data.size + 2, 16, 16]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Light point source at planet center for local illumination */}
      <pointLight
        position={[0, 0, 0]}
        intensity={0.4}
        distance={data.distance * 1.5}
        color={data.color}
      />

      {/* Project satellites orbiting the planet */}
      {projects.length > 0 && isSelected && (
        <group>
          {projects.map((project, index) => (
            <ProjectSatellite
              key={project.id}
              planetId={data.id as PlanetId}
              projectIndex={index}
              totalProjects={projects.length}
              planetDistance={data.distance}
              planetSize={data.size}
              isSelected={selectedProject === project.id}
              onSelect={() => onProjectSelect?.(project.id)}
              onDeselect={() => onProjectDeselect?.()}
            />
          ))}
        </group>
      )}
    </group>
  );
}
