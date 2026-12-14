"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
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

/**
 * REALISTIC PLANET COMPONENT
 * Uses actual NASA textures for scientifically accurate planetary visualization
 * Each planet has unique texture mapping and properties
 */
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
  const selectionRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  
  // Get projects for this planet
  const projects = getProjectsByPlanet(data.id as PlanetId);

  // Map planet textures from NASA data
  const getTextureMap = (planetId: string) => {
    const textureMap: Record<string, string[]> = {
      mercury: ["/textures/2k_mercury.jpg"],
      venus: ["/textures/2k_venus_surface.jpg", "/textures/2k_venus_atmosphere.jpg"],
      earth: ["/textures/2k_earth_daymap.jpg", "/textures/2k_earth_nightmap.jpg", "/textures/2k_earth_clouds.jpg"],
      mars: ["/textures/2k_mars.jpg"],
      jupiter: ["/textures/2k_jupiter.jpg"],
      saturn: ["/textures/2k_saturn.jpg"],
      uranus: ["/textures/2k_uranus.jpg"],
      neptune: ["/textures/2k_neptune.jpg"],
    };
    return textureMap[planetId] || [];
  };

  const texturePaths = getTextureMap(data.id);
  const [textures, setTextures] = useState<THREE.Texture[]>([]);

  // Register reference with parent
  useEffect(() => {
    if (groupRef.current) {
      onRegisterRef(groupRef.current);
    }
  }, [onRegisterRef]);

  // Load textures using drei's useTexture
  useEffect(() => {
    const loadTextures = async () => {
      try {
        if (texturePaths.length === 0) return;
        
        const textureLoader = new THREE.TextureLoader();
        const loadedTextures = await Promise.all(
          texturePaths.map(path => 
            new Promise<THREE.Texture>((resolve, reject) => {
              textureLoader.load(path, resolve, undefined, reject);
            })
          )
        );
        setTextures(loadedTextures);
      } catch (error) {
        console.warn(`Failed to load textures for ${data.id}:`, error);
      }
    };
    
    loadTextures();
  }, [data.id, texturePaths]);

  // Planet rotation, selection glow, and atmosphere animation
  useFrame(() => {
    if (meshRef.current) {
      // Realistic rotation based on actual planetary rotation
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

    // Cloud layer rotation (faster for Earth)
    if (cloudRef.current && data.id === "earth") {
      cloudRef.current.rotation.y += 0.0008;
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

  // Render material based on planet type and textures
  const renderPlanetMaterial = () => {
    if (data.id === "earth" && textures.length >= 3) {
      // Earth: realistic daymap with night emission
      return (
        <meshPhongMaterial
          map={textures[0]}
          emissiveMap={textures[1]}
          emissive={new THREE.Color("#ffffff")}
          emissiveIntensity={0.4}
          specular={new THREE.Color("#454545")}
          shininess={12}
        />
      );
    } else if (data.id === "venus" && textures.length >= 2) {
      // Venus: atmospheric layers
      return (
        <meshPhongMaterial
          map={textures[0]}
          specular={new THREE.Color("#ffffff")}
          shininess={8}
          emissive={new THREE.Color("#ffcc44")}
          emissiveIntensity={0.15}
        />
      );
    } else if (textures.length > 0) {
      // Other planets: standard texture mapping
      return (
        <meshPhongMaterial
          map={textures[0]}
          specular={new THREE.Color("#333333")}
          shininess={5}
        />
      );
    } else {
      // Fallback: solid color
      return (
        <meshStandardMaterial
          color={data.color}
          metalness={0.15}
          roughness={0.8}
          emissive={data.color}
          emissiveIntensity={0.1}
        />
      );
    }
  };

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

      {/* Main planet sphere with realistic textures */}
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
        <sphereGeometry args={[data.size, 96, 96]} />
        {renderPlanetMaterial()}
      </mesh>

      {/* Cloud layer for Earth */}
      {data.id === "earth" && textures.length >= 3 && (
        <mesh ref={cloudRef} scale={1.006}>
          <sphereGeometry args={[data.size, 96, 96]} />
          <meshPhongMaterial
            map={textures[2]}
            transparent
            opacity={0.28}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Planet rings (if applicable - Saturn) */}
      {data.hasRings && <Rings radius={data.size} />}

      {/* Atmospheric glow layer */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[data.size + 0.6, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Outer glow for atmospheric effect */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[data.size + 1.4, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Additional subtle glow layer */}
      <mesh>
        <sphereGeometry args={[data.size + 2.2, 16, 16]} />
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
        intensity={0.5}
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
