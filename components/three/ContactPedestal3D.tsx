"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

function ContactScene({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const charRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const charTexture = useTexture("/images/chandani-hero-3d.png");

  useMemo(() => {
    charTexture.colorSpace = THREE.SRGBColorSpace;
  }, [charTexture]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    if (groupRef.current) {
      groupRef.current.rotation.y = pointer.x * 0.14 + Math.sin(t * 0.45) * 0.05;
      groupRef.current.position.y = THREE.MathUtils.lerp(-1.45, -1.25, p);
    }
    if (charRef.current) {
      charRef.current.position.y = 1.94 + Math.sin(t * 1.4) * 0.025;
      const scale = THREE.MathUtils.lerp(0.9, 0.98, p);
      charRef.current.scale.set(scale, scale, 1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.95, 0]}>
      {/* Cream Circular Pedestal Disc */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.82, 1.88, 0.28, 64]} />
        <meshStandardMaterial color="#fbf9f4" roughness={0.4} metalness={0.04} />
      </mesh>

      {/* Dark Under-Bevel Shadow Rim */}
      <mesh position={[0, -0.17, 0]}>
        <cylinderGeometry args={[1.86, 1.9, 0.08, 64]} />
        <meshStandardMaterial color="#d8d2c3" roughness={0.55} />
      </mesh>

      {/* Signature Cobalt Blue Torus Outline Rim */}
      <mesh ref={ringRef} position={[0, 0.145, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.82, 0.045, 16, 72]} />
        <meshStandardMaterial
          color="#1d2bff"
          emissive="#1d2bff"
          emissiveIntensity={0.35}
          roughness={0.25}
        />
      </mesh>

      {/* Subtle Floating Orbiting Accents */}
      <mesh position={[-1.95, 1.35, -0.3]} rotation={[0.4, 0.5, 0.2]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color="#ff5a1f" roughness={0.3} />
      </mesh>
      <mesh position={[1.85, 2.45, -0.4]} rotation={[0.5, 0.2, 0.4]}>
        <torusGeometry args={[0.16, 0.06, 14, 28]} />
        <meshStandardMaterial color="#1d2bff" roughness={0.3} />
      </mesh>

      {/* Chandani Character Standing on Circular Pedestal */}
      <mesh ref={charRef} position={[0, 1.98, 0.05]}>
        <planeGeometry args={[2.7, 3.62]} />
        <meshStandardMaterial
          map={charTexture}
          transparent
          alphaTest={0.06}
          roughness={0.65}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function ContactPedestal3D({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.15, 8.6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.45} color="#fffdf8" />
      <directionalLight position={[5, 8, 7]} intensity={1.35} color="#fffaf0" />
      <directionalLight position={[-5, 2, 4]} intensity={0.5} color="#1d2bff" />
      <ContactScene scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
