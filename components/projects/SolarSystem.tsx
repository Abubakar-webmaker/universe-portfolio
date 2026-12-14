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

export const planetsData: PlanetData[] = [
  {
    id: "mercury",
    name: "Mercury",
    size: 3.8,
    distance: 60,
    speed: 0.04,
    color: "#8c7853",
    tilt: 0.034,
  },
  {
    id: "venus",
    name: "Venus",
    size: 9.5,
    distance: 110,
    speed: 0.015,
    color: "#ffc649",
    tilt: 3.084,
  },
  {
    id: "earth",
    name: "Earth",
    size: 10,
    distance: 160,
    speed: 0.01,
    color: "#4a90e2",
    tilt: 0.409,
  },
  {
    id: "mars",
    name: "Mars",
    size: 5.3,
    distance: 210,
    speed: 0.008,
    color: "#e27b58",
    tilt: 0.439,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    size: 25,
    distance: 310,
    speed: 0.002,
    color: "#c88b3a",
    tilt: 0.051,
  },
  {
    id: "saturn",
    name: "Saturn",
    size: 21,
    distance: 400,
    speed: 0.0009,
    color: "#fad5a5",
    tilt: 0.467,
    hasRings: true,
  },
  {
    id: "uranus",
    name: "Uranus",
    size: 15,
    distance: 480,
    speed: 0.0004,
    color: "#69caff",
    tilt: 1.707,
  },
  {
    id: "neptune",
    name: "Neptune",
    size: 14,
    distance: 550,
    speed: 0.0001,
    color: "#4166f5",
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
