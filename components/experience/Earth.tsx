
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const [dayMap, nightMap, cloudsMap] =
    useTexture([
      "/textures/2k_earth_daymap.jpg",
      "/textures/2k_earth_nightmap.jpg",
      "/textures/2k_earth_clouds.jpg",
    ]);
  
  // TIF files are not supported by Three.js, so we skip them for now
  // The material will render without normal and specular maps
  const normalMap = null;
  const specularMap = null;

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.025;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.032;
    }
  });

  return (
    <group>
      {/* Main Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          specularMap={specularMap}
          specular={new THREE.Color("#454545")}
          shininess={12}
          emissiveMap={nightMap}
          emissive={new THREE.Color("#ffffff")}
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Moving cloud layer */}
      <mesh ref={cloudsRef} scale={1.006}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Blue atmospheric glow */}
      <mesh scale={1.045}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <shaderMaterial
          vertexShader={`
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            void main() {
              float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
              gl_FragColor = vec4(0.12, 0.42, 1.0, 1.0) * intensity;
            }
          `}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
