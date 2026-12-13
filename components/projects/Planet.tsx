"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { type PlanetData } from "./SolarSystem";
import Rings from "./Rings";

interface PlanetProps {
  data: PlanetData;
  onRegisterRef: (ref: THREE.Group) => void;
  isSelected: boolean;
  onSelect: () => void;
  onDeselect: () => void;
}

export default function Planet({
  data,
  onRegisterRef,
  isSelected,
  onSelect,
  onDeselect,
}: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const selectionRef = useRef<THREE.Mesh>(null);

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

  // Planet rotation and selection glow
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
  });

  // Handle click for selection
  const handleClick = (e: THREE.Event) => {
    e.stopPropagation();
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
      metalness={0.1}
      roughness={0.8}
    />
  ) : (
    <meshStandardMaterial
      color={data.color}
      metalness={0.1}
      roughness={0.8}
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

      {/* Slight atmospheric glow for some planets */}
      <mesh>
        <sphereGeometry args={[data.size + 0.5, 32, 32]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Light interaction */}
      <pointLight
        position={[0, 0, 0]}
        intensity={0.3}
        distance={data.distance * 2}
      />
    </group>
  );
}
