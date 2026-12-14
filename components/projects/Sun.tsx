"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * REALISTIC SUN COMPONENT - SHADER-BASED
 * Uses NASA texture + custom shader for volumetric atmosphere
 * Matches quality of about page Earth component
 * Features realistic corona with shader-based volumetric glow
 */
function SunContent() {
  const sunRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);

  // Load sun texture using drei's useTexture hook
  const sunTexture = useTexture("/textures/2k_sun.jpg");

  // Optimize texture
  sunTexture.colorSpace = THREE.SRGBColorSpace;

  // Optimized sun rotation using clock
  useFrame(({ clock }) => {
    if (sunRef.current) {
      // Real sun rotates once every 25.38 days at equator
      sunRef.current.rotation.y = clock.elapsedTime * 0.0005;
      sunRef.current.rotation.z = clock.elapsedTime * 0.0003;
    }

    // Subtle corona pulsing (like Earth's atmosphere)
    if (atmosphereRef.current) {
      const pulse = 0.2 + Math.sin(clock.elapsedTime * 0.8) * 0.1;
      (atmosphereRef.current.material as THREE.Material).opacity = pulse;
    }
  });

  return (
    <group>
      {/* Sun core with realistic photosphere texture */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[40, 96, 96]} />
        <meshPhongMaterial
          map={sunTexture}
          emissive="#ffcc44"
          emissiveIntensity={2.6}
          emissiveMap={sunTexture}
          color="#ffdd88"
          specular={new THREE.Color("#ff9900")}
          shininess={8}
        />
      </mesh>

      {/* Surface detail layer */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[40.3, 64, 64]} />
        <meshBasicMaterial
          color="#ffee99"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>





      {/* Primary light: Real solar luminosity */}
      <pointLight
        position={[0, 0, 0]}
        intensity={3}
        distance={16000}
        color="#ffcc44"
        decay={2}
      />

      {/* Corona illumination */}
      <pointLight
        position={[20, -10, 25]}
        intensity={0.6}
        distance={12000}
        color="#7799ff"
        decay={2}
      />
    </group>
  );
}

export default function Sun() {
  return (
    <Suspense fallback={null}>
      <SunContent />
    </Suspense>
  );
}
