
"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

const MODEL_PATHS = {
  gateway: "/models/nasa/Gateway%20Core.glb",
  iss: "/models/nasa/International%20Space%20Station%20(ISS)%20(A).glb",
  shuttle:
    "/models/nasa/smithsonian-space-shuttle-discovery-ov-103.glb",
};

type FittedModelProps = {
  src: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  maxSize: number;
};

function FittedModel({
  src,
  position,
  rotation = [0, 0, 0],
  maxSize,
}: FittedModelProps) {
  const { scene } = useGLTF(src);

  const fittedModel = useMemo(() => {
    const clone = scene.clone(true);

    clone.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    bounds.getCenter(center);
    bounds.getSize(size);

    const largestDimension = Math.max(
      size.x,
      size.y,
      size.z,
      0.001
    );

    const scale = maxSize / largestDimension;

    clone.scale.setScalar(scale);

    clone.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    return clone;
  }, [scene, maxSize]);

  return (
    <group position={position} rotation={rotation}>
      <primitive object={fittedModel} />
    </group>
  );
}

/* =========================================
   SOLAR ARRAY
========================================= */

function SolarArray({ side }: { side: -1 | 1 }) {
  const rows = 3;
  const columns = 6;

  return (
    <group
      position={[side * 3.35, 0.25, -0.35]}
      rotation={[0, 0, side * -0.035]}
    >
      <mesh>
        <boxGeometry args={[3.0, 0.08, 1.9]} />
        <meshStandardMaterial
          color="#152a48"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: columns }, (_, column) => (
          <mesh
            key={`${row}-${column}`}
            position={[
              -1.22 + column * 0.49,
              0.055,
              -0.63 + row * 0.63,
            ]}
          >
            <boxGeometry args={[0.44, 0.025, 0.56]} />
            <meshStandardMaterial
              color="#245b91"
              metalness={0.82}
              roughness={0.3}
              emissive="#06213d"
              emissiveIntensity={0.12}
            />
          </mesh>
        ))
      )}

      <mesh position={[-1.56, 0, 0]}>
        <boxGeometry args={[0.1, 0.12, 2.15]} />
        <meshStandardMaterial
          color="#aebdcc"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[1.56, 0, 0]}>
        <boxGeometry args={[0.1, 0.12, 2.15]} />
        <meshStandardMaterial
          color="#aebdcc"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

/* =========================================
   PROCEDURAL ENGINEERING HULL
========================================= */

function EngineeringHull() {
  return (
    <group>
      {/* Central pressure hull */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.67, 0.85, 7.8, 48, 1, true]} />
        <meshStandardMaterial
  color="#8898a9"
  metalness={0.82}
  roughness={0.29}
  side={THREE.DoubleSide}
/>
      </mesh>

      {/* Forward nose */}
      <mesh
  position={[0, 0, 4.65]}
  rotation={[Math.PI / 2, 0, 0]}
>
  <cylinderGeometry
    args={[0.68, 0.85, 1.9, 48, 1, true]}
  />

  <meshStandardMaterial
    color="#c0ccd8"
    metalness={0.82}
    roughness={0.24}
    side={THREE.DoubleSide}
  />
</mesh>

      {/* Docking ring */}
      <mesh position={[0, 0, 5.62]}>
        <torusGeometry args={[0.46, 0.095, 16, 56]} />
        <meshStandardMaterial
          color="#b9c8d8"
          metalness={0.92}
          roughness={0.22}
        />
      </mesh>

      <mesh position={[0, 0, 5.64]}>
        <torusGeometry args={[0.3, 0.045, 12, 48]} />
        <meshBasicMaterial
          color="#8fdcff"
          toneMapped={false}
        />
      </mesh>

      {/* Observation window */}
      <mesh position={[0, 0.58, 2.35]}>
        <sphereGeometry
          args={[0.35, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshPhysicalMaterial
          color="#77bde8"
          metalness={0.25}
          roughness={0.08}
          transmission={0.18}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Rear engine modules */}
      {[-1, 0, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.48, -0.05, -4.05]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.31, 0.42, 1.0, 32]} />
            <meshStandardMaterial
              color="#526273"
              metalness={0.88}
              roughness={0.25}
            />
          </mesh>

          <mesh
            position={[0, 0, -0.53]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.27, 32]} />
            <meshBasicMaterial
              color="#65caff"
              transparent
              opacity={0.75}
              toneMapped={false}
            />
          </mesh>

          <pointLight
            position={[0, 0, -0.75]}
            color="#43aaff"
            intensity={2}
            distance={3}
          />
        </group>
      ))}

      {/* Hull structural bands */}
      {[-2.7, -1.2, 1.0, 2.6].map((z) => (
        <mesh key={z} position={[0, 0, z]}>
          <torusGeometry args={[0.72, 0.035, 12, 48]} />
          <meshStandardMaterial
            color="#c3ceda"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
      ))}

      <SolarArray side={-1} />
      <SolarArray side={1} />
    </group>
  );
}

/* =========================================
   COMPLETE RESEARCH VESSEL
========================================= */

export default function VesselModel() {
  return (
    <group scale={0.9}>
      <EngineeringHull />

      {/* Existing NASA spacecraft components */}
      <FittedModel
        src={MODEL_PATHS.gateway}
        position={[-1.25, 0.95, -0.5]}
        rotation={[0, 0, 0]}
        maxSize={2.7}
      />

      <FittedModel
        src={MODEL_PATHS.iss}
        position={[0.6, 1.9, -1.8]}
        rotation={[0, 0, 0]}
        maxSize={5.2}
      />

      <FittedModel
        src={MODEL_PATHS.shuttle}
        position={[1.8, -1.05, 1.1]}
        rotation={[0, Math.PI / 2, 0]}
        maxSize={3.5}
      />
    </group>
  );
}

useGLTF.preload(MODEL_PATHS.gateway);
useGLTF.preload(MODEL_PATHS.iss);
useGLTF.preload(MODEL_PATHS.shuttle);
