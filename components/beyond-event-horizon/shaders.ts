/**
 * GLSL Shaders for Black Hole Visualization
 */

// ==================== EVENT HORIZON ====================

export const eventHorizonVertexShader = `
  varying vec3 vPosition;
  varying float vDepth;

  void main() {
    vPosition = position;
    vDepth = gl_Position.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const eventHorizonFragmentShader = `
  varying vec3 vPosition;
  varying float vDepth;

  void main() {
    // Deep black with subtle horizon glow
    float distFromCenter = length(vPosition.xy);
    float glow = smoothstep(1.1, 0.95, distFromCenter) * 0.15;
    
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    gl_FragColor.rgb += glow * vec3(0.1, 0.05, 0.0);
  }
`;

// ==================== ACCRETION DISK ====================

export const accretionDiskVertexShader = `
  uniform float uTime;
  uniform float uRotation;
  
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vHeight;
  varying vec3 vNormal;

  void main() {
    vPosition = position;
    vUv = uv;
    vHeight = position.z;
    vNormal = normalize(normalMatrix * normal);

    vec3 rotatedPos = position;
    // Apply rotation
    float angle = uRotation + length(position.xy) * 2.0;
    float c = cos(angle);
    float s = sin(angle);
    rotatedPos.xy = vec2(
      position.x * c - position.y * s,
      position.x * s + position.y * c
    );

    gl_Position = projectionMatrix * modelViewMatrix * vec4(rotatedPos, 1.0);
  }
`;

export const accretionDiskFragmentShader = `
  uniform float uTime;
  uniform float uPower;
  
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vHeight;
  varying vec3 vNormal;

  // Simplex-like noise function
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    float r = length(vPosition.xy);
    float diskDistance = (r - 1.5) / 2.5;
    
    // Normalize from inner to outer radius
    float normalizedR = clamp(diskDistance, 0.0, 1.0);
    
    // Create bands of color
    float band = mod(normalizedR * 8.0 + uTime * 0.3, 1.0);
    band = smoothstep(0.3, 0.7, band);
    
    // Add turbulence
    float turb = noise(vUv * 5.0 + uTime * 0.1) * 0.3;
    band += turb;
    
    // Color gradient: orange -> amber -> white -> blue-white
    vec3 color = vec3(0.0);
    if (normalizedR < 0.33) {
      // Inner orange region
      color = mix(vec3(1.0, 0.27, 0.0), vec3(1.0, 0.65, 0.0), normalizedR * 3.0);
    } else if (normalizedR < 0.66) {
      // Middle amber region
      color = mix(vec3(1.0, 0.65, 0.0), vec3(1.0, 1.0, 0.0), (normalizedR - 0.33) * 3.0);
    } else {
      // Outer white-blue region
      color = mix(vec3(1.0, 1.0, 0.0), vec3(0.88, 0.94, 1.0), (normalizedR - 0.66) * 3.0);
    }
    
    // Add height variation for depth
    float heightEffect = smoothstep(-0.15, 0.15, vHeight) * 0.5 + 0.5;
    color *= heightEffect;
    
    // Brightness modulation
    float brightness = band * uPower + 0.4;
    
    gl_FragColor = vec4(color * brightness, 1.0);
  }
`;

// ==================== GRAVITATIONAL LENSING ====================

export const lensedStarVertexShader = `
  uniform float uTime;
  uniform float uLensIntensity;
  
  varying vec3 vPosition;
  varying float vLensEffect;

  void main() {
    vPosition = position;
    
    // Calculate distance from origin
    float distFromCenter = length(position.xy);
    float angle = atan(position.y, position.x);
    
    // Apply gravitational lensing distortion
    float lensAmount = uLensIntensity / (distFromCenter * distFromCenter + 0.1);
    vec2 offset = normalize(position.xy) * lensAmount * 0.5;
    
    vec3 lensedPos = position + vec3(offset, 0.0);
    vLensEffect = smoothstep(0.0, 2.0, distFromCenter);
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(lensedPos, 1.0);
  }
`;

export const lensedStarFragmentShader = `
  varying vec3 vPosition;
  varying float vLensEffect;

  void main() {
    float brightness = 0.8 + 0.2 * sin(length(vPosition) * 20.0);
    gl_FragColor = vec4(
      vec3(brightness),
      brightness * vLensEffect
    );
  }
`;

// ==================== PHOTON RING ====================

export const photonRingVertexShader = `
  uniform float uTime;
  uniform float uPower;
  
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vDistance;

  void main() {
    vPosition = position;
    vUv = uv;
    vDistance = length(position.xy);
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const photonRingFragmentShader = `
  uniform float uTime;
  uniform float uPower;
  
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vDistance;

  void main() {
    float ring = smoothstep(1.35, 1.25, vDistance) * smoothstep(1.25, 1.35, vDistance - 0.08);
    
    // Pulsing effect
    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    ring *= (pulse * 0.5 + 0.5);
    
    vec3 color = vec3(1.0, 1.0, 0.8) * uPower;
    
    gl_FragColor = vec4(color, ring);
  }
`;
