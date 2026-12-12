
"use client";

import {
  skillDepartments,
  type SkillDepartment,
} from "./SkillShowcase";

import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";

import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const THROAT_LENGTH = 41;
const ENTRANCE_Z = -0.65;
const EXIT_Z = ENTRANCE_Z - THROAT_LENGTH;

function warpedDepth(t: number) {
  const centered = 2 * t - 1;
  const sign = centered < 0 ? -1 : 1;

  return (
    0.5 +
    0.5 *
      sign *
      Math.pow(Math.abs(centered), 2.1)
  );
}

function throatRadius(t: number) {
  return (
    1.38 +
    2.15 * Math.pow(Math.abs(2 * t - 1), 1.45)
  );
}

// Twist is strongest near the throat and fades
// towards both openings to preserve alignment.
function throatTwist(t: number) {
  return (
    Math.sin(Math.PI * t) * 0.48 +
    Math.sin(Math.PI * 2 * t) * 0.075
  );
}

function cameraProgress(cameraZ: number) {
  return THREE.MathUtils.clamp(
    (12 - cameraZ) / (12 - (EXIT_Z + 4)),
    0,
    1
  );
}

/* =========================================
   CONTINUOUS 3D WORMHOLE THROAT
========================================= */

function createThroatGeometry() {
  const radialSegments = 256;
  const axialSegments = 300;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= axialSegments; j++) {
    const t = j / axialSegments;

    const depth = warpedDepth(t);
    const radius = throatRadius(t);
    const twist = throatTwist(t);

    const z = ENTRANCE_Z - depth * THROAT_LENGTH;

    for (let i = 0; i <= radialSegments; i++) {
      const u = i / radialSegments;

      const baseAngle = u * Math.PI * 2;
      const angle = baseAngle + twist;

      const variation =
        Math.sin(angle * 4 + t * 7) * 0.012 +
        Math.sin(angle * 9 - t * 13) * 0.008;

      const r = radius + variation;

      positions.push(
        Math.cos(angle) * r,
        Math.sin(angle) * r,
        z
      );

      uvs.push(u, t);
    }
  }

  for (let j = 0; j < axialSegments; j++) {
    for (let i = 0; i < radialSegments; i++) {
      const a = j * (radialSegments + 1) + i;
      const b = a + radialSegments + 1;

      indices.push(
        a,
        b,
        a + 1,
        a + 1,
        b,
        b + 1
      );
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "uv",
    new THREE.Float32BufferAttribute(uvs, 2)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

/* =========================================
   WORMHOLE SHADERS
========================================= */

const throatVertexShader = `
uniform float uTime;
uniform float uTravel;
uniform float uSpeed;

varying vec2 vUv;
varying float vViewDistance;
varying vec3 vNormalView;
varying vec3 vViewPosition;

void main() {
  vUv = uv;

  vec3 p = position;

  float angle = uv.x * 6.2831853;
  float depth = uv.y;

  float flowTime = uTime * (
    0.2 + uSpeed * 3.0
  );

  float waveA = sin(
    angle * 5.0 +
    depth * 11.0 -
    flowTime -
    uTravel * 3.0
  ) * 0.014;

  float waveB = sin(
    angle * 9.0 -
    depth * 16.0 +
    flowTime * 0.55
  ) * 0.007;

  vec2 radial = normalize(position.xy);

  p.xy += radial * (waveA + waveB);

  p.z += sin(
    angle * 4.0 +
    depth * 12.0 -
    flowTime
  ) * 0.015;

  vec4 mvPosition =
    modelViewMatrix * vec4(p, 1.0);

  vViewDistance = length(mvPosition.xyz);
  vNormalView = normalize(normalMatrix * normal);
  vViewPosition = -mvPosition.xyz;

  gl_Position =
    projectionMatrix * mvPosition;
}
`;

const throatFragmentShader = `
uniform float uTime;
uniform float uTravel;
uniform float uSpeed;

varying vec2 vUv;
varying float vViewDistance;
varying vec3 vNormalView;
varying vec3 vViewPosition;

void main() {
  float u = vUv.x;
  float v = vUv.y;

  // Near/far depth classification.
  float nearFactor = exp(
    -vViewDistance * 0.045
  );

  float farFactor = 1.0 - nearFactor;

  // Preserve the existing grid density.
  float radialDistance =
    abs(fract(u * 16.0) - 0.5);

  float flowTime = uTime * (
    0.12 + uSpeed * 2.5
  );

  float depthDistance = abs(
    fract(v * 24.0 - flowTime) - 0.5
  );

  // Far lines become softer and less defined.
  float longitudinalWidth = mix(
    0.019,
    0.036,
    farFactor
  );

  float ringWidth = mix(
    0.023,
    0.042,
    farFactor
  );

  float longitudinalLines =
    1.0 - smoothstep(
      longitudinalWidth,
      longitudinalWidth + mix(0.013, 0.035, farFactor),
      radialDistance
    );

  float crossSectionLines =
    1.0 - smoothstep(
      ringWidth,
      ringWidth + mix(0.016, 0.04, farFactor),
      depthDistance
    );

  // Reduce far grid contrast.
  float grid =
    longitudinalLines * mix(0.22, 0.10, farFactor) +
    crossSectionLines * mix(0.36, 0.13, farFactor);

  // Moving energy patterns.
  float flowA = sin(
    u * 6.2831853 * 8.0 +
    v * 20.0 -
    uTime * (0.35 + uSpeed * 4.0)
  );

  float flowB = sin(
    u * 6.2831853 * 13.0 -
    v * 27.0 +
    uTime * 0.8
  );

  float turbulence =
    flowA * 0.55 +
    flowB * 0.25;

  float movingStreak = pow(
    max(
      0.0,
      sin(
        u * 6.2831853 * 10.0 +
        v * 34.0 -
        uTime * (0.6 + uSpeed * 5.0)
      )
    ),
    13.0
  ) * uSpeed;

  vec3 deep = vec3(0.004, 0.008, 0.023);
  vec3 blue = vec3(0.025, 0.14, 0.34);
  vec3 cyan = vec3(0.07, 0.40, 0.63);
  vec3 violet = vec3(0.16, 0.075, 0.31);

  float energy = clamp(
    0.48 + turbulence * 0.25,
    0.0,
    1.0
  );

  vec3 color = mix(
    blue,
    violet,
    energy
  );

  color = mix(
    color,
    cyan,
    smoothstep(-0.2, 0.8, flowB) * 0.16
  );

  // Near tunnel brighter, far tunnel darker.
  float depthLighting = mix(
    0.22,
    1.0,
    nearFactor
  );

  float facing = abs(
    dot(
      normalize(vNormalView),
      normalize(vViewPosition)
    )
  );

  float edgeShading =
    0.38 + 0.62 * pow(facing, 0.7);

  color *= depthLighting * edgeShading;

  color += vec3(0.12, 0.34, 0.59) * grid;

  color +=
    vec3(0.12, 0.42, 0.82) *
    movingStreak *
    0.22;

  // Atmospheric depth fade.
  float visibility = smoothstep(
    0.0,
    0.85,
    nearFactor
  );

  color = mix(deep, color, visibility);

  // Gentle edge vignette.
  float edgeFade = smoothstep(
    0.0,
    0.72,
    facing
  );

  color *= mix(0.65, 1.0, edgeFade);

  gl_FragColor = vec4(color, 1.0);
}
`;

function WormholeThroat() {
  const { camera } = useThree();

  const previousCameraZ = useRef(camera.position.z);

  const geometry = useMemo(
    () => createThroatGeometry(),
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTravel: { value: 0 },
      uSpeed: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;

    const travel = cameraProgress(camera.position.z);

    uniforms.uTravel.value = travel;

    const cameraVelocity =
      Math.abs(
        camera.position.z - previousCameraZ.current
      ) / Math.max(delta, 0.001);

    previousCameraZ.current = camera.position.z;

    const targetSpeed = THREE.MathUtils.clamp(
      cameraVelocity / 24,
      0,
      1
    );

    uniforms.uSpeed.value = THREE.MathUtils.damp(
      uniforms.uSpeed.value,
      targetSpeed,
      5,
      delta
    );
  });

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <mesh
      geometry={geometry}
      renderOrder={1}
    >
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={throatVertexShader}
        fragmentShader={throatFragmentShader}
        side={THREE.DoubleSide}
        depthWrite
        toneMapped={false}
      />
    </mesh>
  );
}

