"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories } from "@/data/skills";
import { getKeycapTexture, getSlabLabelTexture } from "./canvasLabel";

interface HeroAboutPlinthProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const HERO_KEYCAPS: { label: string; pos: [number, number, number]; w: number }[] = [
  { label: "Java", pos: [-0.95, 0.21, -0.58], w: 0.92 },
  { label: "Spring Boot", pos: [0.05, 0.21, -0.58], w: 0.92 },
  { label: "Python", pos: [1.05, 0.21, -0.58], w: 0.92 },
  { label: "JavaScript", pos: [-0.55, 0.21, 0.45], w: 1.15 },
  { label: "MySQL", pos: [0.75, 0.21, 0.45], w: 1.15 },
];

function CharacterAndPlinth({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const stackRef = useRef<THREE.Group>(null);
  const charRef = useRef<THREE.Mesh>(null);
  const charTexture = useTexture("/images/chandani-hero-3d.png");

  useMemo(() => {
    charTexture.colorSpace = THREE.SRGBColorSpace;
  }, [charTexture]);

  const slabs = useMemo(() => {
    return skillCategories.slice(0, 6).map((cat, idx) => ({
      id: cat.id,
      y: -idx * 0.44,
      frontTex: getSlabLabelTexture(cat.slabLabel, false),
    }));
  }, []);

  const keycapMeshes = useMemo(() => {
    return HERO_KEYCAPS.map((k) => ({
      ...k,
      tex: getKeycapTexture(k.label, false),
    }));
  }, []);

  useFrame(({ clock, camera, pointer }) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const t = clock.getElapsedTime();

    // Generous camera frustum so neither Chandani's head nor plinth corners clip
    const targetCamY = THREE.MathUtils.lerp(1.25, 0.75, p);
    const targetCamZ = THREE.MathUtils.lerp(8.8, 10.6, p);
    const targetCamX = THREE.MathUtils.lerp(0.05, 0.08, p) + pointer.x * 0.14;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY + pointer.y * 0.08, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.08);
    camera.lookAt(0, THREE.MathUtils.lerp(1.05, 0.55, p), 0);

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(-0.34, -0.48, p) + pointer.x * 0.05;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(0.14, 0.21, p);
      rootRef.current.position.y = THREE.MathUtils.lerp(-0.92, -0.08, p);
    }

    if (charRef.current) {
      charRef.current.position.y = 1.98 + Math.sin(t * 1.6) * 0.02;
      const charScale = THREE.MathUtils.lerp(1, 0.94, p);
      charRef.current.scale.set(charScale, charScale, 1);
      charRef.current.rotation.y = -THREE.MathUtils.lerp(-0.34, -0.5, p) * 0.85;
    }

    if (stackRef.current) {
      stackRef.current.children.forEach((child, idx) => {
        if (idx === 0) return;
        const emerge = THREE.MathUtils.clamp((p - idx * 0.05) * 1.6, 0, 1);
        child.position.y = -idx * 0.42 * THREE.MathUtils.lerp(0.35, 1, emerge);
      });
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.42, 0]}>
      {/* Stacked 3D Plinth Slabs */}
      <group ref={stackRef}>
        {slabs.map((slab, idx) => (
          <group key={slab.id} position={[0, slab.y, 0]}>
            {/* Dark Structural Rim */}
            <RoundedBox args={[3.36, 0.14, 2.38]} radius={0.05} smoothness={3} position={[0, -0.14, 0]}>
              <meshStandardMaterial color="#1a1917" roughness={0.6} />
            </RoundedBox>
            {/* Cream Matte Slab */}
            <RoundedBox args={[3.4, 0.26, 2.42]} radius={0.07} smoothness={4}>
              <meshStandardMaterial color="#fbf9f4" roughness={0.42} metalness={0.04} />
            </RoundedBox>
            {/* Front Slab Label */}
            <mesh position={[0, 0.01, 1.215]}>
              <planeGeometry args={[3.05, 0.2]} />
              <meshBasicMaterial map={slab.frontTex} />
            </mesh>

            {/* Keycap Tiles on L0 Top Surface */}
            {idx === 0 &&
              keycapMeshes.map((cap) => (
                <group key={cap.label} position={cap.pos}>
                  <RoundedBox args={[cap.w, 0.14, 0.72]} radius={0.05} smoothness={3}>
                    <meshStandardMaterial color="#f2eee5" roughness={0.35} />
                  </RoundedBox>
                  <mesh position={[0, 0.073, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[cap.w * 0.9, 0.64]} />
                    <meshBasicMaterial map={cap.tex} />
                  </mesh>
                </group>
              ))}
          </group>
        ))}
      </group>

      {/* Chandani 3D Character Standing Directly on L0 */}
      <mesh ref={charRef} position={[0.25, 2.02, -0.05]}>
        <planeGeometry args={[2.75, 3.68]} />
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

export default function HeroAboutPlinth3D({ scrollProgressRef }: HeroAboutPlinthProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0.05, 1.25, 8.8], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.4} color="#fffdf8" />
      <directionalLight position={[5, 8, 7]} intensity={1.35} color="#fffaf0" />
      <directionalLight position={[-5, 2, 4]} intensity={0.45} color="#1d2bff" />
      <CharacterAndPlinth scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
