
"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  eventHorizonVertexShader,
  eventHorizonFragmentShader,
  accretionDiskVertexShader,
  accretionDiskFragmentShader,
  photonRingVertexShader,
  photonRingFragmentShader,
  lensedDiskVertexShader,
  lensedDiskFragmentShader,
} from "./shaders";

import { blackHoleConfig } from "@/data/beyond-event-horizon";

interface BlackHoleCoreProps {
  time: number;
  power: number;
  lensIntensity: number;
}

// ============================================
// EVENT HORIZON
// ============================================

function EventHorizon({
  power,
  lensIntensity,
}: BlackHoleCoreProps) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: power },
        uLensIntensity: { value: lensIntensity },
      },
      vertexShader: eventHorizonVertexShader,
      fragmentShader: eventHorizonFragmentShader,
      transparent: false,
      depthWrite: true,
      depthTest: true,
      side: THREE.FrontSide,
      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();
    material.uniforms.uPower.value = power;
    material.uniforms.uLensIntensity.value = lensIntensity;
  });

  return (
    <mesh renderOrder={1}>
      <sphereGeometry
        args={[blackHoleConfig.eventHorizonRadius, 128, 128]}
      />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

// ============================================
// ANIMATED ACCRETION DISK
// ============================================

function AccretionDisk({
  power,
}: BlackHoleCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: power },
        uInnerRadius: {
          value: blackHoleConfig.accretionDiskInnerRadius,
        },
        uOuterRadius: {
          value: blackHoleConfig.accretionDiskOuterRadius,
        },
      },
      vertexShader: accretionDiskVertexShader,
      fragmentShader: accretionDiskFragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    material.uniforms.uTime.value = elapsed;
    material.uniforms.uPower.value = power;

    if (meshRef.current) {
      meshRef.current.rotation.z =
        elapsed * blackHoleConfig.rotationSpeed;
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={3}>
      <ringGeometry
        args={[
          blackHoleConfig.accretionDiskInnerRadius,
          blackHoleConfig.accretionDiskOuterRadius,
          256,
          64,
        ]}
      />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

// ============================================
// GRAVITATIONALLY LENSED UPPER DISK
// ============================================

function createLensedArcGeometry() {
  const segments = 320;
  const outerRadius = blackHoleConfig.accretionDiskOuterRadius;

  const positions = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;

    const x = (u * 2 - 1) * outerRadius;
    const normalizedX = x / outerRadius;

    const arch = Math.pow(
      Math.max(0, 1 - normalizedX * normalizedX),
      0.58
    );

    const centerY = 0.04 + 1.15 * arch;
    const centerZ = -0.72 - 0.14 * arch;
    const halfWidth = 0.045 + 0.025 * arch;

    for (let j = 0; j < 2; j++) {
      const vertex = i * 2 + j;
      const side = j === 0 ? -1 : 1;

      positions[vertex * 3] = x;
      positions[vertex * 3 + 1] = centerY + side * halfWidth;
      positions[vertex * 3 + 2] = centerZ;

      uvs[vertex * 2] = u;
      uvs[vertex * 2 + 1] = j;
    }

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;

      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "uv",
    new THREE.BufferAttribute(uvs, 2)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function LensedAccretionArc({
  power,
}: BlackHoleCoreProps) {
  const geometry = useMemo(
    () => createLensedArcGeometry(),
    []
  );

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: power },
      },
      vertexShader: lensedDiskVertexShader,
      fragmentShader: lensedDiskFragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();
    material.uniforms.uPower.value = power;
  });

  return (
    <mesh
      geometry={geometry}
      material={material}
      renderOrder={2}
    />
  );
}

// ============================================
// SUBTLE PHOTON RING
// ============================================

function PhotonRing({
  power,
}: BlackHoleCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: power },
      },
      vertexShader: photonRingVertexShader,
      fragmentShader: photonRingFragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();
    material.uniforms.uPower.value = power;

    if (meshRef.current) {
      meshRef.current.rotation.z =
        Math.sin(clock.getElapsedTime() * 0.15) * 0.015;
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={4}>
      <torusGeometry
        args={[
          blackHoleConfig.eventHorizonRadius * 1.055,
          0.012,
          16,
          256,
        ]}
      />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

// ============================================
// COMPLETE BLACK HOLE
// ============================================

export function BlackHoleCore({
  time = 0,
  power = 1,
  lensIntensity = 1,
}: BlackHoleCoreProps) {
  return (
    <group>
      <EventHorizon
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />

      {/* Light bent above the event horizon */}
      <LensedAccretionArc
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />

      {/* Main accretion disk */}
      <group rotation={[-1.25, 0, 0]}>
        <AccretionDisk
          time={time}
          power={power}
          lensIntensity={lensIntensity}
        />
      </group>

      {/* Thin photon ring around the shadow */}
      <PhotonRing
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />
    </group>
  );
}