/* =========================================
   PARTICLE FLOW
========================================= */

type FlowParticle = {
  angle: number;
  radialFactor: number;
  depth: number;
  speed: number;
};

function WormholeParticles() {
  const { camera } = useThree();

  const count = 1350;

  const particles = useMemo<FlowParticle[]>(() => {
    return Array.from({ length: count }, () => ({
      angle: Math.random() * Math.PI * 2,
      radialFactor: 0.78 + Math.random() * 0.16,
      depth: Math.random(),
      speed: 0.24 + Math.random() * 0.38,
    }));
  }, []);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return result;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    const attribute = geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;

    const positions = attribute.array as Float32Array;

    const travel = cameraProgress(camera.position.z);
    const speedMultiplier = 1 + travel * 3.5;

    particles.forEach((particle, index) => {
      particle.depth -=
        delta *
        particle.speed *
        speedMultiplier;

      // Gentle rotational flow.
      particle.angle += delta * (
        0.18 + travel * 0.85
      );

      if (particle.depth < 0) {
        particle.depth = 1;
        particle.angle = Math.random() * Math.PI * 2;
      }

      const radius =
        throatRadius(particle.depth) *
        particle.radialFactor;

      const depth = warpedDepth(particle.depth);

      const angle =
        particle.angle + throatTwist(particle.depth);

      positions[index * 3] =
        Math.cos(angle) * radius;

      positions[index * 3 + 1] =
        Math.sin(angle) * radius;

      positions[index * 3 + 2] =
        ENTRANCE_Z - depth * THROAT_LENGTH;
    });

    attribute.needsUpdate = true;

    if (pointsRef.current) {
      pointsRef.current.rotation.z += delta * 0.0012;
    }
  });

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      renderOrder={3}
    >
      <pointsMaterial
        color="#b6d9ff"
        size={0.023}
        sizeAttenuation
        transparent
        opacity={0.63}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

