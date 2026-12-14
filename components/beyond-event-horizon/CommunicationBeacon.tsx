"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { contactDestinations } from "@/data/beyond-event-horizon";

interface CommunicationBeaconProps {
  isActive: boolean;
  opacity: number;
  onSelectDestination?: (index: number) => void;
}

function CommunicationNode({
  position,
  label,
  type,
  index,
  isSelected,
  onClick,
}: {
  position: THREE.Vector3;
  label: string;
  type: string;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current && glowRef.current) {
      const scale = isSelected ? 0.4 : 0.2;
      meshRef.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        0.1
      );

      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = isSelected ? 1 : 0.4;
      glowRef.current.rotation.z += 0.02;
    }
  });

  return (
    <group position={[position.x, position.y, position.z]} onClick={onClick}>
      {/* Central node - octahedron for 3D signal */}
      <mesh ref={meshRef} scale={[0.2, 0.2, 0.2]} castShadow>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#64e0c0"
          emissive={isSelected ? "#00ffaa" : "#00dd88"}
          emissiveIntensity={isSelected ? 0.9 : 0.4}
          metalness={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Rotating glow ring */}
      <mesh
        ref={glowRef}
        scale={[0.4, 0.4, 0.1]}
        position={[0, 0, 0]}
      >
        <torusGeometry args={[1, 0.2, 16, 32]} />
        <meshBasicMaterial
          color="#64e0c0"
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Signal transmission particles */}
      <group>
        {Array.from({ length: 3 }).map((_, i) => {
          const angle = (i / 3) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle + Date.now() * 0.001) * 0.5,
                Math.sin(angle + Date.now() * 0.001) * 0.5,
                0,
              ]}
              scale={[0.08, 0.08, 0.08]}
            >
              <sphereGeometry args={[1, 8, 8]} />
              <meshBasicMaterial
                color="#64e0c0"
                transparent
                opacity={0.6}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * 3D Communication Beacon - represents contact destinations in 3D space
 */
export function CommunicationBeacon({
  isActive,
  opacity,
  onSelectDestination,
}: CommunicationBeaconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [selectedDestination, setSelectedDestination] = useState<number | null>(
    null
  );

  // Calculate 3D positions for communication nodes
  const nodePositions = useMemo(() => {
    return contactDestinations.map((_, i) => {
      const angle = (i / contactDestinations.length) * Math.PI * 2;
      const radius = 4;
      const height = Math.sin(angle) * 2;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
    });
  }, []);

  // Create signal connections
  const connectionLines = useMemo(() => {
    const lines = [];
    const centerPoint = new THREE.Vector3(0, 0, 0);

    for (let i = 0; i < nodePositions.length; i++) {
      lines.push(centerPoint);
      lines.push(nodePositions[i]);
    }

    return new THREE.BufferGeometry().setFromPoints(lines);
  }, [nodePositions]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Rotation of beacon
      groupRef.current.rotation.y += 0.001;
      // Vertical bob
      groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    }
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central beacon */}
      <mesh position={[0, 0, 0]} scale={[0.3, 0.3, 0.3]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color="#64e0c0"
          emissive="#00ffaa"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Signal transmission lines */}
      <lineSegments geometry={connectionLines} position={[0, 0, 0]}>
        <lineBasicMaterial
          color="#64e0c0"
          transparent
          opacity={opacity * 0.4}
          linewidth={2}
        />
      </lineSegments>

      {/* Communication destination nodes */}
      {nodePositions.map((pos, i) => (
        <CommunicationNode
          key={i}
          position={pos}
          label={contactDestinations[i].label}
          type={contactDestinations[i].type}
          index={i}
          isSelected={selectedDestination === i}
          onClick={() => {
  setSelectedDestination(i);
  onSelectDestination?.(i);
}}
        />
      ))}

      {/* Central signal pulse */}
      <mesh position={[0, 0, 0]} scale={[0.5, 0.5, 0.5]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color="#64e0c0"
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

/**
 * Contact information and form interface
 */
export function ContactPanel({
  isOpen,
  destinationIndex,
  onClose,
}: {
  isOpen: boolean;
  destinationIndex: number | null;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate form data
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      alert("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      // This would be replaced with actual API call
      console.log("Form data:", formData);
      setSubmitted(true);

      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen && !destinationIndex) {
    return (
      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-black/80 border border-teal-600 rounded-lg p-4 backdrop-blur-md">
          <h3 className="text-teal-400 font-mono text-sm mb-3">
            COMMUNICATION BEACON
          </h3>
          <div className="space-y-2 text-xs text-gray-300">
            {contactDestinations.map((dest, i) => (
              <div
                key={i}
                className="flex items-center gap-2 cursor-pointer hover:text-teal-400 transition"
                onClick={() => {
                  if (dest.type === "email") {
                    window.location.href = `mailto:${dest.value}`;
                  } else if (
                    dest.type === "linkedin" ||
                    dest.type === "github"
                  ) {
                    window.open(dest.value, "_blank");
                  }
                }}
              >
                <span className="w-1 h-1 bg-teal-400 rounded-full" />
                <span>{dest.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!isOpen || destinationIndex === null) return null;

  const destination = contactDestinations[destinationIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative max-w-md w-full mx-4">
        <div className="bg-black/90 border border-teal-600 rounded-lg p-6 backdrop-blur-md">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-teal-400 font-mono">
              {destination.label.toUpperCase()}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {destination.type === "email" && (
            <a
              href={`mailto:${destination.value}`}
              className="inline-block w-full px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded font-mono text-sm text-center transition"
            >
              Send Email
            </a>
          )}

          {(destination.type === "linkedin" || destination.type === "github") &&
            (
            <a
              href={destination.value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded font-mono text-sm text-center transition"
            >
              Open Profile
            </a>
          )}

          {destination.type === "location" && (
            <div className="text-sm text-gray-300">
              <p className="mb-3">{destination.value}</p>
              <p className="text-xs text-gray-400">Karachi, Pakistan</p>
            </div>
          )}

          <div className="mt-4 p-3 bg-teal-900/20 border border-teal-700/30 rounded text-xs text-gray-400">
            {destination.displayValue}
          </div>
        </div>
      </div>
    </div>
  );
}
