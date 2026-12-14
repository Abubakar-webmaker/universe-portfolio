"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { careerMilestones } from "@/data/beyond-event-horizon";

interface CareerOrbitProps {
  isActive: boolean;
  opacity: number;
  onSelectMilestone?: (index: number) => void;
}

function CareerMilestoneNode({
  position,
  label,
  index,
  isSelected,
  onClick,
}: {
  position: THREE.Vector3;
  label: string;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.scale.lerp(
        new THREE.Vector3(isSelected ? 0.3 : 0.15, isSelected ? 0.3 : 0.15, isSelected ? 0.3 : 0.15),
        0.1
      );

      if (glowRef.current) {
        const material = glowRef.current.material as THREE.MeshBasicMaterial;
        material.opacity = isSelected ? 0.8 : 0.4;
      }
    }
  });

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* Main node */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        scale={[0.15, 0.15, 0.15]}
        castShadow
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={isSelected ? "#ff6b4a" : "#ffa500"}
          emissive={isSelected ? "#ff4500" : "#ff8800"}
          emissiveIntensity={isSelected ? 0.8 : 0.4}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* Glow */}
      <mesh
        ref={glowRef}
        scale={[0.25, 0.25, 0.25]}
        position={[0, 0, 0]}
      >
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color="#ff6b4a"
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

export function CareerOrbit({ isActive, opacity, onSelectMilestone }: CareerOrbitProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);

  // Calculate orbital positions
  const positions = useMemo(() => {
    return careerMilestones.map((_, i) => {
      const angle = (i / careerMilestones.length) * Math.PI * 2;
      const radius = 5;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * 0.5,
        Math.sin(angle) * radius
      );
    });
  }, []);

  // Create orbital line
  const lineGeometry = useMemo(() => {
    const points = [...positions, positions[0]]; // Close the loop
    const geo = new THREE.BufferGeometry();
    geo.setFromPoints(points);
    return geo;
  }, [positions]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Subtle rotation of entire orbit
      groupRef.current.rotation.y += 0.0005;

      // Pulsing effect based on selection
      const pulse = Math.sin(clock.getElapsedTime() * 2) * 0.1 + 1;
      groupRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Orbital path line */}
      <lineSegments
        ref={lineRef}
        geometry={lineGeometry}
        position={[0, 0, 0]}
      >
        <lineBasicMaterial
          color="#ff6b4a"
          linewidth={2}
          transparent
          opacity={opacity * 0.6}
        />
      </lineSegments>

      {/* Milestone nodes */}
      {positions.map((pos, i) => (
        <CareerMilestoneNode
          key={i}
          position={pos}
          label={careerMilestones[i].position}
          index={i}
          isSelected={selectedMilestone === i}
          onClick={() => setSelectedMilestone(i)}
        />
      ))}
    </group>
  );
}

/**
 * Career information panel to display selected milestone details
 */
export function CareerInfoPanel({
  isOpen,
  milestoneIndex,
  onClose,
}: {
  isOpen: boolean;
  milestoneIndex: number | null;
  onClose: () => void;
}) {
  if (!isOpen || milestoneIndex === null) return null;

  const milestone = careerMilestones[milestoneIndex];

  return (
    <div className="fixed bottom-8 left-8 max-w-md z-50">
      <div className="bg-black/80 border border-orange-600 rounded-lg p-6 backdrop-blur-md">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-mono text-orange-500 mb-1">
              {milestone.position}
            </h3>
            <p className="text-sm text-gray-300">{milestone.company}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-sm text-gray-300">
          <div>
            <p className="text-orange-400 font-mono text-xs">DURATION</p>
            <p>{milestone.duration}</p>
          </div>

          <div>
            <p className="text-orange-400 font-mono text-xs">OVERVIEW</p>
            <p>{milestone.description}</p>
          </div>

          <div>
            <p className="text-orange-400 font-mono text-xs">TECHNOLOGIES</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {milestone.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-orange-900/30 border border-orange-700/50 rounded text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {milestone.achievements.length > 0 && (
            <div>
              <p className="text-orange-400 font-mono text-xs">ACHIEVEMENTS</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                {milestone.achievements.map((achievement, i) => (
                  <li key={i} className="text-xs">
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
