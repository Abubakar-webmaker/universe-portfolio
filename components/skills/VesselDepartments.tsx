
"use client";

import { Text } from "@react-three/drei";
import * as THREE from "three";

import { skillDepartments } from "./SkillShowcase";

function CorridorLights() {
  return (
    <group>
      {[-1.35, 1.35].map((x) => (
        <group key={x}>
          <mesh position={[x, 2.27, -11]}>
            <boxGeometry args={[0.07, 0.035, 36]} />
            <meshBasicMaterial
              color="#6bcfff"
              toneMapped={false}
            />
          </mesh>

          <mesh position={[x, -2.34, -11]}>
            <boxGeometry args={[0.045, 0.025, 36]} />
            <meshBasicMaterial
              color="#438fc8"
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 2.28, -11]}>
        <boxGeometry args={[0.06, 0.03, 36]} />
        <meshBasicMaterial
          color="#d9f4ff"
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CorridorFrames() {
  const framePositions = [
    5,
    0,
    -5,
    -10,
    -15,
    -20,
    -25,
    -30,
  ];

  return (
    <group>
      {framePositions.map((z) => (
        <group key={z} position={[0, 0, z]}>
          {[-3.38, 3.38].map((x) => (
            <mesh
              key={x}
              position={[x, 0, 0]}
            >
              <boxGeometry args={[0.16, 4.65, 0.16]} />

              <meshStandardMaterial
                color="#8191a5"
                metalness={0.85}
                roughness={0.3}
              />
            </mesh>
          ))}

          <mesh position={[0, 2.3, 0]}>
            <boxGeometry args={[6.85, 0.16, 0.16]} />

            <meshStandardMaterial
              color="#9eacbd"
              metalness={0.85}
              roughness={0.28}
            />
          </mesh>

          <mesh position={[0, -2.3, 0]}>
            <boxGeometry args={[6.85, 0.13, 0.16]} />

            <meshStandardMaterial
              color="#586a7e"
              metalness={0.8}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DockingTunnel() {
  return (
    <group position={[0, 0, 0.5]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry
          args={[0.69, 0.69, 9.6, 48, 1, true]}
        />

        <meshStandardMaterial
          color="#65788e"
          metalness={0.88}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {[4.9, 3.5, -3.8].map((z) => (
        <group key={z} position={[0, 0, z - 0.5]}>
          <mesh>
            <torusGeometry args={[0.68, 0.045, 12, 48]} />

            <meshStandardMaterial
              color="#9cb3c8"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>

          <mesh>
            <torusGeometry args={[0.59, 0.018, 10, 48]} />

            <meshBasicMaterial
              color="#69caff"
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DepartmentStation({
  department,
}: {
  department: (typeof skillDepartments)[number];
}) {
  const side = department.side === "left" ? -1 : 1;
  const accent = department.color;

  return (
    <group
      position={[side * 3.35, 0, department.z]}
    >
      {/* Department access frame */}
      <mesh>
        <boxGeometry args={[0.16, 2.4, 2.45]} />

        <meshStandardMaterial
          color="#162537"
          metalness={0.75}
          roughness={0.32}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Main holographic display */}
      <mesh
        position={[-side * 0.105, 0.05, 0]}
        rotation={[0, -side * Math.PI / 2, 0]}
      >
        <planeGeometry args={[1.75, 1.45]} />

        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.19}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Frame light strips */}
      {[-0.95, 0.95].map((z) => (
        <mesh
          key={z}
          position={[-side * 0.12, 0, z]}
        >
          <boxGeometry args={[0.06, 2.1, 0.045]} />

          <meshBasicMaterial
            color={accent}
            toneMapped={false}
          />
        </mesh>
      ))}

      <mesh position={[-side * 0.12, 1.05, 0]}>
        <boxGeometry args={[0.06, 0.045, 1.95]} />

        <meshBasicMaterial
          color={accent}
          toneMapped={false}
        />
      </mesh>

      {/* Small department identification */}
      <Text
        position={[
          -side * 0.16,
          0.65,
          -0.58,
        ]}
        rotation={[
          0,
          -side * Math.PI / 2,
          0,
        ]}
        fontSize={0.145}
        color={accent}
        anchorX="center"
        anchorY="middle"
        maxWidth={1.55}
        textAlign="center"
      >
        {department.name}
      </Text>

      <Text
        position={[
          -side * 0.16,
          -0.05,
          -0.58,
        ]}
        rotation={[
          0,
          -side * Math.PI / 2,
          0,
        ]}
        fontSize={0.09}
        color="#d4e7f5"
        anchorX="center"
        anchorY="middle"
      >
        {`NODE ${department.number}`}
      </Text>

      <pointLight
        position={[-side * 0.65, 0.2, 0]}
        color={accent}
        intensity={3}
        distance={5}
        decay={2}
      />
    </group>
  );
}

export default function VesselDepartments() {
  return (
    <group>
      {/* Wide command corridor beyond the docking tunnel */}
      <mesh position={[0, -2.5, -11]}>
        <boxGeometry args={[7.2, 0.22, 40]} />

        <meshStandardMaterial
          color="#111c2b"
          metalness={0.7}
          roughness={0.38}
        />
      </mesh>

      <mesh position={[0, 2.5, -11]}>
        <boxGeometry args={[7.2, 0.22, 40]} />

        <meshStandardMaterial
          color="#172537"
          metalness={0.8}
          roughness={0.34}
        />
      </mesh>

      {[-3.6, 3.6].map((x) => (
        <mesh
          key={x}
          position={[x, 0, -11]}
        >
          <boxGeometry args={[0.22, 5, 40]} />

          <meshStandardMaterial
            color="#243348"
            metalness={0.72}
            roughness={0.35}
          />
        </mesh>
      ))}

      {/* Corridor floor center strip */}
      <mesh position={[0, -2.375, -11]}>
        <boxGeometry args={[1.0, 0.035, 38]} />

        <meshBasicMaterial
          color="#274d70"
          toneMapped={false}
        />
      </mesh>

      <DockingTunnel />
      <CorridorFrames />
      <CorridorLights />

      {skillDepartments.map((department) => (
        <DepartmentStation
          key={department.id}
          department={department}
        />
      ))}

      <ambientLight intensity={0.45} />

      <pointLight
        position={[0, 1.8, -7]}
        color="#65bfff"
        intensity={12}
        distance={12}
      />

      <pointLight
        position={[0, 1.8, -19]}
        color="#7b9fff"
        intensity={12}
        distance={16}
      />
    </group>
  );
}
