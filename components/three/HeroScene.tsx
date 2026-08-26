"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import type { Group, Mesh, Points } from "three";
import * as THREE from "three";

const CORAL = "#cc785c";
const CORAL_DEEP = "#a9583e";
const AMBER = "#e8a55a";
const TEAL = "#5db8a6";
const INK = "#141413";
const CREAM = "#faf9f5";

/* ------------------------------- particles -------------------------------- */

/** Deterministic PRNG so `useMemo` stays pure (React 19 purity rule). */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles() {
  const ref = useRef<Points>(null);

  const positions = useMemo(() => {
    const rand = mulberry32(42);
    const count = 380;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.7 + rand() * 2.6;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={AMBER}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* -------------------------------- clay orbs ------------------------------- */

function Orb({
  position,
  color,
  scale = 1,
  distort = 0.22,
  speed = 1.6,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  distort?: number;
  speed?: number;
}) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.6}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 48, 48]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.35}
          metalness={0.02}
          distort={distort}
          speed={speed}
        />
      </mesh>
    </Float>
  );
}

/* ---------------------------------- ring ---------------------------------- */

function Ring({
  radius,
  color,
  opacity = 0.5,
  tilt = [Math.PI / 2.4, 0.4, 0],
  speed = 0.25,
}: {
  radius: number;
  color: string;
  opacity?: number;
  tilt?: [number, number, number];
  speed?: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
    ref.current.rotation.x += delta * speed * 0.3;
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.012, 12, 128]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

/* ---------------------------------- eyes ---------------------------------- */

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

    if (group.current) {
      const { x, y } = state.pointer;
      const tx = y * 0.35;
      const ty = x * 0.5;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.08;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.08;
    }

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
      <mesh position={[0.08, 0.14, 0.28]} scale={0.32}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color={CREAM} />
      </mesh>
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

/* -------------------------------- mascot ---------------------------------- */

function Mascot() {
  const root = useRef<Group>(null);
  const body = useRef<Mesh>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const material = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // whole mascot leans gently toward the pointer
    if (root.current) {
      const { x, y } = state.pointer;
      root.current.rotation.y += (x * 0.35 - root.current.rotation.y) * 0.04;
      root.current.rotation.x += (-y * 0.18 - root.current.rotation.x) * 0.04;
    }

    // squash & stretch
    if (body.current) {
      const s = 1 + Math.sin(t * 1.6) * 0.035;
      body.current.scale.set(2.2 * (2 - s) * 0.5, 2.2 * s * 0.5, 2.2);
    }
    if (material.current) {
      const target = hovered ? 0.45 : 0.15;
      material.current.emissiveIntensity += (target - material.current.emissiveIntensity) * 0.08;
    }
  });

  return (
    <group ref={root}>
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
        <mesh position={[0, -0.42, 1.95]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.42, 0.07, 16, 48, Math.PI * 0.8]} />
          <meshStandardMaterial color={INK} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

/* --------------------------------- canvas -------------------------------- */

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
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

        <Particles />
        <Mascot />
        <Orb position={[-3.6, 1.6, -1.6]} color={AMBER} scale={0.42} distort={0.35} speed={2.2} />
        <Orb position={[3.7, -1.5, -1.2]} color={TEAL} scale={0.5} distort={0.3} speed={1.7} />
        <Orb position={[3.2, 1.8, -2.2]} color={INK} scale={0.3} distort={0.25} speed={2.6} />
        <Orb position={[-3.4, -1.7, -1.8]} color={CORAL} scale={0.36} distort={0.32} speed={1.9} />

        <Ring radius={3.1} color={CORAL_DEEP} opacity={0.5} />
        <Ring radius={3.6} color={AMBER} opacity={0.35} tilt={[Math.PI / 1.7, -0.6, 0.4]} speed={-0.18} />

        <Sparkles count={60} scale={7} size={2} speed={0.4} color={AMBER} opacity={0.5} />
        <ContactShadows
          position={[0, -2.6, 0]}
          opacity={0.35}
          scale={12}
          blur={2.8}
          far={3.5}
          resolution={512}
          color="#655949"
        />
      </Suspense>
    </Canvas>
  );
}
