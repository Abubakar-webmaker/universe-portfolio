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
 * REALISTIC PLANET COMPONENT - PERFORMANCE OPTIMIZED
 * Lazy loads textures, uses efficient geometry and materials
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
  const [texturesLoaded, setTexturesLoaded] = useState(false);
  const [textures, setTextures] = useState<THREE.Texture[]>([]);
  
  // Get projects for this planet
  const projects = getProjectsByPlanet(data.id as PlanetId);

  // Map planet textures from NASA data
  const getTextureMap = (planetId: string) => {
    const textureMap: Record<string, string[]> = {
      mercury: ["/textures/2k_mercury.jpg"],
      venus: ["/textures/2k_venus_surface.jpg"],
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

  // Register reference with parent
  useEffect(() => {
    if (groupRef.current) {
      onRegisterRef(groupRef.current);
    }
  }, [onRegisterRef]);

  // Lazy load textures asynchronously (non-blocking)
  useEffect(() => {
    if (texturesLoaded || texturePaths.length === 0) return;
    
    // Defer texture loading to prevent INP delay
    const timer = requestIdleCallback(() => {
      const textureLoader = new THREE.TextureLoader();
      let loadedCount = 0;
      const loadedTextures: THREE.Texture[] = [];

      texturePaths.forEach((path, index) => {
        textureLoader.load(
          path,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            loadedTextures[index] = tex;
            loadedCount++;
            if (loadedCount === texturePaths.length) {
              setTextures(loadedTextures);
              setTexturesLoaded(true);
            }
          },
          undefined,
          () => {
            loadedCount++;
            if (loadedCount === texturePaths.length) {
              setTextures(loadedTextures);
              setTexturesLoaded(true);
            }
          }
        );
      });
    }, { timeout: 3000 });

    return () => cancelIdleCallback(timer);
  }, [data.id, texturePaths, texturesLoaded]);

  // Optimized animation loop
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x += 0.0002;
    }

    if (selectionRef.current && isSelected) {
      const scale = 1 + Math.sin(Date.now() * 0.003) * 0.12;
      selectionRef.current.scale.set(scale, scale, scale);
    }

    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.0005;
    }

    if (cloudRef.current && data.id === "earth") {
      cloudRef.current.rotation.y += 0.0008;
    }

    if (glowRef.current && isSelected) {
      const glowIntensity = 0.15 + Math.sin(Date.now() * 0.0015) * 0.08;
      (glowRef.current.material as THREE.Material).opacity = glowIntensity;
    }
  });

  // Memoized click handler (prevent unnecessary re-renders)
  const handleClick = (e: any) => {
    e.stopPropagation?.();
    // Use requestAnimationFrame to defer state update
    if (isSelected) {
      requestAnimationFrame(() => onDeselect());
    } else {
      requestAnimationFrame(() => onSelect());
    }
  };

  // Render material based on planet type
  const renderPlanetMaterial = () => {
    if (!texturesLoaded || textures.length === 0) {
      // Fallback: solid color while loading
      return (
        <meshStandardMaterial
          color={data.color}
          metalness={0.1}
          roughness={0.8}
          emissive={data.color}
          emissiveIntensity={0.08}
        />
      );
    }

    if (data.id === "earth" && textures.length >= 3) {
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
    } else if (textures.length > 0) {
      return (
        <meshPhongMaterial
          map={textures[0]}
          specular={new THREE.Color("#333333")}
          shininess={5}
        />
      );
    }

    return (
      <meshStandardMaterial
        color={data.color}
        metalness={0.1}
        roughness={0.8}
      />
    );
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

      {/* Main planet sphere */}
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

      {/* Cloud layer for Earth only */}
      {data.id === "earth" && texturesLoaded && textures.length >= 3 && (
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

      {/* Saturn rings */}
      {data.hasRings && <Rings radius={data.size} />}

      {/* Atmospheric glow */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[data.size + 0.5, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Outer glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[data.size + 1.2, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle glow layer */}
      <mesh>
        <sphereGeometry args={[data.size + 1.8, 16, 16]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.04}
          depthWrite={false}
        />
      </mesh>

      {/* Light source */}
      <pointLight
        position={[0, 0, 0]}
        intensity={0.5}
        distance={data.distance * 1.5}
        color={data.color}
      />

      {/* Project satellites */}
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