/* =========================================
   PROCEDURAL PORTAL TEXTURE
========================================= */

function createPortalTexture() {
  const size = 256;
  const data = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * 2 - 1;
      const ny = (y / size) * 2 - 1;

      const radius = Math.sqrt(nx * nx + ny * ny);
      const angle = Math.atan2(ny, nx);

      const waveA = Math.sin(
        nx * 13 + Math.sin(ny * 8) * 2.2
      );

      const waveB = Math.sin(
        ny * 17 + Math.cos(nx * 7) * 2.4
      );

      const cloud = (
        waveA + waveB +
        Math.sin(angle * 5 + radius * 12)
      ) / 3;

      const nebula = THREE.MathUtils.clamp(
        0.5 + cloud * 0.35,
        0,
        1
      );

      const centralLight = Math.exp(
        -radius * radius * 5.5
      );

      const outerFade = 1.0 - THREE.MathUtils.smoothstep(
        radius,
        0.72,
        1.0
      );

      const index = (y * size + x) * 4;

      const red = THREE.MathUtils.lerp(
        12,
        125,
        nebula * 0.55 + centralLight * 0.35
      );

      const green = THREE.MathUtils.lerp(
        28,
        205,
        nebula * 0.48 + centralLight * 0.45
      );

      const blue = THREE.MathUtils.lerp(
        90,
        255,
        0.45 + nebula * 0.35 + centralLight * 0.2
      );

      data[index] = red;
      data[index + 1] = green;
      data[index + 2] = blue;

      data[index + 3] = Math.round(
        outerFade *
        (0.35 + nebula * 0.45 + centralLight * 0.2) *
        255
      );
    }
  }

  const texture = new THREE.DataTexture(
    data,
    size,
    size,
    THREE.RGBAFormat
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;

  return texture;
}

function createGlowTexture() {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const center = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - center) / center;
      const dy = (y - center) / center;

      const radius = Math.sqrt(dx * dx + dy * dy);
      const alpha = Math.exp(-radius * radius * 8);

      const index = (y * size + x) * 4;

      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
      data[index + 3] = Math.round(alpha * 255);
    }
  }

  const texture = new THREE.DataTexture(
    data,
    size,
    size,
    THREE.RGBAFormat
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  return texture;
}

/* =========================================
   CENTRAL PORTAL DESTINATION
========================================= */

