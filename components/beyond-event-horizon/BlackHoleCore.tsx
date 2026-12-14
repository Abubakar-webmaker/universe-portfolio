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

export function EventHorizon({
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
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value =
      clock.getElapsedTime();

    material.uniforms.uPower.value = power;

    material.uniforms.uLensIntensity.value =
      lensIntensity;
  });

  return (
    <mesh renderOrder={1}>
      <sphereGeometry
        args={[
          blackHoleConfig.eventHorizonRadius,
          96,
          96,
        ]}
      />

      <primitive
        object={material}
        attach="material"
      />
    </mesh>
  );
}


// ============================================
// ACCRETION DISK
// ============================================

export function AccretionDisk({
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

      blending: THREE.NormalBlending,

      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      material.dispose();
    };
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
    <mesh
      ref={meshRef}
      renderOrder={2}
    >
      <ringGeometry
        args={[
          blackHoleConfig.accretionDiskInnerRadius,
          blackHoleConfig.accretionDiskOuterRadius,
          256,
          48,
        ]}
      />

      <primitive
        object={material}
        attach="material"
      />
    </mesh>
  );
}


// ============================================
// PHOTON RING
// ============================================

export function PhotonRing({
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

      side: THREE.DoubleSide,

      blending: THREE.AdditiveBlending,

      toneMapped: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    material.uniforms.uTime.value = elapsed;
    material.uniforms.uPower.value = power;

    if (meshRef.current) {
      meshRef.current.rotation.z = elapsed * 0.035;
    }
  });

  return (
    <mesh
      ref={meshRef}
      renderOrder={3}
    >
      <torusGeometry
        args={[
          blackHoleConfig.photonRingRadius,
          Math.min(
            blackHoleConfig.photonRingThickness,
            0.035
          ),
          20,
          192,
        ]}
      />

      <primitive
        object={material}
        attach="material"
      />
    </mesh>
  );
}


// ============================================
// UNIFIED BLACK HOLE CORE
// ============================================

export function BlackHoleCore({
  time = 0,
  power = 1,
  lensIntensity = 1,
}: BlackHoleCoreProps) {
  return (
    <group rotation={[-0.24, 0, 0]}>
      <EventHorizon
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />

      <PhotonRing
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />

      <AccretionDisk
        time={time}
        power={power}
        lensIntensity={lensIntensity}
      />
    </group>
  );
}