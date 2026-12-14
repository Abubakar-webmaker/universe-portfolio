"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { blogArticles, articleCategories } from "@/data/beyond-event-horizon";

interface KnowledgePlaneProps {
  isActive: boolean;
  opacity: number;
}

function ArticleSignal({
  position,
  title,
  category,
  index,
  isSelected,
  onClick,
}: {
  position: THREE.Vector3;
  title: string;
  category: string;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current && glowRef.current) {
      meshRef.current.scale.lerp(
        new THREE.Vector3(isSelected ? 0.3 : 0.15, isSelected ? 0.3 : 0.15, 0.1),
        0.1
      );

      glowRef.current.material.opacity = isSelected ? 0.8 : 0.3;
      glowRef.current.material.emissiveIntensity =
        Math.sin(clock.getElapsedTime() * 2 + index) * 0.5 + 1;
    }
  });

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* Signal node - cube for 2D representation */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        scale={[0.15, 0.15, 0.1]}
        castShadow
      >
        <boxGeometry args={[1, 1, 0.5]} />
        <meshStandardMaterial
          color="#69caff"
          emissive={isSelected ? "#00aaff" : "#0088ff"}
          emissiveIntensity={isSelected ? 0.8 : 0.3}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Glow effect */}
      <mesh
        ref={glowRef}
        scale={[0.3, 0.3, 0.1]}
        position={[0, 0, 0]}
      >
        <boxGeometry args={[1, 1, 0.5]} />
        <meshBasicMaterial
          color="#69caff"
          transparent
          emissive="#69caff"
          emissiveIntensity={0.3}
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

/**
 * 2D Plane representing the Knowledge Signals dimension
 * Displays blog articles as signals on a coordinate plane
 */
export function KnowledgePlane({ isActive, opacity }: KnowledgePlaneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planeRef = useRef<THREE.Mesh>(null);
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const displayArticles = useMemo(() => {
    // For now, show placeholder signals even if no articles exist
    if (blogArticles.length === 0) {
      return Array.from({ length: 4 }).map((_, i) => ({
        id: `placeholder-${i}`,
        title: `Article Incoming #${i + 1}`,
        category: "experience",
        x: (i % 2) * 4 - 2,
        y: Math.floor(i / 2) * 3 - 1.5,
      }));
    }

    return blogArticles.map((article, i) => ({
      id: article.id,
      title: article.title,
      category: article.category,
      x: (i % 3) * 3 - 3,
      y: Math.floor(i / 3) * 2 - 2,
    }));
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Subtle rotation and floating effect
      groupRef.current.rotation.x += 0.0002;
      groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }

    if (planeRef.current) {
      planeRef.current.material.opacity = opacity * 0.1;
    }
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef} position={[0, 0, 5]} rotation={[Math.PI * 0.1, 0, 0]}>
      {/* Coordinate plane - subtle grid */}
      <mesh ref={planeRef} position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial
          color="#69caff"
          transparent
          opacity={0.05}
          emissive="#69caff"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Grid lines */}
      <group>
        {Array.from({ length: 5 }).map((_, i) => (
          <lineSegments key={`h-${i}`} position={[0, (i - 2) * 2, 0.1]}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([-6, 0, 0, 6, 0, 0])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color="#69caff"
              transparent
              opacity={0.1}
              linewidth={1}
            />
          </lineSegments>
        ))}

        {Array.from({ length: 7 }).map((_, i) => (
          <lineSegments key={`v-${i}`} position={[(i - 3) * 2, 0, 0.1]}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([0, -4, 0, 0, 4, 0])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color="#69caff"
              transparent
              opacity={0.1}
              linewidth={1}
            />
          </lineSegments>
        ))}
      </group>

      {/* Article signals */}
      {displayArticles.map((article, i) => (
        <ArticleSignal
          key={article.id}
          position={new THREE.Vector3(article.x, article.y, 0.2)}
          title={article.title}
          category={article.category}
          index={i}
          isSelected={selectedArticle === i}
          onClick={() => setSelectedArticle(i)}
        />
      ))}
    </group>
  );
}

/**
 * Article viewer panel - displays full article content
 */
export function ArticleViewer({
  isOpen,
  articleIndex,
  onClose,
}: {
  isOpen: boolean;
  articleIndex: number | null;
  onClose: () => void;
}) {
  if (!isOpen || articleIndex === null) return null;

  const displayArticles =
    blogArticles.length > 0
      ? blogArticles
      : Array.from({ length: 4 }).map((_, i) => ({
          id: `placeholder-${i}`,
          title: `Technical Article #${i + 1}`,
          description: "Article coming soon",
          category: "experience" as const,
          content: "This space is reserved for upcoming technical articles.",
          publishedDate: "",
          readingTime: 0,
          tags: ["coming-soon"],
        }));

  const article = displayArticles[articleIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="bg-black/90 border border-cyan-600 rounded-lg p-8 backdrop-blur-md">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h1 className="text-2xl font-mono text-cyan-400 mb-2">
                {article.title}
              </h1>
              <p className="text-sm text-gray-400">{article.description}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-2xl ml-4"
            >
              ✕
            </button>
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-6 pb-6 border-b border-gray-700">
            {article.publishedDate && (
              <div>
                <span className="text-cyan-500 font-mono">DATE</span>
                <span className="ml-2">{article.publishedDate}</span>
              </div>
            )}
            {article.readingTime > 0 && (
              <div>
                <span className="text-cyan-500 font-mono">READ TIME</span>
                <span className="ml-2">{article.readingTime} min</span>
              </div>
            )}
            <div>
              <span className="text-cyan-500 font-mono">CATEGORY</span>
              <span className="ml-2 capitalize">{article.category}</span>
            </div>
          </div>

          {/* Content */}
          <div className="text-gray-300 space-y-4 mb-6 font-mono text-sm leading-relaxed">
            <p>{article.content}</p>
          </div>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-cyan-900/30 border border-cyan-700/50 rounded text-xs text-cyan-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Empty state for blog when no articles exist
 */
export function EmptyArticleState() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="text-center">
        <div className="text-cyan-400/50 text-sm font-mono mb-2">
          // Knowledge Signals
        </div>
        <div className="text-cyan-400/30 text-xs">
          Blog articles coming soon...
        </div>
      </div>
    </div>
  );
}
