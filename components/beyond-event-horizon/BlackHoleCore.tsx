"use client";

import { useRef, useMemo } from "react";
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

export function EventHorizon({ time, power }: BlackHoleCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: time },
      },
      vertexShader: eventHorizonVertexShader,
      fragmentShader: eventHorizonFragmentShader,
      transparent: true,
      depthWrite: false,
    });
    materialRef.current = mat;
  }, []);

  useFrame(({ clock }) => {
    if (materialRef.current?.uniforms) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[blackHoleConfig.eventHorizonRadius, 64, 64]} />
      <shaderMaterial
        uniforms={materialRef.current?.uniforms}
        vertexShader={eventHorizonVertexShader}
        fragmentShader={eventHorizonFragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export function AccretionDisk({ time, power }: BlackHoleCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: time },
        uRotation: { value: 0 },
        uPower: { value: power },
      },
      vertexShader: accretionDiskVertexShader,
      fragmentShader: accretionDiskFragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
    });
    materialRef.current = mat;
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current && materialRef.current?.uniforms) {
      meshRef.current.rotation.z += blackHoleConfig.rotationSpeed * 0.016;
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
      materialRef.current.uniforms.uRotation.value = meshRef.current.rotation.z;
      materialRef.current.uniforms.uPower.value = power;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <cylinderGeometry
        args={[
          blackHoleConfig.accretionDiskOuterRadius,
          blackHoleConfig.accretionDiskOuterRadius,
          blackHoleConfig.accretionDiskThickness,
          128,
          8,
        ]}
      />
      <shaderMaterial
        uniforms={materialRef.current?.uniforms}
        vertexShader={accretionDiskVertexShader}
        fragmentShader={accretionDiskFragmentShader}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function PhotonRing({ time, power }: BlackHoleCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: time },
        uPower: { value: power },
      },
      vertexShader: photonRingVertexShader,
      fragmentShader: photonRingFragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });
    materialRef.current = mat;
  }, []);

  useFrame(({ clock }) => {
    if (materialRef.current?.uniforms) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry
        args={[
          blackHoleConfig.photonRingRadius,
          blackHoleConfig.photonRingThickness,
          32,
          128,
        ]}
      />
      <shaderMaterial
        uniforms={materialRef.current?.uniforms}
        vertexShader={photonRingVertexShader}
        fragmentShader={photonRingFragmentShader}
        transparent
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export function BlackHoleCore({ time = 0, power = 1, lensIntensity = 1 }: BlackHoleCoreProps) {
  return (
    <group>
      {/* Event Horizon - Deep black center */}
      <EventHorizon time={time} power={power} lensIntensity={lensIntensity} />

      {/* Photon Ring - Bright inner structure */}
      <PhotonRing time={time} power={power} lensIntensity={lensIntensity} />

      {/* Accretion Disk - Main rotating disk */}
      <AccretionDisk time={time} power={power} lensIntensity={lensIntensity} />
    </group>
  );
}
