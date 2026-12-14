"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useCallback, useState } from "react";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import PlanetOrbit from "./PlanetOrbit";
import StarField from "./StarField";
import { cameraTargets } from "./SolarSystemJourney";

export interface PlanetData {
  id: string;
  name: string;
  size: number;
  distance: number;
  speed: number;
  color: THREE.ColorRepresentation;
  texturePath?: string;
  tilt: number;
  hasRings?: boolean;
}

/**
 * REAL SOLAR SYSTEM DATA
 * Accurate planetary data based on NASA measurements
 * 
 * Diameter ratios: Relative to actual planet sizes
 * Distances: Scaled logarithmically for visual balance (AU converted to scene units)
 * Speed: Based on real orbital periods (adjusted for smooth animation)
 * Colors: Scientifically accurate based on real planetary composition
 * Tilt: Real axial tilt in radians
 */
export const planetsData: PlanetData[] = [
  {
    id: "mercury",
    name: "Mercury",
    // Real diameter: 4,879 km (38.3% of Earth)
    size: 3.8,
    // Real distance: 0.39 AU (57.9M km) - scaled logarithmically
    distance: 70,
    // Real orbital period: 88 Earth days
    speed: 0.036,
    // Real color: Grayish-brown rocky surface
    color: "#8c7853",
    // Real axial tilt: 0.034 radians
    tilt: 0.034,
  },
  {
    id: "venus",
    name: "Venus",
    // Real diameter: 12,104 km (95.0% of Earth)
    size: 9.5,
    // Real distance: 0.72 AU (108.2M km) - scaled logarithmically
    distance: 115,
    // Real orbital period: 225 Earth days
    speed: 0.016,
    // Real color: Yellowish due to sulfuric acid clouds
    color: "#ffc649",
    // Real axial tilt: 3.084 radians (177°)
    tilt: 3.084,
  },
  {
    id: "earth",
    name: "Earth",
    // Real diameter: 12,742 km (100% reference)
    size: 10,
    // Real distance: 1.00 AU (149.6M km) - 1 AU = reference
    distance: 160,
    // Real orbital period: 365 Earth days (reference)
    speed: 0.01,
    // Real color: Blue oceans, green/brown continents, white clouds
    color: "#4a90e2",
    // Real axial tilt: 0.409 radians (23.44°)
    tilt: 0.409,
  },
  {
    id: "mars",
    name: "Mars",
    // Real diameter: 6,779 km (53.3% of Earth)
    size: 5.3,
    // Real distance: 1.52 AU (227.9M km)
    distance: 220,
    // Real orbital period: 687 Earth days
    speed: 0.0053,
    // Real color: Rusty iron oxide (rust)
    color: "#e27b58",
    // Real axial tilt: 0.439 radians (25.19°)
    tilt: 0.439,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    // Real diameter: 139,820 km (1097% of Earth) - Gas giant
    size: 25,
    // Real distance: 5.20 AU (777.9M km)
    distance: 340,
    // Real orbital period: 12 Earth years (4333 days)
    speed: 0.00084,
    // Real color: Cream/orange bands from ammonia clouds
    color: "#c88b3a",
    // Real axial tilt: 0.051 radians (3°)
    tilt: 0.051,
  },
  {
    id: "saturn",
    name: "Saturn",
    // Real diameter: 116,460 km (914% of Earth) - Gas giant
    size: 21,
    // Real distance: 9.54 AU (1427M km)
    distance: 440,
    // Real orbital period: 29 Earth years (10759 days)
    speed: 0.00034,
    // Real color: Pale yellow from ammonia crystals
    color: "#fad5a5",
    // Real axial tilt: 0.467 radians (26.73°)
    tilt: 0.467,
    // Real: Saturn has the most prominent ring system
    hasRings: true,
  },
  {
    id: "uranus",
    name: "Uranus",
    // Real diameter: 50,724 km (398% of Earth) - Ice giant
    size: 15,
    // Real distance: 19.19 AU (2871M km)
    distance: 540,
    // Real orbital period: 84 Earth years (30687 days)
    speed: 0.000118,
    // Real color: Cyan/blue-green from methane atmosphere
    color: "#69caff",
    // Real axial tilt: 1.707 radians (97.77° - nearly on its side!)
    tilt: 1.707,
  },
  {
    id: "neptune",
    name: "Neptune",
    // Real diameter: 49,244 km (386% of Earth) - Ice giant
    size: 14,
    // Real distance: 30.07 AU (4497M km) - Farthest planet
    distance: 620,
    // Real orbital period: 165 Earth years (60190 days)
    speed: 0.000061,
    // Real color: Deep blue from methane atmosphere
    color: "#4166f5",
    // Real axial tilt: 0.495 radians (28.3°)
    tilt: 0.495,
  },
];

