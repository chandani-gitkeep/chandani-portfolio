"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories } from "@/data/skills";
import { getKeycapTexture, getSlabLabelTexture } from "./canvasLabel";

interface ExplodingStack3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeIndex: number;
}

const ROD_CORNERS: [number, number][] = [
  [-1.56, -1.06],
  [1.56, -1.06],
  [-1.56, 1.06],
  [1.56, 1.06],
];

function ExplodingStackScene({
  scrollProgressRef,
  activeIndex,
}: ExplodingStack3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const slabRefs = useRef<(THREE.Group | null)[]>([]);

  const slabData = useMemo(() => {
    return skillCategories.map((cat) => {
      const caps = cat.keycaps.slice(0, 6);
      const cols = caps.length <= 4 ? 2 : 3;
      const spacingX = cols === 2 ? 1.38 : 0.96;
      const spacingZ = 0.88;
      const capW = cols === 2 ? 1.24 : 0.86;
      const capD = 0.72;

      return {
        id: cat.id,
        labelTexIdle: getSlabLabelTexture(cat.slabLabel, false),
        labelTexActive: getSlabLabelTexture(cat.slabLabel, true),
        keycaps: caps.map((capLabel, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const totalRows = Math.ceil(caps.length / cols);
          const x = (c - (cols - 1) / 2) * spacingX;
          const z = (r - (totalRows - 1) / 2) * spacingZ;
          return {
            label: capLabel,
            pos: [x, 0.21, z] as [number, number, number],
            w: capW,
            d: capD,
            texIdle: getKeycapTexture(capLabel, false),
            texActive: getKeycapTexture(capLabel, true),
          };
        }),
      };
    });
  }, []);

  useFrame(({ pointer }) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const total = skillCategories.length;
    const continuousIdx = p * (total - 1);

    // Explosion factor ramps up immediately once scrolling enters the stack pin
    const explode = THREE.MathUtils.smoothstep(p, 0.0, 0.1);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(-0.46, -0.54, p) + pointer.x * 0.06;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(0.28, 0.34, p) + pointer.y * 0.03;
    }

    slabRefs.current.forEach((slabEl, idx) => {
      if (!slabEl) return;
      const delta = idx - continuousIdx;

      // Layers already passed rise upward and fade/tuck smoothly above; upcoming layers sit cleanly below
      let targetY = -delta * 1.45;
      if (delta < -0.65) {
        targetY = 1.9 + (-delta - 0.65) * 2.2;
      }

      // Blend from compact stack (at p=0) to exploded layered focus
      const compactY = -idx * 0.36 + 0.9;
      const finalY = THREE.MathUtils.lerp(compactY, targetY, explode);
      slabEl.position.y = THREE.MathUtils.lerp(slabEl.position.y, finalY, 0.16);

      const scaleTarget = idx === activeIndex ? 1.03 : delta < -0.65 ? 0.88 : 0.96;
      slabEl.scale.setScalar(THREE.MathUtils.lerp(slabEl.scale.x, scaleTarget, 0.14));
    });
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* 4 Vertical Architectural Guide Rods */}
      {ROD_CORNERS.map(([rx, rz], idx) => (
        <mesh key={`rod-${idx}`} position={[rx, 0, rz]}>
          <cylinderGeometry args={[0.022, 0.022, 12, 12]} />
          <meshStandardMaterial color="#8a867c" roughness={0.4} metalness={0.35} />
        </mesh>
      ))}

      {/* 7 Exploding 3D Technology Slabs */}
      {slabData.map((slab, idx) => {
        const isActive = idx === activeIndex;
        return (
          <group
            key={slab.id}
            ref={(el) => {
              slabRefs.current[idx] = el;
            }}
            position={[0, -idx * 0.36 + 0.9, 0]}
          >
            {/* Bottom Rim (Cobalt when active, Charcoal when idle) */}
            <RoundedBox
              args={[3.52, 0.12, 2.48]}
              radius={0.05}
              smoothness={3}
              position={[0, -0.13, 0]}
            >
              <meshStandardMaterial
                color={isActive ? "#1d2bff" : "#1a1917"}
                roughness={0.35}
                emissive={isActive ? "#1d2bff" : "#000000"}
                emissiveIntensity={isActive ? 0.25 : 0}
              />
            </RoundedBox>

            {/* Main Slab Body */}
            <RoundedBox args={[3.54, 0.25, 2.5]} radius={0.07} smoothness={4}>
              <meshStandardMaterial
                color={isActive ? "#ffffff" : "#fbf9f4"}
                roughness={0.4}
                metalness={0.04}
              />
            </RoundedBox>

            {/* Terracotta Orange Corner Beads Riding the Guide Rods */}
            {ROD_CORNERS.map(([rx, rz], rIdx) => (
              <mesh key={`bead-${rIdx}`} position={[rx, 0.02, rz]}>
                <sphereGeometry args={[0.068, 16, 16]} />
                <meshStandardMaterial
                  color={isActive ? "#ff5a1f" : "#d96a42"}
                  roughness={0.3}
                />
              </mesh>
            ))}

            {/* Front Slab Category Label */}
            <mesh position={[0, 0.01, 1.255]}>
              <planeGeometry args={[3.15, 0.2]} />
              <meshBasicMaterial
                map={isActive ? slab.labelTexActive : slab.labelTexIdle}
              />
            </mesh>

            {/* 3D Technology Keycap Tiles on Top */}
            {slab.keycaps.map((cap) => (
              <group
                key={cap.label}
                position={[cap.pos[0], isActive ? 0.24 : 0.19, cap.pos[2]]}
              >
                <RoundedBox
                  args={[cap.w, 0.15, cap.d]}
                  radius={0.05}
                  smoothness={3}
                >
                  <meshStandardMaterial
                    color={isActive ? "#1d2bff" : "#efebe0"}
                    roughness={0.32}
                    metalness={0.06}
                  />
                </RoundedBox>
                <mesh position={[0, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[cap.w * 0.9, cap.d * 0.88]} />
                  <meshBasicMaterial
                    map={isActive ? cap.texActive : cap.texIdle}
                  />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
}

export default function ExplodingStack3D({
  scrollProgressRef,
  activeIndex,
}: ExplodingStack3DProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0.1, 0.95, 8.6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.45} color="#fffdf8" />
      <directionalLight position={[5, 8, 7]} intensity={1.4} color="#fffaf0" />
      <directionalLight position={[-5, 2, 4]} intensity={0.55} color="#1d2bff" />
      <ExplodingStackScene
        scrollProgressRef={scrollProgressRef}
        activeIndex={activeIndex}
      />
    </Canvas>
  );
}