function WormholeDestination() {
  const geometry = useMemo(
    () => createExitParticleGeometry(),
    []
  );

  const portalTexture = useMemo(
    () => createPortalTexture(),
    []
  );

  const glowTexture = useMemo(
    () => createGlowTexture(),
    []
  );

  const portalGlow = useRef<THREE.Sprite>(null);
  const outerGlow = useRef<THREE.Sprite>(null);
  const innerGlow = useRef<THREE.Sprite>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    const pulse =
      0.94 + Math.sin(time * 1.05) * 0.06;

    if (portalGlow.current) {
      const portalPulse =
        1 + Math.sin(time * 0.7) * 0.045;

      portalGlow.current.scale.set(
        5.2 * portalPulse,
        5.2 * portalPulse,
        1
      );

      const material = portalGlow.current.material as THREE.SpriteMaterial;

      material.opacity =
        0.18 + Math.sin(time * 0.8) * 0.04;
    }

    if (outerGlow.current) {
      outerGlow.current.scale.set(
        3.3 * pulse,
        3.3 * pulse,
        1
      );
    }

    if (innerGlow.current) {
      innerGlow.current.scale.set(
        1.15 * pulse,
        1.15 * pulse,
        1
      );
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      portalTexture.dispose();
      glowTexture.dispose();
    };
  }, [geometry, portalTexture, glowTexture]);

  return (
    <group>
      {/* Distant universe visible through the exit */}
      <sprite
        ref={portalGlow}
        position={[0, 0, EXIT_Z - 0.45]}
        scale={[5.2, 5.2, 1]}
        renderOrder={2}
      >
        <spriteMaterial
          map={portalTexture}
          transparent
          opacity={0.20}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      {/* Soft blue outer atmosphere */}
      <sprite
        ref={outerGlow}
        position={[0, 0, EXIT_Z - 0.2]}
        scale={[3.3, 3.3, 1]}
        renderOrder={3}
      >
        <spriteMaterial
          map={glowTexture}
          color="#4b9fff"
          transparent
          opacity={0.30}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      {/* Bright central portal opening */}
      <sprite
        ref={innerGlow}
        position={[0, 0, EXIT_Z - 0.1]}
        scale={[1.15, 1.15, 1]}
        renderOrder={4}
      >
        <spriteMaterial
          map={glowTexture}
          color="#d8ecff"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      {/* Destination particle cluster */}
      <points
        geometry={geometry}
        renderOrder={5}
      >
        <pointsMaterial
          color="#d4e9ff"
          size={0.047}
          sizeAttenuation
          transparent
          opacity={0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  );
}

/* =========================================
   EXIT PARTICLE GEOMETRY
========================================= */

function createExitParticleGeometry() {
  const count = 720;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const randomRadius = Math.sqrt(
      -2 * Math.log(Math.max(Math.random(), 0.0001))
    );

    const angle = Math.random() * Math.PI * 2;

    const x = Math.cos(angle) * randomRadius * 0.2;
    const y = Math.sin(angle) * randomRadius * 0.2;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] =
      EXIT_Z - 0.5 + (Math.random() - 0.5) * 1.2;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  return geometry;
}

/* =========================================
   LIGHTING
========================================= */
/* =========================================
   INTERACTIVE DEPARTMENT STATIONS
========================================= */

type DepartmentStationsProps = {
  onSelectDepartment: (id: string) => void;
  activeDepartmentId: SkillDepartment["id"] | null;
};