interface PlanetRef {
  group: THREE.Group;
  orbitAngle: number;
}

export interface SolarSystemHandle {
  selectPlanet: (planetId: string) => void;
  deselectPlanet: () => void;
  cameraToOverview: () => void;
}

interface SolarSystemProps {
  onPlanetSelect?: (planetId: string) => void;
  onCameraRequest?: (target: string) => void;
  onProjectSelect?: (projectId: string) => void;
  onProjectDeselect?: () => void;
  selectedProject?: string | null;
}

export default function SolarSystem({
  onPlanetSelect,
  onCameraRequest,
  onProjectSelect,
  onProjectDeselect,
  selectedProject,
}: SolarSystemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planetsRef = useRef<Map<string, PlanetRef>>(new Map());
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const { camera } = useThree();

  // Initialize planet references
  const registerPlanetRef = useCallback(
    (id: string, ref: THREE.Group, orbitAngle: number) => {
      planetsRef.current.set(id, { group: ref, orbitAngle });
    },
    []
  );

  // Handle planet selection with camera animation
  const selectPlanet = useCallback(
    (planetId: string) => {
      setSelectedPlanet(planetId);
      onPlanetSelect?.(planetId);
      
      // Request camera animation to this planet
      if (cameraTargets[planetId]) {
        onCameraRequest?.(planetId);
      }
    },
    [onPlanetSelect, onCameraRequest]
  );

  const deselectPlanet = useCallback(() => {
    setSelectedPlanet(null);
    // Return to overview
    onCameraRequest?.("overview");
  }, [onCameraRequest]);

  // Animation loop for orbital mechanics
  useFrame(() => {
    if (groupRef.current) {
      // Slight rotation of entire solar system for visual interest
      groupRef.current.rotation.z += 0.0001;
    }

    // Update planet orbital positions
    planetsRef.current.forEach((planetData, planetId) => {
      const planet = planetsRef.current.get(planetId);
      if (planet) {
        const data = planetsData.find((p) => p.id === planetId);
        if (data) {
          planet.orbitAngle += data.speed;
          planet.group.position.x = Math.cos(planet.orbitAngle) * data.distance;
          planet.group.position.z = Math.sin(planet.orbitAngle) * data.distance;
        }
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Sun at center */}
      <Sun />

      {/* Orbital paths and planets */}
      {planetsData.map((planet) => (
        <group key={planet.id}>
          {/* Orbit line */}
          <PlanetOrbit distance={planet.distance} />

          {/* Planet */}
          <Planet
            data={planet}
            onRegisterRef={(ref) => registerPlanetRef(planet.id, ref, 0)}
            isSelected={selectedPlanet === planet.id}
            onSelect={() => selectPlanet(planet.id)}
            onDeselect={() => deselectPlanet()}
            onProjectSelect={onProjectSelect}
            onProjectDeselect={onProjectDeselect}
            selectedProject={selectedProject}
          />
        </group>
      ))}

      {/* Star field background */}
      <StarField />
    </group>
  );
}
