// ============================================
// BEYOND THE EVENT HORIZON
// Black Hole Shader System
// ============================================

// --------------------------------------------
// EVENT HORIZON
// --------------------------------------------

export const eventHorizonVertexShader = `
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;

  void main() {
    vec4 viewPosition =
      modelViewMatrix * vec4(position, 1.0);

    vViewPosition = -viewPosition.xyz;

    vViewNormal = normalize(
      normalMatrix * normal
    );

    gl_Position =
      projectionMatrix * viewPosition;
  }
`;

export const eventHorizonFragmentShader = `
  uniform float uTime;
  uniform float uPower;
  uniform float uLensIntensity;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vViewNormal);
    vec3 viewDirection = normalize(vViewPosition);

    float fresnel = 1.0 - max(
      dot(normal, viewDirection),
      0.0
    );

    float rim = pow(fresnel, 3.2);

    float pulse =
      0.92 + 0.08 * sin(uTime * 0.8);

    vec3 rimColor = mix(
      vec3(1.0, 0.19, 0.045),
      vec3(1.0, 0.72, 0.43),
      smoothstep(0.35, 0.95, rim)
    );

    vec3 color =
      rimColor *
      rim *
      0.20 *
      uPower *
      pulse *
      uLensIntensity;

    // The center remains completely dark.
    gl_FragColor = vec4(color, 1.0);
  }
`;


// --------------------------------------------
// ACCRETION DISK
// --------------------------------------------

export const accretionDiskVertexShader = `
  uniform float uTime;

  varying vec2 vUv;
  varying float vRadius;
  varying float vAngle;

  void main() {
    vec3 displaced = position;

    float radius = length(position.xy);

    float angle = atan(
      position.y,
      position.x
    );

    float radialWave =
      sin(angle * 5.0 - uTime * 1.4 + radius * 2.5)
      * 0.025;

    float turbulentWave =
      sin(angle * 11.0 + uTime * 0.9 + radius * 5.0)
      * 0.012;

    // Subtle 3D deformation.
    displaced.z += radialWave + turbulentWave;

    vUv = uv;
    vRadius = radius;
    vAngle = angle;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(displaced, 1.0);
  }
`;

export const accretionDiskFragmentShader = `
  uniform float uTime;
  uniform float uPower;
  uniform float uInnerRadius;
  uniform float uOuterRadius;

  varying vec2 vUv;
  varying float vRadius;
  varying float vAngle;

  float hash21(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7)))
      * 43758.5453123
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(
      mix(a, b, f.x),
      mix(c, d, f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 4; i++) {
      value += noise(p) * amplitude;
      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    float radial = clamp(
      (vRadius - uInnerRadius) /
      (uOuterRadius - uInnerRadius),
      0.0,
      1.0
    );

    // Flowing turbulent matter.
    vec2 flowCoordinates = vec2(
      vAngle * 3.5 - uTime * 0.85,
      radial * 24.0 - uTime * 0.22
    );

    float turbulence = fbm(flowCoordinates);

    float filament = smoothstep(
      0.39,
      0.78,
      turbulence
    );

    // Natural thermal color gradient.
    vec3 innerColor = vec3(
      1.0, 0.94, 0.78
    );

    vec3 middleColor = vec3(
      1.0, 0.38, 0.075
    );

    vec3 outerColor = vec3(
      0.43, 0.045, 0.012
    );

    vec3 color = mix(
      innerColor,
      middleColor,
      smoothstep(0.0, 0.40, radial)
    );

    color = mix(
      color,
      outerColor,
      smoothstep(0.42, 1.0, radial)
    );

    // Orbital brightness variation.
    float dopplerEffect =
      0.78 + 0.22 * cos(vAngle - 0.55);

    float brightness =
      (0.72 + turbulence * 0.72)
      * dopplerEffect
      * uPower;

    color *= brightness;

    // Hot material filaments.
    color +=
      vec3(0.22, 0.075, 0.018)
      * filament;

    // Fade the inner and outer boundaries.
    float radialFade =
      smoothstep(0.0, 0.055, radial) *
      (1.0 - smoothstep(0.84, 1.0, radial));

    float alpha =
      radialFade *
      (0.52 + turbulence * 0.38);

    gl_FragColor = vec4(
      color,
      alpha
    );
  }
`;