function DepartmentStation({
  department,
  index,
  onSelect,
  active,
}: {
  department: SkillDepartment;
  index: number;
  onSelect: (id: string) => void;
  active: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const color = useMemo(
    () => new THREE.Color(department.color),
    [department.color],
  );

  const x = department.side === "left" ? -0.88 : 0.88;
  const y = index % 2 === 0 ? 0.38 : -0.38;

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetScale = active ? 1.08 : 1;
      const nextScale = THREE.MathUtils.damp(
        groupRef.current.scale.x,
        targetScale,
        6,
        delta,
      );

      groupRef.current.scale.setScalar(nextScale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (active ? 0.3 : 0.16);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.22;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(time * 2 + index) * 0.055;

      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[x, y, department.z]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(department.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Soft atmospheric halo */}
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />

        <meshBasicMaterial
          color={color}
          transparent
          opacity={active ? 0.12 : 0.055}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Main orbital ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.36, 0.018, 12, 64]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 2.8 : 1.2}
          metalness={0.4}
          roughness={0.28}
          toneMapped={false}
        />
      </mesh>

      {/* Secondary tilted orbital ring */}
      <mesh
        ref={innerRingRef}
        rotation={[0.85, 0.35, 0]}
      >
        <torusGeometry args={[0.255, 0.009, 8, 48]} />

        <meshBasicMaterial
          color={color}
          transparent
          opacity={active ? 0.85 : 0.48}
          toneMapped={false}
        />
      </mesh>

      {/* Central energy core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.095, 24, 24]} />

        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={active ? 3.5 : 2}
          metalness={0.25}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>

      {/* Three small orbital markers */}
      {[0, 1, 2].map((marker) => {
        const angle = (marker / 3) * Math.PI * 2;

        return (
          <mesh
            key={marker}
            position={[
              Math.cos(angle) * 0.48,
              Math.sin(angle) * 0.48,
              0,
            ]}
          >
            <sphereGeometry args={[0.023, 12, 12]} />

            <meshBasicMaterial
              color={color}
              transparent
              opacity={active ? 1 : 0.65}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function DepartmentStations({
  onSelectDepartment,
  activeDepartmentId,
}: DepartmentStationsProps) {
  return (
    <group>
      {skillDepartments.map((department, index) => (
        <DepartmentStation
          key={department.id}
          department={department}
          index={index}
          onSelect={onSelectDepartment}
          active={activeDepartmentId === department.id}
        />
      ))}
    </group>
  );
}

function WormholeLighting() {
  return (
    <>
      <pointLight
        position={[0, 0, 1]}
        color="#6abaff"
        intensity={12}
        distance={15}
        decay={2}
      />

      <pointLight
        position={[0, 0, -13]}
        color="#7767d9"
        intensity={6}
        distance={18}
        decay={2}
      />

      <pointLight
        position={[0, 0, -33]}
        color="#5aadef"
        intensity={4}
        distance={18}
        decay={2}
      />
    </>
  );
}

/* =========================================
   CAMERA JOURNEY
========================================= */


function WormholeCameraJourney() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.getElementById("wormhole-story");

    if (!story) return;

    type CameraStop = {
      position: [number, number, number];
      target: [number, number, number];
    };

    // Initial cinematic approach.
    const openingStops: CameraStop[] = [
      {
        position: [0, 0, 12],
        target: [0, 0, -0.5],
      },
      {
        position: [0, 0, 3.5],
        target: [0, 0, -7],
      },
      {
        position: [0, 0, -1.5],
        target: [0, 0, -10],
      },
    ];

    // Camera stops in front of each department station.
    const departmentStops: CameraStop[] = skillDepartments.map(
      (department, index) => {
        const stationX =
          department.side === "left" ? -0.88 : 0.88;

        const stationY = index % 2 === 0 ? 0.38 : -0.38;

        return {
          position: [
            stationX * 0.35,
            stationY * 0.35,
            department.z + 3.5,
          ],
          target: [
            stationX,
            stationY,
            department.z,
          ],
        };
      },
    );

    // Final destination beyond the department journey.
    const destinationStop: CameraStop = {
      position: [0, 0, EXIT_Z + 4],
      target: [0, 0, EXIT_Z - 8],
    };

    const stops: CameraStop[] = [
      ...openingStops,
      ...departmentStops,
      destinationStop,
    ];

    const initialStop = stops[0];

    camera.position.set(
      initialStop.position[0],
      initialStop.position[1],
      initialStop.position[2],
    );

    const lookTarget = new THREE.Vector3(
      initialStop.target[0],
      initialStop.target[1],
      initialStop.target[2],
    );

    camera.lookAt(lookTarget);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      });

      const segmentDuration = 1;

      stops.slice(1).forEach((stop, index) => {
        const position = index * segmentDuration;

        timeline.to(
          camera.position,
          {
            x: stop.position[0],
            y: stop.position[1],
            z: stop.position[2],
            duration: segmentDuration,
            ease: "none",
          },
          position,
        );

        timeline.to(
          lookTarget,
          {
            x: stop.target[0],
            y: stop.target[1],
            z: stop.target[2],
            duration: segmentDuration,
            ease: "none",
          },
          position,
        );
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  return null;
}


/* =========================================
   COMPLETE WORMHOLE WORLD
========================================= */

type WormholeWorldProps = {
  onSelectDepartment: (id: string) => void;
  activeDepartmentId: SkillDepartment["id"] | null;
};

function WormholeWorld({
  onSelectDepartment,
  activeDepartmentId,
}: WormholeWorldProps) {
  return (
    <>
      <WormholeThroat />
      <WormholeDestination />
      <WormholeParticles />

      <DepartmentStations
        onSelectDepartment={onSelectDepartment}
        activeDepartmentId={activeDepartmentId}
      />

      <WormholeLighting />
      <WormholeCameraJourney />
    </>
  );
}

/* =========================================
   CANVAS
========================================= */

type WormholeSceneProps = {
  onSelectDepartment: (id: string) => void;
  activeDepartmentId: SkillDepartment["id"] | null;
};

export default function WormholeScene({
  onSelectDepartment,
  activeDepartmentId,
}: WormholeSceneProps) {
  return (
    <div className="wormhole-canvas">
      <Canvas
        camera={{
          position: [0, 0, 12],
          fov: 42,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 1.6]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <WormholeWorld
            onSelectDepartment={onSelectDepartment}
            activeDepartmentId={activeDepartmentId}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
