
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

const planets = [
  { name: "Mercury", color: "#a9a9a9", radius: 3.5, size: 0.28, speed: 0.8 },
  { name: "Venus", color: "#e6ad72", radius: 5, size: 0.48, speed: 0.55 },
  { name: "Earth", color: "#328cff", radius: 7, size: 0.52, speed: 0.4 },
  { name: "Mars", color: "#e66b45", radius: 9, size: 0.4, speed: 0.32 },
  { name: "Jupiter", color: "#d8ae83", radius: 12, size: 1.05, speed: 0.2 },
  { name: "Saturn", color: "#d8c18c", radius: 15, size: 0.85, speed: 0.15 },
  { name: "Uranus", color: "#83d8df", radius: 18, size: 0.65, speed: 0.11 },
  { name: "Neptune", color: "#426de8", radius: 21, size: 0.63, speed: 0.08 }
];

function Orbit({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 180]} />
      <meshBasicMaterial color="#52708d" transparent opacity={0.3} />
    </mesh>
  );
}

function Planet({ planet, selectedPlanet, onSelect }) {
  const orbitRef = useRef();
  const planetRef = useRef();

  useFrame((state, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * planet.speed * 0.12;
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.3;
    }
  });

  const isSelected = selectedPlanet === planet.name;

  return (
    <group ref={orbitRef}>
      <mesh
        ref={planetRef}
        position={[planet.radius, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(planet.name);
        }}
      >
        <sphereGeometry args={[planet.size, 48, 48]} />
        <meshStandardMaterial
          color={planet.color}
          roughness={0.85}
          metalness={0.12}
          emissive={isSelected ? planet.color : "#000000"}
          emissiveIntensity={isSelected ? 0.35 : 0}
        />
      </mesh>

      {planet.name === "Saturn" && (
        <mesh
          position={[planet.radius, 0, 0]}
          rotation={[Math.PI / 2.4, 0, 0]}
        >
          <torusGeometry args={[1.25, 0.16, 3, 80]} />
          <meshStandardMaterial
            color="#c9ad79"
            transparent
            opacity={0.8}
          />
        </mesh>
      )}

      {isSelected && (
        <mesh position={[planet.radius, 0, 0]}>
          <sphereGeometry args={[planet.size * 1.35, 32, 32]} />
          <meshBasicMaterial
            color="#69eaff"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      )}
    </group>
  );
}

function SolarSystem({ selectedPlanet, onSelect }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[0, 0, 0]} intensity={140} distance={70} />
      <Stars radius={100} depth={60} count={5000} factor={4} fade />

      {/* Sun */}
      <mesh
        onClick={() => onSelect("Sun")}
      >
        <sphereGeometry args={[1.65, 64, 64]} />
        <meshBasicMaterial color="#ffb347" />
      </mesh>

      <mesh>
        <sphereGeometry args={[2.05, 48, 48]} />
        <meshBasicMaterial
          color="#ff8a2a"
          transparent
          opacity={0.08}
        />
      </mesh>

      {planets.map((planet) => (
        <React.Fragment key={planet.name}>
          <Orbit radius={planet.radius} />
          <Planet
            planet={planet}
            selectedPlanet={selectedPlanet}
            onSelect={onSelect}
          />
        </React.Fragment>
      ))}
    </>
  );
}

export default function GalaxyScene({ selectedPlanet, onSelect }) {
  return (
    <Canvas
      camera={{ position: [0, 24, 34], fov: 48 }}
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#050914"]} />

      <SolarSystem
        selectedPlanet={selectedPlanet}
        onSelect={onSelect}
      />

      <OrbitControls
        enablePan
        enableZoom
        minDistance={8}
        maxDistance={65}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
