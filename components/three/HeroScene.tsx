"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import type { Group, Mesh } from "three";
import * as THREE from "three";

const CORAL = "#cc785c";
const CORAL_DEEP = "#a9583e";
const AMBER = "#e8a55a";
const INK = "#141413";
const CREAM = "#faf9f5";

/* --------------------------------- eyes ---------------------------------- */

function Eye({
  position,
  side,
}: {
  position: [number, number, number];
  side: 1 | -1;
}) {
  const group = useRef<Group>(null);
  const blink = useRef(0);
  const started = useRef(false);
  const blinkDuration = useRef(0.14);
  const blinkSignal = useRef(0);
  const scale = useRef(1);

  useFrame((state, delta) => {
    if (!started.current) {
      started.current = true;
      if (blink.current === 0) blink.current = 1 + Math.random() * 3.5;
    }

    // eyeball tracks the pointer
    if (group.current) {
      const { x, y } = state.pointer;
      const tx = y * 0.35;
      const ty = x * 0.5;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.08;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.08;
    }

    // periodic blink
    blink.current -= delta;
    if (blink.current <= 0) {
      blinkSignal.current = 1;
      blink.current = 2.6 + Math.random() * 3.5;
    }
    if (blinkSignal.current > 0) {
      blinkSignal.current -= delta / blinkDuration.current;
      scale.current = Math.abs(
        Math.sin(Math.min(1, Math.max(0, blinkSignal.current)) * Math.PI),
      );
    } else {
      scale.current += (1 - scale.current) * 0.25;
    }
    if (group.current) {
      group.current.scale.y = THREE.MathUtils.lerp(
        group.current.scale.y,
        Math.max(0.06, scale.current),
        0.35,
      );
    }
  });

  return (
    <group ref={group} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshStandardMaterial color={INK} roughness={0.15} metalness={0.1} />
      </mesh>
      {/* highlight */}
      <mesh position={[0.08, 0.14, 0.28]} scale={0.32}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color={CREAM} />
      </mesh>
      {/* blush */}
      <mesh position={[0.4 * side, -0.34, -0.1]} scale={0.5}>
        <sphereGeometry args={[0.4, 24, 24]} />
        <meshStandardMaterial
          color={AMBER}
          roughness={0.6}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------- mascot --------------------------------- */

function Mascot() {
  const body = useRef<Mesh>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const material = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    // gentle squash & stretch
    if (body.current) {
      const t = state.clock.elapsedTime;
      const s = 1 + Math.sin(t * 1.6) * 0.035;
      body.current.scale.set(2.2 * (2 - s) * 0.5, 2.2 * s * 0.5, 2.2);
    }
    if (material.current) {
      const target = hovered ? 0.45 : 0.15;
      material.current.emissiveIntensity +=
        (target - material.current.emissiveIntensity) * 0.08;
    }
  });

  return (
    <group>
      {/* soft clay ground shadow */}
      <mesh position={[0, -2.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.4, 48]} />
        <meshBasicMaterial color={CORAL_DEEP} transparent opacity={0.12} />
      </mesh>

      <Float speed={2} rotationIntensity={0.35} floatIntensity={1.1}>
        <mesh
          ref={body}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          scale={2.2}
        >
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            ref={material}
            color={CORAL}
            roughness={0.32}
            metalness={0.02}
            emissive={CORAL_DEEP}
            emissiveIntensity={0.15}
            distort={hovered ? 0.42 : 0.28}
            speed={2}
          />
        </mesh>
        <Eye position={[-0.55, 0.35, 1.68]} side={-1} />
        <Eye position={[0.55, 0.35, 1.68]} side={1} />
        {/* smile */}
        <mesh position={[0, -0.42, 1.95]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.42, 0.07, 16, 48, Math.PI * 0.8]} />
          <meshStandardMaterial color={INK} roughness={0.3} />
        </mesh>
      </Float>

      {/* orbiting ring */}
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.4}>
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[3.1, 0.012, 12, 128]} />
          <meshBasicMaterial color={CORAL_DEEP} transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, -0.6, 0.4]}>
          <torusGeometry args={[3.6, 0.008, 12, 128]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.45} />
        </mesh>
      </Float>

      <Sparkles
        count={60}
        scale={7}
        size={2}
        speed={0.4}
        color={AMBER}
        opacity={0.5}
      />
    </group>
  );
}

/* --------------------------------- canvas -------------------------------- */

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} color="#fff7ee" />
        <pointLight position={[-6, -3, -2]} intensity={2} color={AMBER} />
        <pointLight position={[5, -2, 3]} intensity={1.4} color={CORAL_DEEP} />
        <Mascot />
      </Suspense>
    </Canvas>
  );
}
