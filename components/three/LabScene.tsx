"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

const CORAL = "#cc785c";
const CORAL_DEEP = "#a9583e";
const AMBER = "#e8a55a";
const TEAL = "#5db8a6";
const INK = "#141413";
const CREAM = "#faf9f5";

/* -------------------------------- shapes ---------------------------------- */

function Shapes() {
  const root = useRef<Group>(null);
  const ring = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!root.current) return;

    // mouse tilt
    const { x, y } = state.pointer;
    root.current.rotation.y += (x * 0.45 - root.current.rotation.y) * 0.05;
    root.current.rotation.x += (y * 0.28 - root.current.rotation.x) * 0.05;

    // scroll drives a slow spin
    const scroll = typeof window !== "undefined" ? window.scrollY : 0;
    root.current.rotation.z = scroll * 0.0004;

    if (ring.current) {
      ring.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group ref={root} position={[0, 0.15, 0]}>
      {/* hero shape — clay torus knot */}
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.32, 220, 32]} />
          <meshStandardMaterial
            color={CORAL}
            roughness={0.3}
            metalness={0.05}
            emissive={CORAL_DEEP}
            emissiveIntensity={0.12}
          />
        </mesh>
      </Float>

      {/* satellites */}
      <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.8}>
        <mesh position={[-2.5, 1.3, -1]} scale={0.66}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={AMBER} roughness={0.35} flatShading />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1.5}>
        <mesh position={[2.6, -1.2, -0.6]} scale={0.7}>
          <capsuleGeometry args={[0.5, 0.9, 8, 24]} />
          <meshStandardMaterial color={TEAL} roughness={0.32} />
        </mesh>
      </Float>
      <Float speed={2.6} rotationIntensity={0.9} floatIntensity={1.9}>
        <mesh position={[2.3, 1.5, -1.7]} scale={0.5}>
          <torusGeometry args={[0.9, 0.34, 24, 64]} />
          <meshStandardMaterial color={INK} roughness={0.2} metalness={0.1} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.4}>
        <mesh position={[-2.4, -1.5, -1.4]} scale={0.42}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial color={CREAM} roughness={0.3} />
        </mesh>
      </Float>

      {/* orbit ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[2.9, 0.012, 12, 128]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.4} />
      </mesh>

      <Sparkles count={80} scale={8} size={2.4} speed={0.5} color={AMBER} opacity={0.55} />
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.4}
        scale={12}
        blur={2.6}
        far={3}
        resolution={512}
        color="#655949"
      />
    </group>
  );
}

/* --------------------------------- canvas -------------------------------- */

export default function LabScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 4]} intensity={1.3} color="#fff7ee" />
        <pointLight position={[-5, -2, -3]} intensity={2} color={CORAL_DEEP} />
        <pointLight position={[4, 3, 2]} intensity={1.2} color={TEAL} />
        <Shapes />
      </Suspense>
    </Canvas>
  );
}