// --------------------------------------------
// PHOTON RING
// --------------------------------------------

export const photonRingVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const photonRingFragmentShader = `
  uniform float uTime;
  uniform float uPower;

  varying vec2 vUv;

  void main() {
    float pulse =
      0.88 +
      0.12 * sin(uTime * 1.8 + vUv.x * 6.2831);

    vec3 warmColor = vec3(
      1.0, 0.78, 0.52
    );

    vec3 hotColor = vec3(
      1.0, 0.36, 0.10
    );

    vec3 color = mix(
      warmColor,
      hotColor,
      0.5 + 0.5 * sin(vUv.x * 12.56)
    );

    gl_FragColor = vec4(
      color * pulse * uPower,
      0.24
    );
  }
`;


// --------------------------------------------
// GRAVITATIONAL STAR DISTORTION
// --------------------------------------------

export const lensedStarVertexShader = `
  uniform float uTime;
  uniform float uLensIntensity;

  varying float vLensEffect;
  varying float vBrightness;

  void main() {
    vec3 distortedPosition = position;

    float radius = length(position.xy);

    vec2 direction = normalize(
      position.xy + vec2(0.0001)
    );

    float lensAmount =
      uLensIntensity *
      0.18 /
      (radius * 0.28 + 0.6);

    // Approximate distortion of background star positions.
    distortedPosition.xy +=
      direction * lensAmount;

    vLensEffect = smoothstep(
      2.0,
      35.0,
      radius
    );

    vBrightness =
      0.82 +
      0.18 * sin(uTime * 1.3 + radius);

    vec4 viewPosition =
      modelViewMatrix *
      vec4(distortedPosition, 1.0);

    gl_PointSize =
      1.5 +
      1.2 * (1.0 - smoothstep(
        10.0,
        80.0,
        length(position)
      ));

    gl_Position =
      projectionMatrix * viewPosition;
  }
`;

export const lensedStarFragmentShader = `
  varying float vLensEffect;
  varying float vBrightness;

  void main() {
    vec2 point = gl_PointCoord - 0.5;

    float distanceFromCenter = length(point);

    float pointShape =
      1.0 - smoothstep(
        0.12,
        0.48,
        distanceFromCenter
      );

    float alpha =
      pointShape *
      vLensEffect *
      vBrightness;

    gl_FragColor = vec4(
      vec3(vBrightness),
      alpha
    );
  }
`;


export const lensedDiskVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const lensedDiskFragmentShader = `
  uniform float uTime;
  uniform float uPower;

  varying vec2 vUv;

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

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(
      mix(a, b, f.x),
      mix(c, d, f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 4; i++) {
      value += noise(p) * amplitude;
      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    float hotCore =
      1.0 - abs(vUv.y - 0.5) * 2.0;

    float turbulence = fbm(vec2(
      vUv.x * 19.0 - uTime * 0.32,
      vUv.y * 5.0 + uTime * 0.12
    ));

    float edgeFade =
      smoothstep(0.0, 0.13, vUv.y) *
      (1.0 - smoothstep(0.87, 1.0, vUv.y));

    float endFade =
      smoothstep(0.0, 0.07, vUv.x) *
      (1.0 - smoothstep(0.93, 1.0, vUv.x));

    vec3 color = mix(
      vec3(0.55, 0.035, 0.008),
      vec3(1.0, 0.26, 0.045),
      smoothstep(0.12, 0.72, hotCore)
    );

    color = mix(
      color,
      vec3(1.0, 0.84, 0.62),
      smoothstep(0.72, 0.98, hotCore)
    );

    color *= 0.62 + turbulence * 0.72;

    color +=
      vec3(0.15, 0.045, 0.01) *
      smoothstep(0.48, 0.8, turbulence);

    float alpha =
      edgeFade *
      endFade *
      (0.42 + hotCore * 0.38 + turbulence * 0.20) *
      uPower;

    gl_FragColor = vec4(color, alpha);
  }
`;
