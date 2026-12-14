"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { resumePDF, resumeData } from "@/data/beyond-event-horizon";

interface IdentityArchiveProps {
  isActive: boolean;
  opacity: number;
}

/**
 * 4D Tesseract projection - mathematical representation of 4D hypercube
 * in 3D space, rotating through time to show the 4D structure
 */
function TesseractGeometry() {
  return useMemo(() => {
    // 8 vertices of the inner cube (normalized to 0-1 range)
    const inner = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];

    // 8 vertices of the outer cube (representing 4th dimension)
    const outer = inner.map((v) => [v[0] * 0.5, v[1] * 0.5, v[2] * 0.5]);

    const vertices = [...inner, ...outer].map((v) =>
      new THREE.Vector3(v[0], v[1], v[2])
    );

    // Edges of tesseract
    const edges = [
      // Inner cube
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
      // Outer connections (4th dimension)
      [0, 8],
      [1, 9],
      [2, 10],
      [3, 11],
      [4, 12],
      [5, 13],
      [6, 14],
      [7, 15],
      // Outer cube
      [8, 9],
      [9, 10],
      [10, 11],
      [11, 8],
      [12, 13],
      [13, 14],
      [14, 15],
      [15, 12],
      [8, 12],
      [9, 13],
      [10, 14],
      [11, 15],
    ];

    const positions = new Float32Array(vertices.length * 3);
    vertices.forEach((v, i) => {
      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;
    });

    const lines = [];
    edges.forEach(([a, b]) => {
      lines.push(...vertices[a].toArray());
      lines.push(...vertices[b].toArray());
    });

    const linePositions = new Float32Array(lines);

    return { vertices, linePositions };
  }, []);
}

function TesseractVertex({
  position,
  index,
}: {
  position: THREE.Vector3;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const scale = Math.sin(clock.getElapsedTime() + index) * 0.05 + 0.08;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={[position.x, position.y, position.z]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#a9c9ff"
        emissive={index < 8 ? "#6688ff" : "#aabbff"}
        emissiveIntensity={0.6}
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  );
}

export function IdentityArchive({
  isActive,
  opacity,
}: IdentityArchiveProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const { vertices, linePositions } = TesseractGeometry();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const time = clock.getElapsedTime();

      // Rotate in multiple dimensions
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.5;
      groupRef.current.rotation.y = time * 0.4;
      groupRef.current.rotation.z = Math.cos(time * 0.25) * 0.3;

      // Scale pulse
      const scale = Math.sin(time * 0.5) * 0.2 + 1;
      groupRef.current.scale.set(scale, scale, scale);
    }

    if (lineRef.current && lineRef.current.material instanceof THREE.LineBasicMaterial) {
      lineRef.current.material.opacity = opacity * 0.6;
    }
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Tesseract edges */}
      <lineSegments ref={lineRef} position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#a9c9ff"
          transparent
          opacity={opacity * 0.6}
          linewidth={2}
        />
      </lineSegments>

      {/* Vertices */}
      {vertices.map((vertex, i) => (
        <TesseractVertex
          key={i}
          position={vertex}
          index={i}
        />
      ))}

      {/* Central info sphere */}
      <mesh position={[0, 0, 0]} scale={[0.5, 0.5, 0.5]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color="#a9c9ff"
          transparent
          opacity={0.05}
        />
      </mesh>
    </group>
  );
}

/**
 * Resume viewer - displays professional information and PDF download
 */
export function ResumeViewer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const handleDownloadResume = () => {
    // Check if resume PDF exists
    if (resumePDF.url) {
      const link = document.createElement("a");
      link.href = resumePDF.url;
      link.download = resumePDF.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert("Resume PDF not yet available");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="bg-black/90 border border-purple-600 rounded-lg p-8 backdrop-blur-md">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-mono text-purple-400 mb-2">
                {resumeData.fullName}
              </h1>
              <p className="text-purple-300 font-mono">{resumeData.title}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Quick info */}
          <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-gray-700">
            <div>
              <p className="text-purple-500 font-mono text-xs">EMAIL</p>
              <p className="text-gray-300 text-sm">{resumeData.email}</p>
            </div>
            <div>
              <p className="text-purple-500 font-mono text-xs">LOCATION</p>
              <p className="text-gray-300 text-sm">{resumeData.location}</p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8">
            <h2 className="text-purple-400 font-mono text-sm mb-3">SUMMARY</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              {resumeData.summary}
            </p>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h2 className="text-purple-400 font-mono text-sm mb-4">SKILLS</h2>
            <div className="grid grid-cols-2 gap-6">
              {resumeData.skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <p className="text-purple-500 font-mono text-xs mb-2">
                    {skillGroup.category.toUpperCase()}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-purple-900/30 border border-purple-700/50 rounded text-xs text-purple-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mb-8">
            <h2 className="text-purple-400 font-mono text-sm mb-4">
              EXPERIENCE
            </h2>
            <div className="space-y-4">
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="border-l-2 border-purple-600 pl-4">
                  <p className="text-purple-300 font-mono text-sm">
                    {exp.position}
                  </p>
                  <p className="text-gray-400 text-sm">{exp.company}</p>
                  <p className="text-gray-500 text-xs">{exp.duration}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h2 className="text-purple-400 font-mono text-sm mb-4">
              EDUCATION
            </h2>
            <div className="space-y-3">
              {resumeData.education.map((edu, i) => (
                <div key={i}>
                  <p className="text-purple-300 font-mono text-sm">
                    {edu.school}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {edu.degree} in {edu.field}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Download button */}
          <button
            onClick={handleDownloadResume}
            className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded font-mono text-sm transition mt-4"
          >
            DOWNLOAD FULL RESUME
          </button>
        </div>
      </div>
    </div>
  );
}
