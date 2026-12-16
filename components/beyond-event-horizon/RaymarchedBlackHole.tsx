
"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;

  varying vec2 vUv;

  const float HORIZON = 1.0;
  const float PHOTON_SPHERE = 1.5;
  const float DISK_INNER = 1.52;
  const float DISK_OUTER = 4.25;

  const vec3 DISK_NORMAL = vec3(0.0, 0.949, 0.315);

  float hash21(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7))) *
      43758.5453123
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float smoothFbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 3; i++) {
      value += noise(p) * amplitude;
      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  // Background stars are sampled using the FINAL bent ray.
  // This makes their apparent positions respond to lensing.
  vec3 sampleStars(vec3 direction) {
    vec2 sky = vec2(
      atan(direction.x, -direction.z) * 0.15915494 + 0.5,
      asin(clamp(direction.y, -1.0, 1.0)) * 0.31830989 + 0.5
    );

    vec2 grid = sky * vec2(420.0, 210.0);
    vec2 cell = floor(grid);
    vec2 local = fract(grid);

    float seed = hash21(cell);

    vec2 starPosition = vec2(
      hash21(cell + vec2(13.1, 7.7)),
      hash21(cell + vec2(41.7, 19.3))
    );

    float distanceToStar = length(local - starPosition);

    float starShape =
      1.0 - smoothstep(0.003, 0.019, distanceToStar);

    float starExists = step(0.993, seed);

    float twinkle =
      0.82 + 0.18 * sin(uTime * 1.3 + seed * 90.0);

    float star = starShape * starExists * twinkle;

    float nebula = smoothFbm(sky * vec2(65.0, 32.0));

    vec3 color = vec3(0.0015, 0.002, 0.005);

    color += vec3(0.85, 0.90, 1.0) * star;

    return color;
  }

  // Smooth thermal plasma with relativistic Doppler shifting.
  vec3 diskEmission(vec3 hitPosition, vec3 cameraPosition) {
    vec3 diskU = vec3(1.0, 0.0, 0.0);
    vec3 diskV = normalize(cross(DISK_NORMAL, diskU));

    vec3 projected = hitPosition -
      DISK_NORMAL * dot(hitPosition, DISK_NORMAL);

    float radius = length(projected);

    vec3 radialDirection = normalize(projected);

    float angle = atan(
      dot(projected, diskV),
      dot(projected, diskU)
    );

    float radial = clamp(
      (radius - DISK_INNER) /
      (DISK_OUTER - DISK_INNER),
      0.0,
      1.0
    );

    // Smooth flowing plasma: no harsh flame-like filaments.
    float orbitalFlow =
      angle * 2.0 -
      uTime * (0.65 + 1.8 / (radius * radius));

    float turbulence = smoothFbm(vec2(
      orbitalFlow * 1.35,
      radial * 9.0 - uTime * 0.10
    ));

    float density =
      0.92 + 0.12 * (turbulence - 0.5);

    vec3 whiteHot = vec3(1.0, 0.96, 0.84);
    vec3 golden = vec3(1.0, 0.61, 0.24);
    vec3 orange = vec3(0.96, 0.22, 0.035);
    vec3 deepRed = vec3(0.25, 0.018, 0.006);

    vec3 thermal = mix(
      whiteHot,
      golden,
      smoothstep(0.0, 0.24, radial)
    );

    thermal = mix(
      thermal,
      orange,
      smoothstep(0.25, 0.68, radial)
    );

    thermal = mix(
      thermal,
      deepRed,
      smoothstep(0.65, 1.0, radial)
    );

    // Orbital velocity and observer direction.
    vec3 orbitalDirection = normalize(
      cross(DISK_NORMAL, radialDirection)
    );

    vec3 towardObserver = normalize(
      cameraPosition - hitPosition
    );

    float beta = clamp(
      0.55 * sqrt(1.25 / max(radius - 0.65, 0.5)),
      0.12,
      0.68
    );

    float gamma = inversesqrt(
      max(0.04, 1.0 - beta * beta)
    );

    float velocityProjection = dot(
      orbitalDirection,
      towardObserver
    );

    float doppler = 1.0 / (
      gamma * (1.0 - beta * velocityProjection)
    );

    // Approximate gravitational redshift outside the horizon.
    float gravitationalShift = sqrt(
      max(0.12, 1.0 - 1.0 / radius)
    );

    float totalShift = doppler * gravitationalShift;

    float relativisticBrightness = pow(
      clamp(totalShift, 0.45, 1.75),
      2.4
    );

    // Approaching material shifts toward blue-white.
    float blueShift = smoothstep(1.04, 1.45, totalShift);

    // Receding material shifts toward deeper red.
    float redShift = 1.0 - smoothstep(0.48, 0.96, totalShift);

    thermal = mix(
      thermal,
      vec3(0.55, 0.76, 1.0),
      blueShift * 0.45
    );

    thermal = mix(
      thermal,
      vec3(0.85, 0.095, 0.025),
      redShift * 0.24
    );

    // Subtle density variation and inner thermal glow.
    float innerGlow = exp(-pow(radial * 6.0, 2.0));

    float brightness =
      density *
      relativisticBrightness *
      (0.88 + innerGlow * 0.20);

    return thermal * brightness * 1.45;
  }

  void main() {
    float aspect =
      uResolution.x / max(uResolution.y, 1.0);

    vec2 screen = vUv * 2.0 - 1.0;
    screen.x *= aspect;

    // Camera position and perspective basis.
    vec3 cameraPosition = vec3(0.0, 1.45, 10.0);

    vec3 forward = normalize(-cameraPosition);
    vec3 right = vec3(1.0, 0.0, 0.0);
    vec3 up = normalize(cross(right, forward));

    vec3 rayDirection = normalize(
      forward +
      right * screen.x +
      up * screen.y
    );

    vec3 position = cameraPosition;

    vec3 accumulatedDisk = vec3(0.0);
    float transmittance = 1.0;

    float minimumRadius = 100.0;

    bool captured = false;

    float previousPlane = dot(position, DISK_NORMAL);

    // Approximate curved light paths around the black hole.
    for (int i = 0; i < 520; i++) {
      float radius = length(position);

      minimumRadius = min(minimumRadius, radius);

      if (radius < HORIZON * 1.005) {
        captured = true;
        break;
      }

      if (radius > 48.0) {
        break;
      }

      float stepLength = mix(
        0.018,
        0.070,
        smoothstep(1.8, 12.0, radius)
      );

      vec3 previousPosition = position;

      // Midpoint integration for smoother curved light paths.
      vec3 midpointPosition =
        position + rayDirection * (stepLength * 0.5);

      vec3 midpointToCenter = -midpointPosition;

      float midpointRadius = length(midpointPosition);

      vec3 midpointPerpendicular =
        midpointToCenter -
        rayDirection * dot(midpointToCenter, rayDirection);

      float midpointGravity = 2.45 / max(
        midpointRadius * midpointRadius * midpointRadius,
        0.055
      );

      // Predict ray direction at the midpoint.
      vec3 midpointDirection = normalize(
        rayDirection +
        midpointPerpendicular *
        midpointGravity *
        (stepLength * 0.5)
      );

      // Correct using the midpoint direction.
      midpointPerpendicular =
        midpointToCenter -
        midpointDirection * dot(
          midpointToCenter,
          midpointDirection
        );

      vec3 nextDirection = normalize(
        rayDirection +
        midpointPerpendicular *
        midpointGravity *
        stepLength
      );

      // Advance position using midpoint direction.
      position += midpointDirection * stepLength;

      rayDirection = nextDirection;

      vec3 raySegment = position - previousPosition;

      float segmentLengthSquared = max(
        dot(raySegment, raySegment),
        0.000001
      );

      float closestT = clamp(
        dot(-previousPosition, raySegment) /
        segmentLengthSquared,
        0.0,
        1.0
      );

      vec3 closestPoint =
        previousPosition + raySegment * closestT;

      minimumRadius = min(
        minimumRadius,
        length(closestPoint)
      );

      float currentPlane = dot(position, DISK_NORMAL);

      bool crossedDiskPlane =
        (previousPlane > 0.0 && currentPlane <= 0.0) ||
        (previousPlane < 0.0 && currentPlane >= 0.0);

      if (crossedDiskPlane) {
        float interpolation = clamp(
          previousPlane /
          (previousPlane - currentPlane),
          0.0,
          1.0
        );

        vec3 hitPosition = mix(
          previousPosition,
          position,
          interpolation
        );

        vec3 projected = hitPosition -
          DISK_NORMAL * dot(hitPosition, DISK_NORMAL);

        float diskRadius = length(projected);

        if (
          diskRadius >= DISK_INNER &&
          diskRadius <= DISK_OUTER
        ) {
          vec3 emission = diskEmission(
            hitPosition,
            cameraPosition
          );

          float innerFade = smoothstep(
            DISK_INNER,
            DISK_INNER + 0.12,
            diskRadius
          );

          float outerFade = 1.0 - smoothstep(
            DISK_OUTER - 0.35,
            DISK_OUTER,
            diskRadius
          );

          float opacity = clamp(
            0.42 * innerFade * outerFade,
            0.0,
            0.52
          );

          // Continue tracing after emission. This allows
          // multiple disk crossings and secondary images.
          accumulatedDisk +=
            emission * transmittance * opacity;

          transmittance *= 1.0 - opacity;
        }
      }

      previousPlane = currentPlane;

      if (transmittance < 0.025) {
        break;
      }
    }

    vec3 skyColor = vec3(0.0);

    if (!captured && transmittance > 0.01) {
      skyColor = sampleStars(rayDirection);
    }

    vec3 color =
      accumulatedDisk +
      skyColor * transmittance;

    // Narrow, sharp photon ring with a much softer outer halo.
    float photonCore = exp(
      -pow((minimumRadius - PHOTON_SPHERE) / 0.012, 2.0)
    );

    float photonHalo = exp(
      -pow((minimumRadius - PHOTON_SPHERE) / 0.055, 2.0)
    );

    color +=
      vec3(1.0, 0.94, 0.82) *
      photonCore * 1.65;

    color +=
      vec3(1.0, 0.42, 0.15) *
      photonHalo * 0.16;

    // Very subtle gravitational glow.
    float halo = exp(
      -pow((minimumRadius - 1.75) / 0.36, 2.0)
    );

    color += vec3(0.10, 0.025, 0.008) * halo;

    // Preserve the black event-horizon shadow.
    if (captured && accumulatedDisk.r + accumulatedDisk.g + accumulatedDisk.b < 0.01) {
      color = vec3(0.0002, 0.0002, 0.0003);
    }

    // Gentle cinematic tone compression.
    color = vec3(1.0) - exp(-color * 1.65);

    gl_FragColor = vec4(color, 1.0);

    #include <colorspace_fragment>
  }
`;

interface RaymarchedBlackHoleProps {
  onReady?: () => void;
}

export function RaymarchedBlackHole({
  onReady,
}: RaymarchedBlackHoleProps) {
  const { size } = useThree();

  const aspect = size.width / Math.max(size.height, 1);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: {
          value: new THREE.Vector2(1, 1),
        },
      },
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
  }, []);

  useEffect(() => {
    material.uniforms.uResolution.value.set(
      size.width,
      size.height
    );
  }, [material, size.width, size.height]);

  useEffect(() => {
    onReady?.();

    return () => {
      material.dispose();
    };
  }, [material, onReady]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();

    material.uniforms.uResolution.value.set(
      size.width,
      size.height
    );
  });

  return (
    <mesh
      position={[0, 0, -1]}
      scale={[aspect, 1, 1]}
      frustumCulled={false}
    >
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
