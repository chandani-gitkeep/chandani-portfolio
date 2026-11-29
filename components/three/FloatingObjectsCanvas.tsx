"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface FloatingSpec {
  id: string;
  shape: "torus" | "cube" | "octa" | "capsule";
  color: string;
  position: [number, number, number];
  scale: number;
  speed: number;
  parallax: number;
  rotSpeed: [number, number, number];
}

const ITEMS: FloatingSpec[] = [
  { id: "c-torus-1", shape: "torus", color: "#1d2bff", position: [-6.6, -2.5, -1.6], scale: 0.46, speed: 0.8, parallax: 3.6, rotSpeed: [0.35, 0.55, 0.2] },
  { id: "w-cube-1", shape: "cube", color: "#fbf9f4", position: [-2.8, -3.4, -1.4], scale: 0.44, speed: 0.65, parallax: 2.8, rotSpeed: [0.3, 0.4, 0.15] },
  { id: "w-octa-1", shape: "octa", color: "#e9e4d8", position: [-0.2, -1.4, -1.8], scale: 0.25, speed: 1.0, parallax: 4.1, rotSpeed: [0.5, 0.35, 0.4] },
  { id: "o-torus-2", shape: "torus", color: "#ff5a1f", position: [-5.8, 3.1, -2.0], scale: 0.36, speed: 0.7, parallax: 5.2, rotSpeed: [0.4, 0.2, 0.35] },
  { id: "c-cap-1", shape: "capsule", color: "#1d2bff", position: [0.8, 3.3, -1.8], scale: 0.3, speed: 0.9, parallax: 6.1, rotSpeed: [0.25, 0.5, 0.3] },
  { id: "o-cube-2", shape: "cube", color: "#ff5a1f", position: [6.2, -2.9, -1.8], scale: 0.38, speed: 0.75, parallax: 5.5, rotSpeed: [0.45, 0.3, 0.2] },
  { id: "c-octa-2", shape: "octa", color: "#1d2bff", position: [-6.4, 1.1, -1.6], scale: 0.36, speed: 0.6, parallax: 6.8, rotSpeed: [0.35, 0.45, 0.15] },
  { id: "o-cap-2", shape: "capsule", color: "#ff5a1f", position: [5.9, 2.5, -1.8], scale: 0.32, speed: 0.85, parallax: 4.7, rotSpeed: [0.3, 0.25, 0.45] },
  { id: "w-torus-3", shape: "torus", color: "#fbf9f4", position: [2.6, -3.5, -2.0], scale: 0.4, speed: 0.6, parallax: 4.9, rotSpeed: [0.2, 0.4, 0.3] },
  { id: "c-cube-3", shape: "cube", color: "#1d2bff", position: [-0.9, 3.7, -2.4], scale: 0.34, speed: 0.7, parallax: 7.4, rotSpeed: [0.3, 0.5, 0.2] },
  { id: "o-octa-3", shape: "octa", color: "#ff5a1f", position: [6.6, 0.4, -1.8], scale: 0.32, speed: 0.95, parallax: 6.2, rotSpeed: [0.4, 0.3, 0.5] },
  { id: "w-cap-3", shape: "capsule", color: "#fbf9f4", position: [-3.9, -0.8, -2.2], scale: 0.28, speed: 0.8, parallax: 5.8, rotSpeed: [0.2, 0.35, 0.4] },
];

function FloatingMesh({
  spec,
  reducedMotion,
}: {
  spec: FloatingSpec;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const scrollProg = window.scrollY / maxScroll;

    // Gentle parallax wrap around viewport height
    const offsetY = ((scrollProg * spec.parallax) % 8.5) - (spec.parallax > 4 ? 1.5 : 0);
    const wrappedY =
      ((spec.position[1] + offsetY + 4.8) % 9.6) - 4.8;

    if (reducedMotion) {
      ref.current.position.set(spec.position[0], spec.position[1], spec.position[2]);
      return;
    }

    ref.current.position.set(
      spec.position[0] + Math.sin(t * 0.4 * spec.speed + spec.position[0]) * 0.14,
      wrappedY + Math.cos(t * 0.55 * spec.speed + spec.position[1]) * 0.14,
      spec.position[2]
    );
    ref.current.rotation.x = t * spec.rotSpeed[0] + scrollProg * 3.2;
    ref.current.rotation.y = t * spec.rotSpeed[1] + scrollProg * 4.5;
    ref.current.rotation.z = t * spec.rotSpeed[2];
  });

  return (
    <group ref={ref} scale={spec.scale}>
      {spec.shape === "torus" && (
        <mesh>
          <torusGeometry args={[0.72, 0.28, 20, 42]} />
          <meshStandardMaterial color={spec.color} roughness={0.35} metalness={0.08} />
        </mesh>
      )}
      {spec.shape === "cube" && (
        <RoundedBox args={[1, 1, 1]} radius={0.18} smoothness={4}>
          <meshStandardMaterial color={spec.color} roughness={0.38} metalness={0.06} />
        </RoundedBox>
      )}
      {spec.shape === "octa" && (
        <mesh>
          <octahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial color={spec.color} roughness={0.3} metalness={0.12} />
        </mesh>
      )}
      {spec.shape === "capsule" && (
        <mesh>
          <capsuleGeometry args={[0.32, 0.85, 10, 20]} />
          <meshStandardMaterial color={spec.color} roughness={0.35} metalness={0.06} />
        </mesh>
      )}
    </group>
  );
}

function AmbientParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(42 * 3);
    for (let i = 0; i < 42; i++) {
      // Deterministic pseudo-random spread for zero hydration flicker
      const seed = (i + 1) * 9301 + 49297;
      arr[i * 3] = (((seed % 233) / 233) - 0.5) * 16;
      arr[i * 3 + 1] = ((((seed * 7) % 233) / 233) - 0.5) * 10;
      arr[i * 3 + 2] = -2.5 - ((i % 5) * 0.4);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#1d2bff" transparent opacity={0.32} sizeAttenuation />
    </points>
  );
}

export default function FloatingObjectsCanvas() {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden lg:block"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 12.5], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} color="#fffdf8" />
        <directionalLight position={[6, 8, 9]} intensity={1.55} color="#fffaf0" />
        <directionalLight position={[-6, -3, 5]} intensity={0.65} color="#1d2bff" />

        {ITEMS.map((spec) => (
          <FloatingMesh key={spec.id} spec={spec} reducedMotion={reducedMotion} />
        ))}
        <AmbientParticles reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
